/** Nạp ngôn ngữ đã chọn từ storage. Background gọi trước mỗi lần tạo chữ vì có thể bị tắt/bật lại bất kỳ lúc nào. */
import { setLang } from './i18n';
import { getLocal } from './storage';

export async function loadLang(): Promise<void> {
  setLang((await getLocal('settings')).language);
}
