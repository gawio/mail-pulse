import { afterEach, describe, expect, it } from 'vitest';
import { formatDate, formatDateTime, formatDayMonth, formatLongDay, formatShortDay, formatTime, formatToday, formatWhen } from './format';
import { setLang } from './i18n';

const d = new Date(2025, 10, 4, 14, 5, 9); // Thứ Ba 4/11/2025

describe('format', () => {
  afterEach(() => setLang('en'));

  it('English: named month, 24-hour clock', () => {
    expect(formatTime(d)).toBe('14:05');
    expect(formatTime(new Date(2025, 10, 4, 0, 5))).toBe('00:05');
    expect(formatDayMonth(d)).toBe('4 Nov');
    expect(formatDate(d)).toBe('4 Nov 2025');
    expect(formatDateTime(d)).toBe('4 Nov 2025, 14:05');
    expect(formatLongDay(d)).toMatch(/^Tuesday,? 4 November$/);
    expect(formatShortDay(d)).toMatch(/^Tue,? 4 Nov$/);
    expect(formatToday(d)).toBe('4 November 2025');
  });

  it('Vietnamese: same output as before', () => {
    setLang('vi');
    expect(formatTime(d)).toBe(d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }));
    expect(formatDayMonth(d)).toBe(d.toLocaleDateString('vi-VN', { day: 'numeric', month: 'short' }));
    expect(formatDate(d)).toBe('4/11/2025');
    expect(formatDateTime(d)).toBe(d.toLocaleString('vi-VN'));
    expect(formatLongDay(d)).toBe(d.toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' }));
    expect(formatShortDay(d)).toBe(d.toLocaleDateString('vi-VN', { weekday: 'short', day: 'numeric', month: 'numeric' }));
    expect(formatToday(d)).toBe('04/11/2025');
  });

  it('formatWhen: time today, day this year, full date otherwise', () => {
    const at = (y: number, m: number, day: number) => new Date(y, m, day, 23, 0);
    expect(formatWhen(d.getTime(), at(2025, 10, 4))).toBe('14:05');
    expect(formatWhen(d.getTime(), at(2025, 11, 1))).toBe('4 Nov');
    expect(formatWhen(d.getTime(), at(2026, 0, 1))).toBe('4 Nov 2025');
  });
});
