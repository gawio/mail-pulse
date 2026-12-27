import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import '../shared/base.css';
import './settings.css';
import { LANGUAGE_LABEL, LANGUAGES, t, type Lang } from '../lib/i18n';
import { startI18n, useLang } from '../shared/i18n';
import { initTheme } from '../shared/theme';
import { AccountsSection } from './accounts';
import { NotificationsSection, saveSettings } from './notifications';
import { TemplatesSection } from './templates';
import { ThemeSection } from './theme';

const SECTIONS = [
  { id: 'accounts', label: 'settings.accounts', view: AccountsSection },
  { id: 'notifications', label: 'settings.notifications', view: NotificationsSection },
  { id: 'templates', label: 'settings.templates', view: TemplatesSection },
  { id: 'theme', label: 'settings.appearance', view: ThemeSection },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];

function currentSection(): SectionId {
  const h = location.hash.slice(1);
  return (SECTIONS.find((s) => s.id === h)?.id ?? 'accounts') as SectionId;
}

function App() {
  const lang = useLang();
  useEffect(() => {
    document.title = t('settings.pageTitle');
  }, [lang]);
  const [section, setSection] = useState<SectionId>(currentSection());
  useEffect(() => {
    const onHash = () => setSection(currentSection());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const View = SECTIONS.find((s) => s.id === section)?.view ?? AccountsSection;
  return (
    <div class="settings">
      <nav class="settings-nav col">
        <h1>Mail Pulse</h1>
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} aria-current={s.id === section ? 'page' : undefined}>
            {t(s.label)}
          </a>
        ))}
        <label class="col small language">
          <span class="muted">{LANGUAGE_LABEL}</span>
          <select value={lang} onChange={(e) => saveSettings({ language: e.currentTarget.value as Lang })}>
            {LANGUAGES.map((l) => (
              <option key={l.value} value={l.value} lang={l.value}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
      </nav>
      <main class="settings-main">
        <View />
      </main>
    </div>
  );
}

void initTheme();
void startI18n(() => render(<App />, document.getElementById('app')!));
