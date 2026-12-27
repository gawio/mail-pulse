import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { getLang, normalizeLang, onLangChange, resolveText, setLang, t, TextError } from './i18n';
import { en, type Message } from './locales/en';
import { vi } from './locales/vi';

const forms = (m: Message): string[] => (typeof m === 'string' ? [m] : [m.one, m.other]);
const placeholders = (m: Message) => [...new Set(forms(m).flatMap((s) => [...s.matchAll(/(?<!\{)\{(\w+)\}(?!\})/g)].map((x) => x[1])))].sort();

describe('i18n', () => {
  afterEach(() => setLang('en'));

  it('defaults to English and rejects unknown languages', () => {
    expect(getLang()).toBe('en');
    expect(normalizeLang('vi')).toBe('vi');
    for (const bad of [undefined, null, 'fr', 'VI', 3, {}]) expect(normalizeLang(bad)).toBe('en');
  });

  it('switches language and notifies only on a real change', () => {
    const seen: string[] = [];
    const off = onLangChange((l) => seen.push(l));
    expect(t('common.settings')).toBe('Settings');
    setLang('vi');
    setLang('vi');
    expect(t('common.settings')).toBe('Cài đặt');
    off();
    setLang('en');
    expect(seen).toEqual(['vi']);
  });

  it('fills placeholders once, without touching template variables', () => {
    expect(t('compose.sendFailed', { error: '{error} $& x' })).toBe('Sending failed: {error} $& x');
    expect(t('templates.subjectPlaceholder')).toContain('{{date}}');
  });

  it('uses singular and plural forms in English', () => {
    expect(t('notify.newMail', { n: 1, email: 'a@b.c' })).toBe('1 new message — a@b.c');
    expect(t('notify.newMail', { n: 2, email: 'a@b.c' })).toBe('2 new messages — a@b.c');
    setLang('vi');
    expect(t('notify.newMail', { n: 2, email: 'a@b.c' })).toBe('2 thư mới — a@b.c');
  });

  it('falls back to English when a Vietnamese text is missing', () => {
    const dict = vi as Record<string, Message>;
    const saved = dict['common.settings'] as Message;
    setLang('vi');
    try {
      dict['common.settings'] = '';
      expect(t('common.settings')).toBe('Settings');
      delete dict['common.settings'];
      expect(t('common.settings')).toBe('Settings');
    } finally {
      dict['common.settings'] = saved;
    }
  });

  it('re-evaluates text and errors after a language change', () => {
    const text = () => t('common.settings');
    const err = new TextError(text);
    expect(err.message).toBe('Settings');
    setLang('vi');
    expect(err.message).toBe('Cài đặt');
    expect(resolveText(text)).toBe('Cài đặt');
    expect(new TextError('raw').message).toBe('raw');
  });

  it('has the same keys and placeholders in both languages', () => {
    expect(Object.keys(vi).sort()).toEqual(Object.keys(en).sort());
    for (const k of Object.keys(en) as (keyof typeof en)[]) {
      expect(forms(vi[k]).every((s) => s.trim()), k).toBe(true);
      expect(placeholders(vi[k]), k).toEqual(placeholders(en[k]));
    }
  });

  it('leaves no Vietnamese text or fixed locale outside the dictionaries', () => {
    const root = join(import.meta.dirname, '..');
    const allowed = /locales\/vi\.ts$|default-templates\.ts$|\.test\.ts$|lib\/(format|i18n)\.ts$|lib\/locales\/en\.ts$/;
    const files = (readdirSync(root, { recursive: true }) as string[]).filter((f) => /\.(tsx?|html)$/.test(f) && !allowed.test(f));
    const hits = files.flatMap((f) =>
      readFileSync(join(root, f), 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .split('\n')
        .map((line) => line.replace(/(^|\s)\/\/.*$/, ''))
        .filter((line) => !line.includes('console.') && /[À-ÖØ-öø-ɏḀ-ỹ]|vi-VN/.test(line))
        .map((line) => `${f}: ${line.trim()}`),
    );
    expect(hits).toEqual([]);
  });
});
