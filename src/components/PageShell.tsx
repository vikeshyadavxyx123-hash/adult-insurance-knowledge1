import React from 'react';
import { AdSlot } from './AdSlot';
import { useRouter } from '../context/RouterContext';

export interface TocItem {
  id: string;
  label: string;
}

export interface PageShellProps {
  pageKey: string;
  kicker: string;
  title: string;
  subtitle: string;
  readTime: string;
  updatedDate?: string;
  toc: TocItem[];
  children: React.ReactNode;
}

export const PageShell: React.FC<PageShellProps> = ({
  pageKey,
  kicker,
  title,
  subtitle,
  readTime,
  updatedDate = 'November 2026',
  toc,
  children,
}) => {
  const { navigate } = useRouter();

  return (
    <div className="bg-white">
      {/* TOP HEADER / BELOW-NAV AD BANNER ZONE (4 Slots) */}
      <section
        aria-label="Top Banner Advertising Zone"
        className="border-b border-slate-200 bg-slate-50/60 py-4"
      >
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-3 px-4 sm:px-6">
          {/* Slot 1: Desktop 728x90 Leaderboard */}
          <AdSlot
            format="728x90"
            slotId={`${pageKey}-top-728x90`}
            placement="top-below-nav"
            label="Top Primary Leaderboard"
          />

          {/* Slot 2 & 3: 468x60 Banner + 320x50 Mobile Leaderboard */}
          <div className="flex w-full max-w-[900px] flex-wrap items-center justify-center gap-3">
            <AdSlot
              format="468x60"
              slotId={`${pageKey}-top-468x60`}
              placement="top-secondary-banner"
              label="Top Secondary Banner"
            />
            <AdSlot
              format="320x50"
              slotId={`${pageKey}-top-320x50`}
              placement="top-mobile-banner"
              label="Top Mobile Strip"
            />
          </div>

          {/* Slot 4: Top Smartlink Sponsor Strip */}
          <div className="w-full max-w-[900px]">
            <AdSlot
              format="smartlink"
              slotId={`${pageKey}-top-smartlink`}
              placement="top-smartlink-bar"
              smartlinkText="Explore Independent Adult Insurance & Retirement Educational Guides"
              smartlinkSubtext="Sponsored partner directory · Configure your Adsterra Smartlink URL"
            />
          </div>
        </div>
      </section>

      {/* MAIN 3-COLUMN EDITORIAL + SIDEBAR AD RAIL LAYOUT */}
      <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* LEFT STICKY / STACKED SIDEBAR RAIL (6 Ad Slots on xl desktop, wraps cleanly below on smaller viewports) */}
          <aside
            aria-label="Left Sidebar Ad Rail"
            className="order-3 xl:order-1 xl:w-[168px] shrink-0"
          >
            <div className="flex flex-wrap justify-center gap-5 xl:flex-col xl:items-center">
              <div className="xl:sticky xl:top-4 space-y-5">
                <AdSlot
                  format="160x600"
                  slotId={`${pageKey}-left-160x600-1`}
                  placement="left-sidebar-top"
                  label="Left Skyscraper 1"
                />
                <AdSlot
                  format="160x300"
                  slotId={`${pageKey}-left-160x300-1`}
                  placement="left-sidebar-upper"
                  label="Left Small Sky 1"
                />
              </div>

              <div className="w-full max-w-[168px]">
                <AdSlot
                  format="smartlink"
                  slotId={`${pageKey}-left-smartlink-1`}
                  placement="left-sidebar-smartlink"
                  smartlinkText="Policy Education Index"
                />
              </div>

              <AdSlot
                format="160x600"
                slotId={`${pageKey}-left-160x600-2`}
                placement="left-sidebar-mid"
                label="Left Skyscraper 2"
              />
              <AdSlot
                format="160x300"
                slotId={`${pageKey}-left-160x300-2`}
                placement="left-sidebar-lower"
                label="Left Small Sky 2"
              />
              <AdSlot
                format="160x600"
                slotId={`${pageKey}-left-160x600-3`}
                placement="left-sidebar-bottom"
                label="Left Skyscraper 3"
              />
            </div>
          </aside>

          {/* CENTER LONG-FORM EDITORIAL COLUMN */}
          <article className="order-1 xl:order-2 min-w-0 flex-1 max-w-[820px] mx-auto">
            {/* Editorial Header */}
            <header className="border-b border-slate-200 pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/');
                  }}
                  className="hover:text-blue-900 hover:underline"
                >
                  ClearPolicy
                </a>
                <span aria-hidden="true">/</span>
                <span className="font-medium text-slate-700">{kicker}</span>
                <span aria-hidden="true">·</span>
                <span>{readTime}</span>
                <span aria-hidden="true">·</span>
                <span>Updated {updatedDate}</span>
              </div>

              <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                {title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {subtitle}
              </p>

              {/* Compact Mobile/Tablet TOC */}
              {toc.length > 0 && (
                <div className="mt-5 border border-slate-200 bg-slate-50 p-4 lg:hidden">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                    In This Guide
                  </p>
                  <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {toc.map((item, idx) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="text-xs font-medium text-blue-900 hover:underline"
                        >
                          {String(idx + 1).padStart(2, '0')}. {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </header>

            {/* Page Body Content + High-Density In-Article Ad Slots */}
            <div className="mt-6 space-y-8">{children}</div>
          </article>

          {/* RIGHT STICKY / STACKED SIDEBAR RAIL (7 Ad Slots) */}
          <aside
            aria-label="Right Sidebar Ad Rail"
            className="order-2 xl:order-3 w-full lg:w-[308px] shrink-0"
          >
            <div className="space-y-6">
              {/* Desktop Table of Contents */}
              {toc.length > 0 && (
                <div className="hidden lg:block border border-slate-200 bg-slate-50 p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-800">
                    Guide Contents
                  </p>
                  <nav aria-label="Article sections" className="mt-2.5 space-y-1.5">
                    {toc.map((item, idx) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="block text-xs leading-snug text-slate-600 hover:text-blue-900 hover:underline underline-offset-2"
                      >
                        <span className="font-mono text-[10px] text-slate-400 mr-1.5">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-5 lg:flex-col lg:items-center">
                <div className="lg:sticky lg:top-4 space-y-5 w-full flex flex-col items-center">
                  <AdSlot
                    format="300x250"
                    slotId={`${pageKey}-right-300x250-1`}
                    placement="right-sidebar-top"
                    label="Right Top Rectangle"
                  />
                  <AdSlot
                    format="smartlink"
                    slotId={`${pageKey}-right-smartlink-1`}
                    placement="right-sidebar-smartlink"
                    smartlinkText="Review Policy Worksheets"
                  />
                </div>

                <AdSlot
                  format="160x600"
                  slotId={`${pageKey}-right-160x600-1`}
                  placement="right-sidebar-skyscraper"
                  label="Right Wide Skyscraper"
                />
                <AdSlot
                  format="300x250"
                  slotId={`${pageKey}-right-300x250-2`}
                  placement="right-sidebar-mid-1"
                  label="Right Mid Rectangle 1"
                />
                <AdSlot
                  format="160x300"
                  slotId={`${pageKey}-right-160x300-1`}
                  placement="right-sidebar-small-sky"
                  label="Right Small Skyscraper"
                />
                <AdSlot
                  format="300x250"
                  slotId={`${pageKey}-right-300x250-3`}
                  placement="right-sidebar-mid-2"
                  label="Right Mid Rectangle 2"
                />
                <AdSlot
                  format="300x250"
                  slotId={`${pageKey}-right-300x250-4`}
                  placement="right-sidebar-bottom"
                  label="Right Bottom Rectangle"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* BOTTOM / PRE-FOOTER MULTI-AD GRID (5 Slots) */}
      <section
        aria-label="Pre-Footer Advertising Grid"
        className="mt-10 border-t border-slate-200 bg-slate-50/70 py-8"
      >
        <div className="mx-auto max-w-[1200px] space-y-6 px-4 sm:px-6">
          <div className="text-center">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Sponsored Educational Resources &amp; Display Grid
            </p>
          </div>

          <AdSlot
            format="728x90"
            slotId={`${pageKey}-prefooter-728x90`}
            placement="prefooter-leaderboard"
            label="Pre-Footer Leaderboard"
          />

          <div className="grid gap-6 md:grid-cols-2 place-items-center max-w-[660px] mx-auto">
            <AdSlot
              format="300x250"
              slotId={`${pageKey}-prefooter-300x250-1`}
              placement="prefooter-rect-left"
              label="Pre-Footer Rectangle A"
            />
            <AdSlot
              format="300x250"
              slotId={`${pageKey}-prefooter-300x250-2`}
              placement="prefooter-rect-right"
              label="Pre-Footer Rectangle B"
            />
          </div>

          <AdSlot
            format="native"
            slotId={`${pageKey}-prefooter-native`}
            placement="prefooter-native-grid"
            nativeCardsCount={4}
          />

          <div className="flex flex-col items-center gap-3">
            <AdSlot
              format="320x50"
              slotId={`${pageKey}-prefooter-320x50`}
              placement="prefooter-mobile-strip"
              label="Pre-Footer Mobile Banner"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
