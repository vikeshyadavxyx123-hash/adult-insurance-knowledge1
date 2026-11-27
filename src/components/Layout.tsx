import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_ROUTES, useRouter } from '../context/RouterContext';
import { useAdCounter } from '../context/AdCounterContext';
import { AdsterraGlobalScripts } from './AdsterraGlobalScripts';
import { AdConfigModal } from './AdConfigModal';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentPath, navigate } = useRouter();
  const { openConfigModal, totalSlots } = useAdCounter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Top Navigation Bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="font-serif text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            ClearPolicy
          </a>

          {/* Zone 2: Desktop Single-Line Navigation Links (All 8 Pages) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-600"
          >
            {SITE_ROUTES.map((route) => {
              const isActive = currentPath === route.path;
              return (
                <a
                  key={route.path}
                  href={route.path}
                  onClick={(e) => handleLinkClick(e, route.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'border-blue-900 text-slate-950 font-semibold'
                      : 'border-transparent hover:border-slate-300 hover:text-slate-950'
                  }`}
                >
                  {route.shortLabel}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openConfigModal()}
              className="border border-slate-900 bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-900 hover:border-blue-900 whitespace-nowrap shrink-0"
            >
              Adsterra Setup
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="lg:hidden border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-slate-200 bg-slate-50 px-4 py-3 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {SITE_ROUTES.map((route) => {
                const isActive = currentPath === route.path;
                return (
                  <a
                    key={route.path}
                    href={route.path}
                    onClick={(e) => handleLinkClick(e, route.path)}
                    className={`border px-3 py-2 text-xs font-medium whitespace-nowrap truncate ${
                      isActive
                        ? 'border-blue-900 bg-white text-blue-900 font-semibold'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {route.label}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Non-intrusive Educational Notice Bar */}
      <div className="border-b border-slate-200 bg-slate-50/80 px-4 py-2 text-center text-xs text-slate-600 sm:px-6">
        <span>
          General Insurance &amp; Financial Education Only — Content on ClearPolicy is strictly informational and does not constitute licensed financial, tax, or legal advice.
        </span>{' '}
        <a
          href="/about-disclaimer"
          onClick={(e) => handleLinkClick(e, '/about-disclaimer')}
          className="font-medium text-blue-900 underline underline-offset-2 hover:text-slate-900 whitespace-nowrap"
        >
          Read Editorial Disclaimer
        </a>
      </div>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Editorial Footer Linking All 8 Pages */}
      <footer className="mt-12 border-t border-slate-200 bg-slate-50 text-slate-700 pb-16 sm:pb-14">
        <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="font-serif text-xl font-bold text-slate-900"
              >
                ClearPolicy
              </a>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                An independent adult financial literacy publication explaining life insurance structures, healthcare cost-sharing, retirement income protection, and policy claims mechanics in clear, unhurried prose.
              </p>
              <p className="mt-4 max-w-lg border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-500">
                <strong>Non-Advisory Notice:</strong> ClearPolicy does not sell insurance policies, issue quotes, act as a broker or fiduciary, or provide individualized financial, medical, or legal advice. Always review official policy contracts and consult state-licensed professionals before making coverage decisions.
              </p>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-900">
                Core Coverage Guides
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {SITE_ROUTES.slice(0, 4).map((route) => (
                  <li key={route.path}>
                    <a
                      href={route.path}
                      onClick={(e) => handleLinkClick(e, route.path)}
                      className="text-slate-600 hover:text-blue-900 hover:underline underline-offset-2"
                    >
                      {route.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-900">
                Planning &amp; Reference
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {SITE_ROUTES.slice(4).map((route) => (
                  <li key={route.path}>
                    <a
                      href={route.path}
                      onClick={(e) => handleLinkClick(e, route.path)}
                      className="text-slate-600 hover:text-blue-900 hover:underline underline-offset-2"
                    >
                      {route.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500">
            <p>© 2026 ClearPolicy Educational Review. Strictly informational resource.</p>
            <div className="flex items-center gap-4 font-mono text-[11px]">
              <span>Active Ad Slots on Page: {totalSlots}</span>
              <button
                type="button"
                onClick={() => openConfigModal()}
                className="text-blue-900 underline underline-offset-2 hover:text-slate-900"
              >
                Manage Adsterra Codes
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Adsterra Popunder, Social Bar & Live Ad Counter */}
      <AdsterraGlobalScripts />
      <AdConfigModal />
    </div>
  );
};
