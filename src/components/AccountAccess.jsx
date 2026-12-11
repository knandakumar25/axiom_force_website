import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { EPIC_ENABLED } from '../auth/epicAuth';
import { useAuth } from '../context/AuthContext';
import { Page, useLocalePath } from './Showcase';

/** Guards account-only routes behind an active Epic web sign-in. */
export default function AccountAccess({ children }) {
  const { user } = useAuth();
  const { t } = useTranslation();
  const base = useLocalePath();

  if (user) {
    return children;
  }

  return (
    <Page title={t('showcase.account')}>
      <p>{EPIC_ENABLED ? t('showcase.signedOut') : t('showcase.notConfigured')}</p>
      <Link className="button" to={`${base}/login`}>{t('showcase.login')}</Link>
    </Page>
  );
}
