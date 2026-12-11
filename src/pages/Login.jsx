import { Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { EPIC_ENABLED } from '../auth/epicAuth';
import { useAuth } from '../context/AuthContext';
import { Page, useLocalePath } from '../components/Showcase';

/** Renders the Epic account sign-in page. */
export default function Login() {
  const { t } = useTranslation();
  const { user, loginWithEpic } = useAuth();
  const base = useLocalePath();
  const { locale: routeLocale } = useParams();
  const locale = routeLocale || base.slice(1);

  if (user) {
    return <Navigate to={`${base}/account`} replace />;
  }

  return (
    <Page title={t('showcase.login')}>
      <div className="auth-panel">
        {!EPIC_ENABLED ? (
          <p role="status">{t('showcase.notConfigured')}</p>
        ) : (
          <button
            type="button"
            className="button"
            onClick={() => loginWithEpic(locale)}
          >
            {t('showcase.login')} — Epic Games
          </button>
        )}
      </div>
    </Page>
  );
}
