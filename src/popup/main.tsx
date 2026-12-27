import { render } from 'preact';
import { useState } from 'preact/hooks';
import '../shared/base.css';
import './popup.css';
import { t } from '../lib/i18n';
import { Avatar, Toast, useLocal, useToast } from '../shared/components';
import { startI18n, useLang } from '../shared/i18n';
import { openCompose, openSettings } from '../shared/messages';
import { initTheme } from '../shared/theme';
import { CalendarView } from './calendar';
import { Inbox } from './inbox';

type Tab = 'mail' | 'calendar';

function App() {
  useLang();
  const accounts = useLocal('accounts');
  const [scope, setScope] = useState<string>('all');
  const [tab, setTab] = useState<Tab>('mail');
  const [toast, showToast] = useToast();

  if (!accounts) return null;

  if (accounts.length === 0) {
    return (
      <div class="empty col center">
        <h2>Mail Pulse</h2>
        <p class="muted">{t('popup.empty')}</p>
        <button class="primary" onClick={() => openSettings('accounts')}>
          {t('popup.openSettings')}
        </button>
      </div>
    );
  }

  const active = scope === 'all' ? accounts : accounts.filter((a) => a.id === scope);
  const effective = active.length ? active : accounts;
  const needReauth = accounts.filter((a) => a.needsReauth);

  return (
    <div class="app">
      <header class="row account-bar">
        <button class="acc-chip" aria-pressed={scope === 'all'} onClick={() => setScope('all')} title={t('popup.allAccounts')}>
          {t('popup.all')}
        </button>
        {accounts.map((a) => (
          <button key={a.id} class="acc-chip avatar-chip" aria-pressed={scope === a.id} onClick={() => setScope(a.id)} title={a.email}>
            <Avatar account={a} size={22} />
            {a.needsReauth && <span class="reauth-dot" />}
          </button>
        ))}
        <span class="spacer" />
        <button
          class="primary"
          onClick={() => openCompose({ mode: 'new', ...(scope !== 'all' ? { account: scope } : {}) })}
          title={t('popup.composeTitle')}
        >
          {t('popup.compose')}
        </button>
        <button class="ghost icon" title={t('common.settings')} onClick={() => openSettings()}>
          ⚙
        </button>
      </header>

      {needReauth.map((a) => (
        <div class="banner row small" key={a.id}>
          <span class="grow ellipsis">{t('common.needsSignIn', { email: a.email })}</span>
          {/* Popup tự đóng khi cửa sổ đăng nhập Google lấy focus -> chạy đăng nhập ở trang Cài đặt. */}
          <button onClick={() => openSettings('accounts')}>{t('popup.signIn')}</button>
        </div>
      ))}

      <nav class="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'mail'} onClick={() => setTab('mail')}>
          {t('popup.mail')}
        </button>
        <button role="tab" aria-selected={tab === 'calendar'} onClick={() => setTab('calendar')}>
          {t('popup.calendar')}
        </button>
      </nav>

      <main class="content">
        {tab === 'mail' && <Inbox accounts={effective} allAccounts={accounts} showToast={showToast} />}
        {tab === 'calendar' && <CalendarView accounts={effective} showToast={showToast} />}
      </main>
      <Toast toast={toast} onClose={() => showToast(null)} />
    </div>
  );
}

// Mở trong tab (vd. từ thông báo trên Firefox) thay vì popup -> bố cục rộng hơn, không cố định kích thước.
document.documentElement.classList.toggle('in-tab', new URLSearchParams(location.search).has('tab'));
void initTheme();
void startI18n(() => render(<App />, document.getElementById('app')!));
