// ============================================================
// Custom History API Router – no external dependencies
// Provides: <Router>, <Route path>, useRouter()
// ============================================================

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';

interface RouterContextValue {
  route: string;
  navigate: (path: string, state?: unknown) => void;
}

const RouterContext = createContext<RouterContextValue>({
  route: '/',
  navigate: () => {},
});

/** Wrap the entire app with this to enable routing */
export function Router({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState(() => window.location.pathname);

  // Listen to browser back/forward navigation
  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((path: string, state?: unknown) => {
    window.history.pushState(state ?? {}, '', path);
    setRoute(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <RouterContext.Provider value={{ route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

/** Access current route and navigate function anywhere in the tree */
export function useRouter() {
  return useContext(RouterContext);
}

interface RouteProps {
  path: string;
  children: ReactNode;
}

/** Render children only when the current route matches `path` */
export function Route({ path, children }: RouteProps) {
  const { route } = useRouter();
  if (route !== path) return null;
  return <>{children}</>;
}
