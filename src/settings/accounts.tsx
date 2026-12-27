import { useState } from 'preact/hooks';
import { addAccount, oauthRedirectUri, reauthInteractive, removeAccount } from '../lib/auth';
import { t } from '../lib/i18n';
import { Avatar, errorText, useLocal } from '../shared/components';
import { useText } from '../shared/i18n';
import { sendToBackground } from '../shared/messages';
import { IS_FIREFOX } from '../lib/ext';

export function AccountsSection() {
  const accounts = useLocal('accounts');
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useText();

  const run = async (key: string, fn: () => Promise<unknown>) => {
    setBusy(key);
    setError('');
    try {
      await fn();
      await sendToBackground({ type: 'poll-now' });
    } catch (e) {
      setError(() => errorText(e));
    } finally {
      setBusy(null);
    }
  };

  return (
    <section class="col">
      <h2>{t('settings.accounts')}</h2>
      <p class="muted small">{t('accounts.about')}</p>
      {error && <div class="banner">{error}</div>}
      {accounts?.length === 0 && <p class="muted">{t('accounts.none')}</p>}
      {accounts?.map((a) => (
        <div class="card row" key={a.id}>
          <Avatar account={a} size={36} />
          <div class="grow">
            <div class="ellipsis">
              <strong>{a.name}</strong>
            </div>
            <div class="muted small ellipsis">{a.email}</div>
            {a.needsReauth && <div class="error small">{t('accounts.needsSignIn')}</div>}
          </div>
          <span class="dot" style={{ background: a.color }} title={t('accounts.color')} />
          {a.needsReauth && (
            <button class="primary" disabled={!!busy} onClick={() => run(`re:${a.id}`, () => reauthInteractive(a.id))}>
              {busy === `re:${a.id}` ? '…' : t('common.signInAgain')}
            </button>
          )}
          <button
            class="danger"
            disabled={!!busy}
            onClick={() => {
              if (confirm(t('accounts.confirmRemove', { email: a.email }))) void run(`rm:${a.id}`, () => removeAccount(a.id));
            }}
          >
            {t('accounts.remove')}
          </button>
        </div>
      ))}
      <div>
        <button class="primary" disabled={!!busy} onClick={() => run('add', addAccount)}>
          {t(busy === 'add' ? 'accounts.opening' : 'accounts.add')}
        </button>
      </div>
      <p class="muted small">{t('accounts.manyComputers')}</p>
      <p class="muted small">{t('accounts.removeInfo')}</p>
      <details class="card small">
        <summary>{t('accounts.oauthTitle')}</summary>
        <p>{t('accounts.oauthUri', { browser: IS_FIREFOX ? 'Firefox' : 'Chrome' })}</p>
        <code class="copyable">{oauthRedirectUri()}</code>
      </details>
    </section>
  );
}
