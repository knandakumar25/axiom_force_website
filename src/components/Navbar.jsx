import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import LanguageSelector from '../translations/LanguageSelector';
import { useLanguage } from '../translations/LanguageContext';
import TitleLogo from './TitleLogo';
import { useLocalePath } from './Showcase';
import { gameTitles } from '../pages/gameTitles';

/** Site navigation bar with localized links, Epic account controls, and language selector. */
export default function Navbar() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const { selectedLanguage } = useLanguage();
  const base = useLocalePath();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    setOpen(wasOpen => { if (wasOpen) toggle.current?.focus(); return false; });
  }, [location.pathname, location.search]);

  useEffect(() => {
    const close = event => { if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); } };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  const links = (
    <>
      {['home', 'gameplay', 'squad', 'faq'].map(key => (
        <NavLink key={key} end={key === 'home'} to={`${base}${key === 'home' ? '' : `/${key}`}`}>
          {t(`showcase.${key}`)}
        </NavLink>
      ))}
      <NavLink to={`${base}/games/drift-circuit`}>{gameTitles['drift-circuit']}</NavLink>
    </>
  );

  const account = user ? (
    <>
      <NavLink to={`${base}/account`}>{user.displayName || t('showcase.account')}</NavLink>
      <button type="button" className="button secondary" onClick={logout}>
        {t('showcase.close')}
      </button>
    </>
  ) : (
    <NavLink to={`${base}/login`}>{t('showcase.login')}</NavLink>
  );

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">{t('showcase.skip')}</a>
      <nav aria-label={t('showcase.menu')}>
        <NavLink className="brand" to={base}><TitleLogo lang={selectedLanguage} className="nav-logo" /></NavLink>
        <div className="desktop-nav">{links}</div>
        <div className="desktop-account">{account}<LanguageSelector /></div>
        <button
          className="menu-toggle"
          ref={toggle}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {t(open ? 'showcase.close' : 'showcase.menu')}
        </button>
        <div id="mobile-menu" className="mobile-menu" hidden={!open}>
          {links}
          {account}
          <LanguageSelector />
        </div>
      </nav>
    </header>
  );
}
