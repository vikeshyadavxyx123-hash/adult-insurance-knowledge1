import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Code2, Layers, ArrowUpRight } from 'lucide-react';
import {
  AD_FORMAT_SPECS,
  AdFormat,
  buildAdsterraBannerSrcDoc,
  buildAdsterraNativeSrcDoc,
} from '../config/adsterraConfig';
import { useAdCounter } from '../context/AdCounterContext';

export interface AdSlotProps {
  format: AdFormat;
  slotId: string;
  width?: number;
  height?: number;
  label?: string;
  placement?: string;
  smartlinkText?: string;
  smartlinkSubtext?: string;
  nativeCardsCount?: 3 | 4;
  className?: string;
}

const NATIVE_SAMPLE_ITEMS = [
  {
    sponsor: 'Sponsored Financial Resource',
    title: 'Compare 20-Year Term Life Insurance Rate Classes & Coverage Benchmarks',
    cta: 'View Resource',
  },
  {
    sponsor: 'Partner Healthcare Guide',
    title: 'How Adults Evaluate Deductibles, Copays & HSA-Eligible Plans',
    cta: 'Learn More',
  },
  {
    sponsor: 'Retirement Planning Brief',
    title: 'Fixed Annuity Payouts vs. Long-Term Income Protection Options',
    cta: 'Explore Guide',
  },
  {
    sponsor: 'Disability Literacy Hub',
    title: 'Own-Occupation Disability Clauses Explained for Working Adults',
    cta: 'Read Details',
  },
];

const DISPLAY_FALLBACK_COPY: Record<
  '728x90' | '468x60' | '300x250' | '160x300' | '160x600' | '320x50',
  { headline: string; subcopy: string; cta: string }
> = {
  '728x90': {
    headline: 'Compare Term Life, Health & Retirement Protection Guides',
    subcopy: 'Independent educational coverage calculators & policy benchmarks',
    cta: 'Explore Offers',
  },
  '468x60': {
    headline: 'Adult Insurance & Financial Planning Resources',
    subcopy: 'Check current term & health coverage options',
    cta: 'View Guide',
  },
  '300x250': {
    headline: 'Protect Your Family Income & Long-Term Savings',
    subcopy: 'Explore term life coverage calculators, health plan comparisons, and income protection resources.',
    cta: 'Compare Options',
  },
  '160x300': {
    headline: 'Life & Health Coverage Guides',
    subcopy: 'Compare policy terms & deductibles.',
    cta: 'Explore Now',
  },
  '160x600': {
    headline: 'Adult Protection & Retirement Benchmarks',
    subcopy: 'Review term vs. whole life structures, HSA rules, disability replacement ratios, and claim checklists.',
    cta: 'Compare Plans',
  },
  '320x50': {
    headline: 'Compare Adult Coverage Resources',
    subcopy: 'Sponsored financial guide',
    cta: 'Open',
  },
};

function pickSmartlinkUrl(slotId: string, primary: string, secondary: string): string {
  if (!secondary) return primary;
  let hash = 0;
  for (let i = 0; i < slotId.length; i++) {
    hash = (hash * 31 + slotId.charCodeAt(i)) >>> 0;
  }
  return hash % 2 === 0 ? primary : secondary;
}

/**
 * Renders Adsterra JS tags inside an unsandboxed friendly iframe using
 * document.open()/write()/close() so synchronous document.write() and atOptions
 * work cleanly, while automatically detecting whether the network returned an
 * actual ad creative or returned empty/blocked (HTTP 403 / ad-blocker).
 */
const FriendlyAdsterraFrame: React.FC<{
  htmlPayload: string;
  width: number;
  height: number;
  title: string;
  isFluidWidth?: boolean;
  onFillChange: (filled: boolean) => void;
}> = ({ htmlPayload, width, height, title, isFluidWidth = false, onFillChange }) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    onFillChange(false);
    const iframe = iframeRef.current;
    if (!iframe) return;

    let observer: MutationObserver | null = null;
    let checkTimers: number[] = [];

    const checkCreativeInjected = () => {
      try {
        const doc = iframe.contentDocument;
        if (!doc || !doc.body) return;

        // Look for any injected visual element (iframe, img, a, ins, canvas, svg, or non-empty div/span)
        const nonScriptElements = Array.from(doc.body.querySelectorAll('*')).filter((el) => {
          const tag = el.tagName.toLowerCase();
          if (tag === 'script' || tag === 'style' || tag === 'noscript') return false;
          if (tag === 'div' && el.id.startsWith('container-') && el.children.length === 0 && !el.textContent?.trim()) {
            return false;
          }
          if (tag === 'iframe' || tag === 'img' || tag === 'ins' || tag === 'a' || tag === 'canvas') {
            return true;
          }
          return el.getBoundingClientRect().height > 8 && (el.children.length > 0 || Boolean(el.textContent?.trim()));
        });

        if (nonScriptElements.length > 0) {
          onFillChange(true);
        }
      } catch {
        // Ignore cross-origin frame access errors
      }
    };

    try {
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (doc) {
        doc.open();
        doc.write(htmlPayload);
        doc.close();

        if (doc.body) {
          observer = new MutationObserver(() => {
            checkCreativeInjected();
          });
          observer.observe(doc.body, {
            childList: true,
            subtree: true,
          });
        }
      }
    } catch {
      onFillChange(false);
    }

    checkTimers = [
      window.setTimeout(checkCreativeInjected, 500),
      window.setTimeout(checkCreativeInjected, 1400),
      window.setTimeout(checkCreativeInjected, 2800),
    ];

    return () => {
      observer?.disconnect();
      checkTimers.forEach((id) => window.clearTimeout(id));
    };
  }, [htmlPayload, onFillChange]);

  return (
    <iframe
      ref={iframeRef}
      title={title}
      width={isFluidWidth ? '100%' : width}
      height={height}
      scrolling={isFluidWidth ? 'auto' : 'no'}
      style={{
        border: 0,
        width: isFluidWidth ? '100%' : `${width}px`,
        height: `${height}px`,
        display: 'block',
        background: 'transparent',
      }}
    />
  );
};

export const AdSlot: React.FC<AdSlotProps> = ({
  format,
  slotId,
  width,
  height,
  label,
  placement = 'in-page',
  smartlinkText,
  smartlinkSubtext,
  nativeCardsCount = 4,
  className = '',
}) => {
  const { registerSlot, unregisterSlot, config, openConfigModal } = useAdCounter();
  const [adFilled, setAdFilled] = useState(false);

  const spec = AD_FORMAT_SPECS[format];
  const resolvedWidth = width ?? spec.width;
  const resolvedHeight = height ?? spec.height;
  const resolvedLabel = label ?? spec.label;

  useEffect(() => {
    registerSlot({
      slotId,
      format,
      label: resolvedLabel,
      placement,
    });
    return () => {
      unregisterSlot(slotId);
    };
  }, [slotId, format, resolvedLabel, placement, registerSlot, unregisterSlot]);

  const customSnippet = config.customSlotSnippets[slotId]?.trim() || '';
  const zoneKey =
    format === '728x90' ||
    format === '468x60' ||
    format === '300x250' ||
    format === '160x300' ||
    format === '160x600' ||
    format === '320x50'
      ? config.zoneKeys[format]?.trim() || ''
      : '';

  const iframeHtmlPayload = useMemo(() => {
    if (customSnippet) {
      return `<!doctype html><html><head><meta charset="utf-8"><base target="_blank" /><style>html,body{margin:0;padding:0;overflow:hidden;display:flex;justify-content:center;align-items:center;}</style></head><body>${customSnippet}</body></html>`;
    }
    if (format === 'native' && config.nativeBannerScriptUrl?.trim() && config.nativeContainerId?.trim()) {
      return buildAdsterraNativeSrcDoc(
        config.nativeBannerScriptUrl,
        config.nativeContainerId
      );
    }
    if (zoneKey) {
      return buildAdsterraBannerSrcDoc(
        zoneKey,
        resolvedWidth,
        resolvedHeight,
        config.invokeHost || 'brijmohan.org/22'
      );
    }
    return '';
  }, [
    customSnippet,
    format,
    config.nativeBannerScriptUrl,
    config.nativeContainerId,
    zoneKey,
    resolvedWidth,
    resolvedHeight,
    config.invokeHost,
  ]);

  const activeSmartlink = pickSmartlinkUrl(
    slotId,
    config.smartlinkUrl,
    config.smartlinkSecondaryUrl
  );
  const isExternalSmart =
    activeSmartlink.startsWith('http://') || activeSmartlink.startsWith('https://');

  // Smartlink format (CTA block or inline editorial sponsor link)
  if (format === 'smartlink') {
    const href = activeSmartlink || '#adsterra-smartlink';
    return (
      <div
        data-adsterra-slot={slotId}
        data-adsterra-format="smartlink"
        className={`w-full border border-slate-200 bg-slate-50 px-4 py-3 transition-colors hover:border-blue-900/40 ${className}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-slate-500">
              <span className="font-medium text-slate-700">SPONSORED RESOURCE</span>
              <span aria-hidden="true">·</span>
              <span>{slotId}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-slate-900">
              {smartlinkText || 'Compare Educational Policy & Financial Literacy Guides'}
            </p>
            {smartlinkSubtext && (
              <p className="mt-0.5 text-xs text-slate-600">{smartlinkSubtext}</p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={href}
              target={isExternalSmart ? '_blank' : undefined}
              rel="sponsored nofollow noopener noreferrer"
              onClick={(e) => {
                if (!isExternalSmart) {
                  e.preventDefault();
                  openConfigModal(slotId);
                }
              }}
              className="inline-flex items-center gap-1.5 bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-900 whitespace-nowrap shrink-0"
            >
              <span>Explore Resource</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => openConfigModal(slotId)}
              title="Inspect Smartlink slot"
              className="inline-flex items-center gap-1 border border-slate-300 bg-white px-2.5 py-2 text-[11px] font-mono text-slate-600 hover:border-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              <Code2 className="h-3 w-3" />
              <span>Code</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Native Banner format (runs live Native script in friendly iframe; renders clickable Smartlink Native Grid until/unless Adsterra fills)
  if (format === 'native') {
    const items = NATIVE_SAMPLE_ITEMS.slice(0, nativeCardsCount);
    const smartHref = activeSmartlink || '#adsterra-native-smartlink';
    return (
      <div
        data-adsterra-slot={slotId}
        data-adsterra-format="native"
        className={`relative w-full border border-slate-200 bg-slate-50/80 p-4 ${className}`}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
          <div className="flex items-center gap-2 text-[11px] font-mono text-slate-600">
            <Layers className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-medium text-slate-800">
              SPONSORED RECOMMENDATIONS · NATIVE
            </span>
            <span aria-hidden="true">·</span>
            <span>{slotId}</span>
          </div>
          <button
            type="button"
            onClick={() => openConfigModal(slotId)}
            className="text-[11px] font-mono text-blue-900 underline-offset-2 hover:underline whitespace-nowrap shrink-0"
          >
            Slot Config
          </button>
        </div>

        <div className="relative w-full">
          {/* Live Adsterra Native Banner Frame */}
          {iframeHtmlPayload && (
            <div
              className={
                adFilled
                  ? 'relative z-10 w-full bg-white'
                  : 'pointer-events-none absolute inset-0 z-0 opacity-0 overflow-hidden'
              }
            >
              <FriendlyAdsterraFrame
                htmlPayload={iframeHtmlPayload}
                width={resolvedWidth}
                height={resolvedHeight}
                title={`Adsterra Native (${slotId})`}
                isFluidWidth
                onFillChange={setAdFilled}
              />
            </div>
          )}

          {/* Smartlink-backed Native Grid shown seamlessly when script is blocked/403 */}
          {!adFilled && (
            <div
              className={`relative z-10 grid gap-3 ${
                nativeCardsCount === 4
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                  : 'grid-cols-1 sm:grid-cols-3'
              }`}
            >
              {items.map((item, idx) => (
                <a
                  key={`${slotId}-card-${idx}`}
                  href={smartHref}
                  target={isExternalSmart ? '_blank' : undefined}
                  rel="sponsored nofollow noopener noreferrer"
                  onClick={(e) => {
                    if (!isExternalSmart) {
                      e.preventDefault();
                      openConfigModal(slotId);
                    }
                  }}
                  className="group flex flex-col justify-between border border-slate-200 bg-white p-3.5 transition-colors hover:border-blue-900"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {item.sponsor}
                    </p>
                    <p className="mt-1.5 font-serif text-sm font-semibold leading-snug text-slate-900 group-hover:text-blue-900">
                      {item.title}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-900">
                    <span>{item.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Standard Display Banner formats: 728x90, 468x60, 300x250, 160x300, 160x600, 320x50
  const bannerFormat = format as
    | '728x90'
    | '468x60'
    | '300x250'
    | '160x300'
    | '160x600'
    | '320x50';

  const copy = DISPLAY_FALLBACK_COPY[bannerFormat];
  const isHorizontalStrip = format === '728x90' || format === '468x60' || format === '320x50';
  const isVerticalSkyscraper = format === '160x300' || format === '160x600';

  const sizeClasses: Record<typeof bannerFormat, string> = {
    '728x90': 'w-full max-w-[728px] min-h-[90px] px-4 py-2.5',
    '468x60': 'w-full max-w-[468px] min-h-[60px] px-3 py-2',
    '300x250': 'w-full max-w-[300px] h-[250px] p-5',
    '160x300': 'w-[160px] h-[300px] p-3.5',
    '160x600': 'w-[160px] h-[600px] p-4',
    '320x50': 'w-full max-w-[320px] min-h-[50px] px-3 py-1.5',
  };

  return (
    <div
      data-adsterra-slot={slotId}
      data-adsterra-format={format}
      data-adsterra-dimensions={`${resolvedWidth}x${resolvedHeight}`}
      className={`mx-auto flex w-full flex-col items-center justify-center ${className}`}
    >
      <div
        className="mb-1 flex items-center justify-between gap-2 text-[10px] font-mono text-slate-400"
        style={{ width: `min(100%, ${resolvedWidth}px)` }}
      >
        <span className="truncate">
          ADVERTISEMENT · {resolvedWidth}×{resolvedHeight}
        </span>
        <button
          type="button"
          onClick={() => openConfigModal(slotId)}
          className="shrink-0 hover:text-blue-900"
          title={`Configure slot #${slotId}`}
        >
          #{slotId}
        </button>
      </div>

      <div className="relative flex w-full justify-center overflow-x-auto">
        {/* Live Adsterra Friendly Iframe */}
        {iframeHtmlPayload && (
          <div
            className={
              adFilled
                ? 'relative z-10 shrink-0 border border-slate-200 bg-white'
                : 'pointer-events-none absolute inset-0 z-0 flex justify-center opacity-0 overflow-hidden'
            }
          >
            <FriendlyAdsterraFrame
              htmlPayload={iframeHtmlPayload}
              width={resolvedWidth}
              height={resolvedHeight}
              title={`Adsterra ${format} (${slotId})`}
              onFillChange={setAdFilled}
            />
          </div>
        )}

        {/* Clickable Smartlink Display Creative (visible seamlessly if Adsterra script is blocked/403 in preview) */}
        {!adFilled && (
          <a
            href={activeSmartlink}
            target={isExternalSmart ? '_blank' : undefined}
            rel="sponsored nofollow noopener noreferrer"
            onClick={(e) => {
              if (!isExternalSmart) {
                e.preventDefault();
                openConfigModal(slotId);
              }
            }}
            className={`group relative z-10 flex border border-slate-200 bg-gradient-to-br from-slate-50 to-white transition-colors hover:border-blue-900 ${sizeClasses[bannerFormat]} ${
              isHorizontalStrip
                ? 'items-center justify-between gap-3 text-left'
                : 'flex-col items-start justify-between text-left'
            }`}
          >
            {isHorizontalStrip ? (
              <>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-blue-900">
                    {copy.headline}
                  </p>
                  {format !== '320x50' && (
                    <p className="truncate text-[11px] text-slate-600">
                      {copy.subcopy}
                    </p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 bg-slate-900 px-3 py-1.5 text-[11px] font-medium text-white group-hover:bg-blue-900 whitespace-nowrap shrink-0">
                  <span>{copy.cta}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-400">
                    Sponsored · {resolvedWidth}×{resolvedHeight}
                  </span>
                  <p
                    className={`font-serif font-semibold leading-snug text-slate-900 group-hover:text-blue-900 ${
                      isVerticalSkyscraper ? 'text-sm' : 'text-base'
                    }`}
                  >
                    {copy.headline}
                  </p>
                  <p
                    className={`leading-relaxed text-slate-600 ${
                      isVerticalSkyscraper ? 'text-[11px]' : 'text-xs'
                    }`}
                  >
                    {copy.subcopy}
                  </p>
                </div>

                <div className="w-full pt-2">
                  <span className="inline-flex w-full items-center justify-center gap-1 bg-slate-900 px-3 py-2 text-xs font-medium text-white group-hover:bg-blue-900">
                    <span>{copy.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </>
            )}
          </a>
        )}
      </div>
    </div>
  );
};
