// ============================================================
// App – root component with custom router and nav
// Routes: / → Home | /simulator → Simulator | /history → History
// ============================================================

import { Router, Route, useRouter } from './Utils/router';
import Home from './Pages/Home/Home';
import Simulator from './Pages/Simulator/Simulator';
import History from './Pages/History/History';
import './styles/global.css';
import './styles/components.css';

/** Top navigation bar */
function NavBar() {
  const { route, navigate } = useRouter();
  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <button
        className="navbar__brand"
        id="nav-logo"
        onClick={() => navigate('/')}
        aria-current={route === '/' ? 'page' : undefined}
      >
        <span className="navbar__brand-icon">◈</span>
        <span>FRS</span>
      </button>

      <div className="navbar__links">
        <button
          id="nav-home"
          className={`navbar__link ${route === '/' ? 'navbar__link--active' : ''}`}
          onClick={() => navigate('/')}
          aria-current={route === '/' ? 'page' : undefined}
        >
          Home
        </button>
        <button
          id="nav-simulator"
          className={`navbar__link ${route === '/simulator' ? 'navbar__link--active' : ''}`}
          onClick={() => navigate('/simulator')}
          aria-current={route === '/simulator' ? 'page' : undefined}
        >
          Simulator
        </button>
        <button
          id="nav-history"
          className={`navbar__link ${route === '/history' ? 'navbar__link--active' : ''}`}
          onClick={() => navigate('/history')}
          aria-current={route === '/history' ? 'page' : undefined}
        >
          History
        </button>
      </div>

      <button
        id="nav-cta"
        className="btn btn--primary btn--sm navbar__cta"
        onClick={() => navigate('/simulator')}
      >
        Simulate →
      </button>
    </nav>
  );
}

/** 404 fallback */
function NotFound() {
  const { navigate } = useRouter();
  return (
    <main className="not-found">
      <span className="not-found__code">404</span>
      <h1>Page not found</h1>
      <button className="btn btn--primary" onClick={() => navigate('/')}>
        Go Home
      </button>
    </main>
  );
}

/** Route matcher wrapper */
function Routes() {
  const { route } = useRouter();
  const known = ['/', '/simulator', '/history'];
  return (
    <>
      <Route path="/">{<Home />}</Route>
      <Route path="/simulator">{<Simulator />}</Route>
      <Route path="/history">{<History />}</Route>
      {!known.includes(route) && <NotFound />}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="app-shell">
        <NavBar />
        <div className="app-content">
          <Routes />
        </div>
        <footer className="app-footer">
          <p>Future Regret Simulator &mdash; Explore your paths with clarity.</p>
        </footer>
      </div>
    </Router>
  );
}
