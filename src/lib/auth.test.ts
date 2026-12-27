import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * Google giả lập, theo đúng tài liệu OAuth web-server:
 * - refresh token chỉ được cấp ở lần cấp quyền đầu tiên, hoặc khi gửi prompt=consent;
 * - revoke một token = gỡ cả lượt cấp quyền, làm hỏng refresh token trên MỌI máy.
 */
class FakeGoogle {
  granted = false;
  valid = new Set<string>();
  flows: URLSearchParams[] = [];
  /** `sub` của tài khoản người dùng chọn ở từng lượt đăng nhập (mặc định 'u1'). */
  picks: string[] = [];
  failConsent = false;
  private codes = new Map<string, { offline: boolean; sub: string; scope: string }>();
  private n = 0;

  authorize(url: string): string {
    const p = new URL(url).searchParams;
    this.flows.push(p);
    if (p.get('prompt') === 'consent' && this.failConsent) throw new Error('The user did not approve access.');
    const code = `code${++this.n}`;
    this.codes.set(code, {
      offline: !this.granted || p.get('prompt') === 'consent',
      sub: this.picks.shift() ?? 'u1',
      scope: p.get('scope') ?? '',
    });
    this.granted = true;
    return `${p.get('redirect_uri')}?state=${p.get('state')}&code=${code}`;
  }

  fetch = async (url: string, init: RequestInit = {}): Promise<Response> => {
    const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
    if (url.endsWith('/userinfo')) {
      const sub = new Headers(init.headers).get('Authorization')?.split('|')[1] ?? '';
      return json({ sub, email: `${sub}@example.com`, name: sub });
    }
    const body = init.body as URLSearchParams;
    if (url.endsWith('/revoke')) {
      this.granted = false;
      this.valid.clear();
      return json({});
    }
    if (body.get('grant_type') === 'refresh_token') {
      return this.valid.has(body.get('refresh_token') ?? '')
        ? json({ access_token: 'at|u1', expires_in: 3600 })
        : json({ error: 'invalid_grant' }, 400);
    }
    const c = this.codes.get(body.get('code') ?? '');
    if (!c) return json({ error: 'invalid_grant' }, 400);
    const refresh = c.offline ? `rt${++this.n}` : undefined;
    if (refresh) this.valid.add(refresh);
    return json({ access_token: `at|${c.sub}`, expires_in: 3600, refresh_token: refresh, scope: c.scope });
  };
}

function area() {
  const data: Record<string, unknown> = {};
  return {
    data,
    get: async (k: string) => (k in data ? { [k]: structuredClone(data[k]) } : {}),
    set: async (o: Record<string, unknown>) => void Object.assign(data, structuredClone(o)),
  };
}

/** Một máy = một bản extension riêng (module + storage riêng), chung một Google. */
async function machine(google: FakeGoogle) {
  const local = area();
  const session = area();
  vi.resetModules();
  vi.stubGlobal('chrome', {
    runtime: { getURL: () => 'chrome-extension://x/' },
    identity: {
      getRedirectURL: () => 'https://x.chromiumapp.org/',
      launchWebAuthFlow: async ({ url }: { url: string }) => google.authorize(url),
    },
    storage: { local, session },
  });
  const auth = await import('./auth');
  return {
    ...auth,
    local,
    /** Access token hết hạn -> buộc dùng refresh token. */
    expire: () => void (session.data.tokens = {}),
  };
}

describe('một tài khoản Google trên nhiều máy', () => {
  let google: FakeGoogle;
  beforeEach(() => {
    google = new FakeGoogle();
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', 'cid');
    vi.stubEnv('VITE_GOOGLE_CLIENT_SECRET', 'secret');
    vi.stubGlobal('fetch', google.fetch);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it('máy thứ hai đăng nhập được và cả hai cùng làm mới token', async () => {
    const a = await machine(google);
    await a.addAccount();
    expect(google.flows).toHaveLength(1); // lần đầu: chỉ một cửa sổ, không ép consent
    const b = await machine(google);
    await b.addAccount();
    expect(google.flows.at(-1)?.get('login_hint')).toBe('u1@example.com');
    a.expire();
    b.expire();
    await expect(a.getToken('u1')).resolves.toBe('at|u1');
    await expect(b.getToken('u1')).resolves.toBe('at|u1');
  });

  it('đăng nhập lại khi Google vẫn còn nhớ quyền cũ', async () => {
    const a = await machine(google);
    await a.addAccount();
    const b = await machine(google);
    await b.addAccount();
    google.valid.delete((a.local.data.refreshTokens as Record<string, string>).u1 as string);
    a.expire();
    await expect(a.getToken('u1')).rejects.toThrow();
    await a.reauthInteractive('u1');
    a.expire();
    b.expire();
    await expect(a.getToken('u1')).resolves.toBe('at|u1');
    await expect(b.getToken('u1')).resolves.toBe('at|u1');
  });

  it('xoá tài khoản trên một máy không làm máy kia bị đăng xuất', async () => {
    const a = await machine(google);
    await a.addAccount();
    const b = await machine(google);
    await b.addAccount();
    await b.removeAccount('u1');
    expect(b.local.data.accounts).toEqual([]);
    expect(b.local.data.refreshTokens).toEqual({});
    expect(b.local.data.templates).toBeUndefined(); // bộ template có sẵn vẫn theo ngôn ngữ
    a.expire();
    await expect(a.getToken('u1')).resolves.toBe('at|u1');
  });

  it('chọn nhầm tài khoản ở bước cấp quyền thì không lưu gì', async () => {
    google.granted = true;
    google.picks = ['u1', 'u2'];
    const b = await machine(google);
    await expect(b.addAccount()).rejects.toThrow(/u2@example\.com/);
    expect(b.local.data.refreshTokens).toBeUndefined();
    expect(b.local.data.accounts).toBeUndefined();
  });

  it('bước cấp quyền thất bại thì cảnh báo rằng gỡ quyền sẽ đăng xuất các máy khác', async () => {
    google.granted = true;
    google.failConsent = true;
    const b = await machine(google);
    await expect(b.addAccount()).rejects.toThrow(/did not approve.*signs out every computer/);
    expect(b.local.data.accounts).toBeUndefined();
  });
});
