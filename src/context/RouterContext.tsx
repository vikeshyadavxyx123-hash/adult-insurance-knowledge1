import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface RouteDefinition {
  path: string;
  label: string;
  shortLabel: string;
  title: string;
  category: string;
}

export const SITE_ROUTES: RouteDefinition[] = [
  {
    path: '/',
    label: 'Home',
    shortLabel: 'Home',
    title: 'ClearPolicy — Adult Insurance & Financial Knowledge',
    category: 'Overview',
  },
  {
    path: '/life-insurance',
    label: 'Life Insurance',
    shortLabel: 'Life',
    title: 'Life Insurance Guide — ClearPolicy',
    category: 'Protection',
  },
  {
    path: '/health-insurance',
    label: 'Health Insurance',
    shortLabel: 'Health',
    title: 'Health Insurance Guide — ClearPolicy',
    category: 'Healthcare',
  },
  {
    path: '/term-vs-whole-life',
    label: 'Term vs. Whole Life',
    shortLabel: 'Term vs. Whole',
    title: 'Term vs. Whole Life Comparison — ClearPolicy',
    category: 'Policy Structure',
  },
  {
    path: '/retirement-protection',
    label: 'Retirement & Income',
    shortLabel: 'Retirement',
    title: 'Retirement & Income Protection — ClearPolicy',
    category: 'Income Security',
  },
  {
    path: '/glossary',
    label: 'Glossary',
    shortLabel: 'Glossary',
    title: 'Insurance Glossary & Key Terms — ClearPolicy',
    category: 'Reference',
  },
  {
    path: '/claims-guide',
    label: 'Claims & Management',
    shortLabel: 'Claims',
    title: 'Claims & Policy Management Guide — ClearPolicy',
    category: 'Operations',
  },
  {
    path: '/about-disclaimer',
    label: 'About & Disclaimer',
    shortLabel: 'About',
    title: 'About & Editorial Disclaimer — ClearPolicy',
    category: 'Standards',
  },
];

interface RouterContextValue {
  currentPath: string;
  navigate: (path: string) => void;
  currentRoute: RouteDefinition;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(rawPath: string): string {
  const cleaned = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  const match = SITE_ROUTES.find((r) => r.path === cleaned);
  return match ? match.path : '/';
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  const navigate = useCallback((path: string) => {
    const target = normalizePath(path);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== target) {
        window.history.pushState({}, '', target);
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    setCurrentPath(target);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const currentRoute =
    SITE_ROUTES.find((r) => r.path === currentPath) || SITE_ROUTES[0];

  useEffect(() => {
    document.title = currentRoute.title;
  }, [currentRoute.title]);

  return (
    <RouterContext.Provider value={{ currentPath, navigate, currentRoute }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
