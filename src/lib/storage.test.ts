import { beforeEach, describe, expect, it, vi } from 'vitest';
import { extractVariables } from './templates';

async function load(data: Record<string, unknown>) {
  vi.resetModules();
  vi.stubGlobal('chrome', {
    runtime: { getURL: () => 'chrome-extension://x/' },
    storage: {
      local: {
        get: async (k: string) => (k in data ? { [k]: structuredClone(data[k]) } : {}),
        set: async (o: Record<string, unknown>) => void Object.assign(data, structuredClone(o)),
      },
    },
  });
  return import('./storage');
}

describe('language setting', () => {
  it('is English when missing or invalid, and keeps the other settings', async () => {
    expect((await (await load({})).getLocal('settings')).language).toBe('en');
    const old = await (await load({ settings: { theme: 'dark', reminderMinutes: 5 } })).getLocal('settings');
    expect(old).toMatchObject({ language: 'en', theme: 'dark', reminderMinutes: 5 });
    expect((await (await load({ settings: { language: 'xx' } })).getLocal('settings')).language).toBe('en');
    expect((await (await load({ settings: { language: 'vi' } })).getLocal('settings')).language).toBe('vi');
  });
});

describe('built-in templates', () => {
  let data: Record<string, unknown>;
  beforeEach(() => {
    data = {};
  });

  it('follow the language until the list is changed, then stay as they are', async () => {
    const s = await load(data);
    const en = await s.getLocal('templates');
    expect(en).toHaveLength(5);
    expect(en[0]?.subject).toContain('{{position}}');
    await s.updateLocal('settings', (x) => ({ ...x, language: 'vi' }));
    const vie = await s.getLocal('templates');
    expect(vie[0]?.name).toContain('Phỏng vấn');
    expect(vie.map((t) => t.id)).toEqual(en.map((t) => t.id));

    await s.updateLocal('templates', (l) => l.slice(1));
    const changed = await s.getLocal('templates');
    await s.updateLocal('settings', (x) => ({ ...x, language: 'en' }));
    expect(await s.getLocal('templates')).toEqual(changed);
  });

  it('keep an emptied list empty', async () => {
    expect(await (await load({ templates: [] })).getLocal('templates')).toEqual([]);
  });

  it('have the same number of fields in both languages', async () => {
    const { defaultTemplates } = await import('./default-templates');
    const count = (l: 'en' | 'vi') => defaultTemplates(l).map((t) => extractVariables(t.subject, t.body).length);
    expect(count('en')).toEqual(count('vi'));
  });
});
