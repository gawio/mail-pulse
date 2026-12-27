/** Ngôn ngữ cho các trang extension: nạp trước lần render đầu, tự cập nhật khi người dùng đổi trong Cài đặt. */
import { useCallback, useEffect, useState } from 'preact/hooks';
import { getLang, onLangChange, resolveText, setLang, type Lang, type Text } from '../lib/i18n';
import { loadLang } from '../lib/language';
import { onStorageChange } from '../lib/storage';

/** Gọi `render` sau khi đã biết ngôn ngữ, để không nháy chữ của ngôn ngữ kia. */
export async function startI18n(render: () => void): Promise<void> {
  const setHtmlLang = (l: Lang) => {
    document.documentElement.lang = l;
  };
  onLangChange(setHtmlLang);
  onStorageChange('local', 'settings', (s) => setLang(s.language));
  await loadLang().catch(() => undefined);
  setHtmlLang(getLang());
  render();
}

/** Ngôn ngữ hiện tại; component gọi hook này (và các con) render lại khi đổi. */
export function useLang(): Lang {
  const [lang, set] = useState<Lang>(getLang());
  useEffect(() => {
    set(getLang());
    return onLangChange(set);
  }, []);
  return lang;
}

/** State cho một câu hiển thị lâu (trạng thái, lỗi): giữ dạng hàm, tính lại mỗi lần render. */
export function useText(): [string, (x: Text) => void] {
  const [state, set] = useState<{ text: Text }>({ text: '' });
  return [resolveText(state.text), useCallback((text: Text) => set({ text }), [])];
}
