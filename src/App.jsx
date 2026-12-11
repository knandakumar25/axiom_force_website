import { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageProvider, useLanguage } from './translations/LanguageContext';
import LanguageModal from './translations/LanguageModal';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AuthProvider } from './context/AuthContext';

// Pages
import Home from './pages/Home';
import { AxiomForceGame, DriftCircuitGame } from './pages/Games';
import { gameTitles } from './pages/gameTitles';
import Gameplay from './pages/Gameplay';
import Squad from './pages/Squad';
import TechHub from './pages/TechHub';
import DesignSystem from './pages/DesignSystem';
import EpicCallback from './pages/EpicCallback';
import Login from './pages/Login';
import Account from './pages/Account';
import FAQ from './pages/FAQ';
import AccountAccess from './components/AccountAccess';

// Redirect helper to default or stored locale
function LocaleRedirect() {
  const { selectedLanguage, selectedCountry, LANGUAGE_CONFIG, getLocaleCode } = useLanguage();
  const currentLocale = getLocaleCode(selectedLanguage, selectedCountry, LANGUAGE_CONFIG);
  return <Navigate to={`/${currentLocale}`} replace />;
}

function GameRedirect({ slug }) {
  const { locale } = useParams();
  return <Navigate to={`/${locale}/games/${slug}`} replace />;
}

function MainLayout() {
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    const page = location.pathname === '/auth/epic/callback' ? 'login' : location.pathname.split('/')[2] || 'home';
    const titleKey = ({ 'tech-hub': 'development', login: 'login', account: 'account' })[page] || page;
    const title = page === 'design-system' ? t('nav.design_system') : t(`showcase.${titleKey}`, t('showcase.account'));
    const game = page === 'games' ? gameTitles[location.pathname.split('/')[3]] : null;
    document.title = game || `${title} | WARDLINE 2157`;
    if (previousPath.current !== location.pathname) {
      document.getElementById('main-content')?.focus();
      window.scrollTo(0, 0);
      previousPath.current = location.pathname;
    }
  }, [location.pathname, i18n.language, t]);

  return (
    <div className="site-shell">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<LocaleRedirect />} />
          <Route path="/:locale" element={<Home />} />
          <Route path="/:locale/games/wardline-2157" element={<AxiomForceGame />} />
          <Route path="/:locale/games/circuit-2157" element={<DriftCircuitGame />} />
          <Route path="/:locale/games/axiom-force" element={<GameRedirect slug="wardline-2157" />} />
          <Route path="/:locale/games/drift-circuit" element={<GameRedirect slug="circuit-2157" />} />
          <Route path="/:locale/gameplay" element={<Gameplay />} />
          <Route path="/:locale/squad" element={<Squad />} />
          <Route path="/:locale/tech-hub" element={<TechHub />} />
          <Route path="/:locale/design-system" element={<DesignSystem />} />
          <Route path="/:locale/faq" element={<FAQ />} />
          <Route path="/:locale/login/*" element={<Login />} />
          <Route path="/:locale/account" element={<AccountAccess><Account /></AccountAccess>} />
          {/* Registered bare so LocaleRedirect does not strip ?code=...&state=... */}
          <Route path="/auth/epic/callback" element={<EpicCallback />} />
          <Route path="*" element={<LocaleRedirect />} />
        </Routes>
      </main>
      <Footer />
      <LanguageModal />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <LanguageProvider>
          <MainLayout />
        </LanguageProvider>
      </AuthProvider>
    </Router>
  );
}
