/**
 * Ngày giờ theo ngôn ngữ giao diện. Tiếng Anh dùng en-GB với tháng viết bằng chữ (không nhầm ngày/tháng);
 * cả hai ngôn ngữ dùng đồng hồ 24 giờ.
 */
import { getLang, type Lang } from './i18n';

type Options = Intl.DateTimeFormatOptions;

const LOCALE: Record<Lang, string> = { en: 'en-GB', vi: 'vi-VN' };
const TIME: Options = { hour: '2-digit', minute: '2-digit' };

const date = (d: Date, opts: Record<Lang, Options | undefined>) => d.toLocaleDateString(LOCALE[getLang()], opts[getLang()]);

export const formatTime = (d: Date): string => d.toLocaleTimeString(LOCALE[getLang()], TIME);

export const formatDayMonth = (d: Date): string =>
  date(d, { en: { day: 'numeric', month: 'short' }, vi: { day: 'numeric', month: 'short' } });

export const formatDate = (d: Date): string => date(d, { en: { day: 'numeric', month: 'short', year: 'numeric' }, vi: undefined });

export const formatDateTime = (d: Date): string =>
  getLang() === 'vi' ? d.toLocaleString(LOCALE.vi) : `${formatDate(d)}, ${formatTime(d)}`;

/** Thứ viết đủ + ngày tháng, vd "Tuesday 4 November". */
export const formatLongDay = (d: Date): string =>
  date(d, { en: { weekday: 'long', day: 'numeric', month: 'long' }, vi: { weekday: 'long', day: 'numeric', month: 'numeric' } });

/** Thứ viết tắt + ngày tháng, vd "Tue 4 Nov". */
export const formatShortDay = (d: Date): string =>
  date(d, { en: { weekday: 'short', day: 'numeric', month: 'short' }, vi: { weekday: 'short', day: 'numeric', month: 'numeric' } });

/** Giá trị của biến template {{date}}. */
export const formatToday = (d = new Date()): string =>
  date(d, { en: { day: 'numeric', month: 'long', year: 'numeric' }, vi: { day: '2-digit', month: '2-digit', year: 'numeric' } });

/** Hôm nay -> giờ; năm nay -> ngày tháng; khác năm -> đủ ngày. */
export function formatWhen(ms: number, now = new Date()): string {
  const d = new Date(ms);
  if (d.toDateString() === now.toDateString()) return formatTime(d);
  return d.getFullYear() === now.getFullYear() ? formatDayMonth(d) : formatDate(d);
}
