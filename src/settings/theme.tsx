import { t } from '../lib/i18n';
import type { MessageKey } from '../lib/locales/en';
import type { ThemeMode } from '../lib/storage';
import { useLocal } from '../shared/components';
import { ACCENT_PRESETS } from '../shared/theme';
import { saveSettings } from './notifications';

const MODES: { value: ThemeMode; label: MessageKey }[] = [
  { value: 'light', label: 'theme.light' },
  { value: 'dark', label: 'theme.dark' },
  { value: 'system', label: 'theme.system' },
];

export function ThemeSection() {
  const settings = useLocal('settings');
  if (!settings) return null;
  return (
    <section class="col">
      <h2>{t('settings.appearance')}</h2>
      <div class="field">
        <span>{t('theme.mode')}</span>
        <div class="row segmented-group" role="radiogroup" aria-label={t('theme.modeLabel')}>
          {MODES.map((m) => (
            <button key={m.value} role="radio" aria-checked={settings.theme === m.value} aria-pressed={settings.theme === m.value} onClick={() => saveSettings({ theme: m.value })}>
              {t(m.label)}
            </button>
          ))}
        </div>
      </div>
      <div class="field">
        <span>{t('theme.accent')}</span>
        <div class="row accent-list" role="radiogroup" aria-label={t('theme.accent')}>
          {ACCENT_PRESETS.map((p) => (
            <button
              key={p.value}
              role="radio"
              class="accent-swatch"
              aria-checked={settings.accent === p.value}
              title={t(p.name)}
              aria-label={t(p.name)}
              style={{ background: p.value }}
              onClick={() => saveSettings({ accent: p.value })}
            />
          ))}
        </div>
      </div>
      <div class="field">
        <span>{t('theme.preview')}</span>
        <div class="card col preview">
          <div class="row">
            <button class="primary">{t('theme.primary')}</button>
            <button>{t('theme.secondary')}</button>
            <a href="#theme">{t('theme.link')}</a>
          </div>
          <div class="tabs">
            <button aria-selected="true">{t('theme.selected')}</button>
            <button aria-selected="false">{t('theme.other')}</button>
          </div>
        </div>
      </div>
      <p class="muted small">{t('theme.info')}</p>
    </section>
  );
}
