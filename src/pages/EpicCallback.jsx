import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { Page, useLocalePath } from '../components/Showcase';

/** Completes the Epic OAuth callback and redirects to the player's account page. */
export default function EpicCallback() {
  const { t } = useTranslation();
  const { completeEpicCallback } = useAuth();
  const navigate = useNavigate();
  const base = useLocalePath();
  const [error, setError] = useState(false);
  const handled = useRef(false);

  useEffect(() => {
    if (handled.current) return;
    handled.current = true;

    completeEpicCallback(window.location.search)
      .then(({ locale }) => {
        navigate(`/${locale}/account`, { replace: true });
      })
      .catch(() => {
        setError(true);
      });
  }, [completeEpicCallback, navigate]);

  return (
    <Page title={t('showcase.login')}>
      <div className="auth-panel">
        {error ? (
          <>
            <p role="alert">{t('showcase.unavailable')}</p>
            <Link className="button" to={`${base}/login`}>{t('showcase.requestAgain')}</Link>
          </>
        ) : (
          <p role="status">{t('showcase.loading')}</p>
        )}
      </div>
    </Page>
  );
}
