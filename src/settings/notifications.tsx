import { t } from '../lib/i18n';
import type { MessageKey } from '../lib/locales/en';
import { patchAccount, updateLocal, type PollSeconds, type Settings } from '../lib/storage';
import { useLocal } from '../shared/components';

export function saveSettings(patch: Partial<Settings>): Promise<unknown> {
  return updateLocal('settings', (s) => ({ ...s, ...patch }));
}

const INTERVALS: { value: PollSeconds; label: MessageKey; n: number }[] = [
  { value: 5, label: 'notifications.seconds', n: 5 },
  { value: 10, label: 'notifications.secondsDefault', n: 10 },
  { value: 15, label: 'notifications.seconds', n: 15 },
  { value: 30, label: 'notifications.seconds', n: 30 },
  { value: 60, label: 'notifications.minutes', n: 1 },
  { value: 300, label: 'notifications.minutes', n: 5 },
];

export function NotificationsSection() {
  const settings = useLocal('settings');
  const accounts = useLocal('accounts');
  if (!settings || !accounts) return null;
  return (
    <section class="col">
      <h2>{t('notifications.title')}</h2>
      <p class="muted small">{t('notifications.badgeInfo')}</p>
      <div class="field">
        <span>{t('notifications.interval')}</span>
        <select
          value={String(settings.pollIntervalSec)}
          onChange={(e) => saveSettings({ pollIntervalSec: Number(e.currentTarget.value) as PollSeconds })}
        >
          {INTERVALS.map((i) => (
            <option key={i.value} value={String(i.value)}>
              {t(i.label, { n: i.n })}
            </option>
          ))}
        </select>
      </div>
      <div class="field">
        <span>{t('notifications.popup')}</span>
        <label>
          <input type="checkbox" checked={settings.mailNotifications} onChange={(e) => saveSettings({ mailNotifications: e.currentTarget.checked })} />
          {t('notifications.popupOn')}
        </label>
      </div>
      {settings.mailNotifications && (
        <>
          <div class="field">
            <span>{t('notifications.skip')}</span>
            <div class="col">
              <label>
                <input type="checkbox" checked={settings.skipPromotions} onChange={(e) => saveSettings({ skipPromotions: e.currentTarget.checked })} />
                {t('notifications.promotions')}
              </label>
              <label>
                <input type="checkbox" checked={settings.skipSocial} onChange={(e) => saveSettings({ skipSocial: e.currentTarget.checked })} />
                {t('notifications.social')}
              </label>
            </div>
          </div>
          <div class="field">
            <span>{t('notifications.perAccount')}</span>
            <div class="col">
              {accounts.length === 0 && <span class="muted">{t('notifications.noAccounts')}</span>}
              {accounts.map((a) => (
                <label key={a.id}>
                  <input type="checkbox" checked={a.notify} onChange={(e) => patchAccount(a.id, { notify: e.currentTarget.checked })} />
                  {a.email}
                </label>
              ))}
            </div>
          </div>
        </>
      )}
      <div class="field">
        <span>{t('notifications.reminder')}</span>
        <select value={String(settings.reminderMinutes)} onChange={(e) => saveSettings({ reminderMinutes: Number(e.currentTarget.value) })}>
          <option value="0">{t('notifications.off')}</option>
          {[1, 5, 10, 15, 30, 60].map((m) => (
            <option key={m} value={String(m)}>
              {t('notifications.minutes', { n: m })}
            </option>
          ))}
        </select>
      </div>
      <p class="muted small">{t('notifications.info')}</p>
    </section>
  );
}
