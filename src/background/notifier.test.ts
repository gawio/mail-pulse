import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Account } from '../lib/storage';

const local: Record<string, unknown> = {};
const session: Record<string, unknown> = {};
const shown: { title: string; message: string; contextMessage?: string; buttons?: { title: string }[] }[] = [];
let title = '';
const area = (d: Record<string, unknown>) => ({
  get: async (k: string) => (k in d ? { [k]: d[k] } : {}),
  set: async (o: Record<string, unknown>) => void Object.assign(d, o),
});
vi.stubGlobal('chrome', {
  runtime: { getURL: (p: string) => `chrome-extension://x/${p}` },
  storage: { local: area(local), session: area(session) },
  notifications: { create: async (_id: string, o: (typeof shown)[number]) => void shown.push(o) },
  action: {
    setBadgeBackgroundColor: async () => {},
    setBadgeText: async () => {},
    setTitle: async (o: { title: string }) => void (title = o.title),
  },
});
const { notifyEvent, notifyNewMail, updateBadge } = await import('./notifier');

const account = { id: 'u1', email: 'me@example.com', needsReauth: false } as Account;
const mail = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `${i}`, from: 'An <an@example.com>', subject: i ? 'Hi' : '' }));

describe('notification language', () => {
  beforeEach(() => {
    shown.length = 0;
    for (const d of [local, session]) for (const k of Object.keys(d)) delete d[k];
  });

  it('is English without a saved choice', async () => {
    await notifyNewMail(account, mail(1));
    expect(shown[0]).toMatchObject({ title: 'An', message: '(no subject)', contextMessage: 'To: me@example.com', buttons: [{ title: 'Mark as read' }, { title: 'Archive' }] });
    await notifyNewMail(account, mail(5), 6);
    expect(shown[1]?.title).toBe('6 new messages — me@example.com');
    expect(shown[1]?.message).toContain('…and 2 more');
  });

  it('follows the saved choice on every call', async () => {
    local.settings = { language: 'vi' };
    await notifyNewMail(account, mail(1));
    await notifyEvent('u1', 'x', 'y', 'z', 'https://meet.google.com/a');
    expect(shown[0]).toMatchObject({ message: '(không tiêu đề)', contextMessage: 'Tới: me@example.com' });
    expect(shown[1]?.buttons).toEqual([{ title: 'Mở Google Meet' }]);
    local.settings = { language: 'en' };
    await notifyEvent('u1', 'x', 'y', 'z', 'https://meet.google.com/a');
    expect(shown[2]?.buttons).toEqual([{ title: 'Open Google Meet' }]);
  });

  it('applies to the icon tooltip, with singular and plural', async () => {
    local.accounts = [account];
    session.unread = { u1: 1 };
    await updateBadge();
    expect(title).toBe('Mail Pulse — 1 unread message');
    session.unread = { u1: 3 };
    await updateBadge();
    expect(title).toBe('Mail Pulse — 3 unread messages');
    local.settings = { language: 'vi' };
    await updateBadge();
    expect(title).toBe('Mail Pulse — 3 thư chưa đọc');
  });
});
