/**
 * Ngôn ngữ giao diện: tiếng Anh (mặc định) và tiếng Việt. Không dùng API trình duyệt (test được trong Node).
 * Việc đọc lựa chọn từ storage nằm ở language.ts.
 */
import { en, type Message, type MessageKey } from './locales/en';
import { vi } from './locales/vi';

export type Lang = 'en' | 'vi';

/** Tên mỗi ngôn ngữ viết bằng chính ngôn ngữ đó. */
export const LANGUAGES: { value: Lang; name: string }[] = [
  { value: 'en', name: 'English' },
  { value: 'vi', name: 'Tiếng Việt' },
];

/** Nhãn của ô chọn ngôn ngữ: luôn song ngữ để ai cũng tìm được. */
export const LANGUAGE_LABEL = 'Language / Ngôn ngữ';

const DICTS: Record<Lang, Partial<Record<MessageKey, Message>>> = { en, vi };

export function normalizeLang(v: unknown): Lang {
  return v === 'vi' ? 'vi' : 'en';
}

let current: Lang = 'en';
const listeners = new Set<(l: Lang) => void>();

export const getLang = (): Lang => current;

export function setLang(lang: Lang): void {
  if (lang === current) return;
  current = lang;
  for (const cb of [...listeners]) cb(lang);
}

export function onLangChange(cb: (l: Lang) => void): () => void {
  listeners.add(cb);
  return () => void listeners.delete(cb);
}

export type Params = Record<string, string | number>;

/** Lấy câu theo ngôn ngữ hiện tại; thiếu bản dịch thì dùng tiếng Anh. Câu có số nhiều chọn theo `params.n`. */
export function t(key: MessageKey, params: Params = {}): string {
  const msg = DICTS[current][key] || en[key];
  const text = typeof msg === 'string' ? msg : params.n === 1 ? msg.one : msg.other;
  return text.replace(/\{(\w+)\}/g, (whole, name: string) => (name in params ? String(params[name]) : whole));
}

/** Câu hiển thị lâu trên màn hình: dạng hàm để tính lại khi đổi ngôn ngữ. */
export type Text = string | (() => string);

export const resolveText = (x: Text): string => (typeof x === 'function' ? x() : x);

/** Lỗi do Mail Pulse tạo ra; `message` luôn theo ngôn ngữ hiện tại. */
export class TextError extends Error {
  constructor(text: Text) {
    super(resolveText(text));
    if (typeof text === 'function') Object.defineProperty(this, 'message', { get: text, configurable: true });
  }
}
