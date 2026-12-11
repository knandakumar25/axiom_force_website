import { useTranslation } from 'react-i18next';
import { EPIC_ACCOUNT_SETTINGS_URL } from '../auth/epicAuth';
import { useAuth } from '../context/AuthContext';
import { Page } from '../components/Showcase';

/** Displays the signed-in Epic Games account and links to Epic account settings. */
export default function Account() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();

  return (
    <Page title={t('showcase.account')}>
      <div className="account-page">
        <section className="panel">
          <h2>Epic Games</h2>
          <p><strong>{user.displayName}</strong></p>
          {user.accountId && user.accountId !== user.displayName && (
            <p className="muted">{user.accountId}</p>
          )}
          <div className="actions">
            <a
              className="button"
              href={EPIC_ACCOUNT_SETTINGS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Epic Games Account Settings
            </a>
            <button type="button" className="button secondary" onClick={logout}>
              {t('showcase.close')}
            </button>
          </div>
        </section>
      </div>
    </Page>
  );
}
