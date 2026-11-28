// ============================================================
// App – layout shell (nav, routes, footer)
// Routes: / → Home | /simulator → Simulator | /history → History
// ============================================================

import { useEffect } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import Home from './Pages/Home/Home';
import Simulator from './Pages/Simulator/Simulator';
import History from './Pages/History/History';
import { Icon, type IconName } from './Components/Icons/Icons';
import { useTheme } from './Utils/theme';
import { useScrollReveal } from './Utils/reveal';

const NAV_LINKS: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/simulator', label: 'Simulator', icon: 'compass' },
  { to: '/history', label: 'History', icon: 'clock' },
];

const TITLES: Record<string, string> = {
  '/': 'Future Regret Simulator – Explore Your Possible Futures',
  '/simulator': 'New Simulation · Future Regret Simulator',
  '/history': 'History · Future Regret Simulator',
};

/** Dark / light switch with an animated sun–moon swap */
function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <span className="theme-toggle__track" data-theme-icon={theme}>
        <Icon name="sun" size={18} className="theme-toggle__sun" />
        <Icon name="moon" size={18} className="theme-toggle__moon" />
      </span>
    </button>
  );
}

/** Top navigation bar (links move to a bottom tab bar on phones) */
function NavBar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand" aria-label="Think Beyond – home">
        <span className="navbar__logo" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="30" height="30">
            <circle cx="16" cy="16" r="4" fill="currentColor" />
            <path d="M16 12V5M20 16h7M16 20v7M12 16H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="16" cy="4" r="2.2" className="logo-dot logo-dot--1" />
            <circle cx="28" cy="16" r="2.2" className="logo-dot logo-dot--2" />
            <circle cx="16" cy="28" r="2.2" className="logo-dot logo-dot--3" />
            <circle cx="4" cy="16" r="2.2" className="logo-dot logo-dot--4" />
          </svg>
        </span>
        <span className="navbar__name">
          Think <strong>Beyond</strong>
        </span>
      </Link>

      <nav className="navbar__links" aria-label="Main navigation">
        {NAV_LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end
            className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
          >
            <Icon name={l.icon} size={18} />
            <span>{l.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="navbar__actions">
        <ThemeToggle />
        <Link to="/simulator" className="btn btn--primary btn--sm navbar__cta">
          Simulate <Icon name="arrow-right" size={16} />
        </Link>
      </div>
    </header>
  );
}

/** 404 fallback */
function NotFound() {
  return (
    <main className="not-found" id="main">
      <span className="not-found__code" aria-hidden="true">404</span>
      <h1>This future doesn't exist (yet)</h1>
      <p>The page you're looking for took an unexpected path.</p>
      <Link to="/" className="btn btn--primary">
        <Icon name="arrow-left" size={18} /> Back home
      </Link>
    </main>
  );
}

export default function App() {
  const { pathname } = useLocation();
  useScrollReveal();

  // Reset scroll and update the document title on every route change
  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.title = TITLES[pathname] ?? 'Page not found · Future Regret Simulator';
  }, [pathname]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="backdrop" aria-hidden="true">
        <span className="backdrop__orb backdrop__orb--1" />
        <span className="backdrop__orb backdrop__orb--2" />
        <span className="backdrop__orb backdrop__orb--3" />
      </div>
      <NavBar />
      {/* key=pathname replays the page-enter animation on navigation */}
      <div className="app-content page-enter" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/simulator" element={<Simulator />} />
          <Route path="/history" element={<History />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <footer className="app-footer">
        <p>
          <strong>Future Regret Simulator</strong> · Explore your paths with clarity. Everything stays in
          your browser.
        </p>
      </footer>
    </div>
  );
}
