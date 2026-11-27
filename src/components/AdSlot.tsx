import React, { useEffect, useMemo } from 'react';
import { ExternalLink, Code2, Layers } from 'lucide-react';
import {
  AD_FORMAT_SPECS,
  AdFormat,
  buildAdsterraBannerSrcDoc,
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
    sponsor: 'Sponsored Financial Guide',
    title: 'How Adults Compare Term Life Rate Classes Across 20-Year Horizons',
    cta: 'Review Benchmark Data',
  },
  {
    sponsor: 'Partner Educational Resource',
    title: 'Understanding HSA-Eligible High-Deductible Health Plans for Families',
    cta: 'Explore Plan Basics',
  },
  {
    sponsor: 'Retirement Briefing',
    title: 'Evaluating Fixed Annuity Payout Structures vs. Bond Ladders',
    cta: 'Read Overview',
  },
  {
    sponsor: 'Disability Coverage Guide',
    title: 'Own-Occupation Definitions: What Income Protection Policies Check',
    cta: 'See Checklist',
  },
];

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

  const iframeSrcDoc = useMemo(() => {
    if (customSnippet) {
      return `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;display:flex;justify-content:center;align-items:center;}</style></head><body>${customSnippet}</body></html>`;
    }
    if (zoneKey) {
      return buildAdsterraBannerSrcDoc(
        zoneKey,
        resolvedWidth,
        resolvedHeight,
        config.invokeHost || 'www.highperformanceformat.com'
      );
    }
    return '';
  }, [customSnippet, zoneKey, resolvedWidth, resolvedHeight, config.invokeHost]);

  // If live code/key is configured for a banner slot, render the isolated Adsterra iframe
  if (
    iframeSrcDoc &&
    format !== 'smartlink' &&
    format !== 'popunder' &&
    format !== 'social-bar'
  ) {
    return (
      <div
        data-adsterra-slot={slotId}
        data-adsterra-format={format}
        className={`flex flex-col items-center justify-center overflow-hidden ${className}`}
      >
        <div className="mb-1 flex w-full items-center justify-between text-[10px] font-mono text-slate-400">
          <span>ADVERTISEMENT · {format.toUpperCase()}</span>
          <span>{slotId}</span>
        </div>
        <iframe
          title={`Adsterra ${format} (${slotId})`}
          srcDoc={iframeSrcDoc}
          width={resolvedWidth}
          height={resolvedHeight}
          scrolling="no"
          sandbox="allow-scripts allow-popups allow-top-navigation-by-user-activation allow-same-origin"
          className="max-w-full border border-slate-200 bg-white"
        />
      </div>
    );
  }

  // Smartlink format (CTA block or inline editorial sponsor link)
  if (format === 'smartlink') {
    const href = config.smartlinkUrl || '#adsterra-smartlink';
    const isExternal = href.startsWith('http://') || href.startsWith('https://');
    return (
      <div
        data-adsterra-slot={slotId}
        data-adsterra-format="smartlink"
        className={`w-full border border-dashed border-slate-300 bg-slate-50 px-4 py-3 transition-colors hover:border-blue-900/40 ${className}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-slate-500">
              <span className="font-medium text-slate-700">ADSTERRA SMARTLINK</span>
              <span aria-hidden="true">·</span>
              <span>{slotId}</span>
              <span aria-hidden="true">·</span>
              <span>{isExternal ? 'Live URL Active' : 'Placeholder Hook'}</span>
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
              target={isExternal ? '_blank' : undefined}
              rel="sponsored nofollow noopener noreferrer"
              onClick={(e) => {
                if (!isExternal) {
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
              title="Configure Smartlink URL"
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

  // Native Banner grid format (multi-card widget between sections)
  if (format === 'native') {
    const items = NATIVE_SAMPLE_ITEMS.slice(0, nativeCardsCount);
    const smartHref = config.smartlinkUrl || '#adsterra-native-smartlink';
    const isExternal = smartHref.startsWith('http');
    return (
      <div
        id={`${config.nativeContainerId}-${slotId}`}
        data-adsterra-slot={slotId}
        data-adsterra-format="native"
        className={`w-full border border-dashed border-slate-300 bg-slate-50/80 p-4 ${className}`}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
          <div className="flex items-center gap-2 text-[11px] font-mono text-slate-600">
            <Layers className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-medium text-slate-800">
              ADSTERRA NATIVE BANNER ({nativeCardsCount}-CARD GRID)
            </span>
            <span aria-hidden="true">·</span>
            <span>{slotId}</span>
          </div>
          <button
            type="button"
            onClick={() => openConfigModal(slotId)}
            className="text-[11px] font-mono text-blue-900 underline-offset-2 hover:underline whitespace-nowrap shrink-0"
          >
            Paste Native Script
          </button>
        </div>

        <div
          className={`grid gap-3 ${
            nativeCardsCount === 4
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-1 sm:grid-cols-3'
          }`}
        >
          {items.map((item, idx) => (
            <a
              key={`${slotId}-card-${idx}`}
              href={smartHref}
              target={isExternal ? '_blank' : undefined}
              rel="sponsored nofollow noopener noreferrer"
              onClick={(e) => {
                if (!isExternal) {
                  e.preventDefault();
                  openConfigModal(slotId);
                }
              }}
              className="group flex flex-col justify-between border border-slate-200 bg-white p-3 transition-colors hover:border-slate-400"
            >
              <div>
                <div className="mb-2 flex h-16 w-full items-center justify-center border border-slate-100 bg-slate-100 text-[10px] font-mono text-slate-400">
                  NATIVE THUMBNAIL · 16:9
                </div>
                <p className="text-[10px] font-mono text-slate-400">{item.sponsor}</p>
                <p className="mt-1 text-xs font-semibold leading-snug text-slate-900 group-hover:text-blue-900">
                  {item.title}
                </p>
              </div>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-blue-900">
                {item.cta}
                <ExternalLink className="h-3 w-3" />
              </span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  // Standard display banners: 728x90, 468x60, 300x250, 160x300, 160x600, 320x50
  const sizeContainerClasses: Record<
    '728x90' | '468x60' | '300x250' | '160x300' | '160x600' | '320x50',
    string
  > = {
    '728x90': 'w-full max-w-[728px] min-h-[90px] px-4 py-2',
    '468x60': 'w-full max-w-[468px] min-h-[60px] px-3 py-1.5',
    '300x250': 'w-full max-w-[300px] h-[250px] p-4',
    '160x300': 'w-[160px] h-[300px] p-3',
    '160x600': 'w-[160px] h-[600px] p-3',
    '320x50': 'w-full max-w-[320px] min-h-[50px] px-3 py-1',
  };

  const bannerFormat = format as
    | '728x90'
    | '468x60'
    | '300x250'
    | '160x300'
    | '160x600'
    | '320x50';

  const isCompactHorizontal = format === '320x50' || format === '468x60';
  const isVerticalSkyscraper = format === '160x300' || format === '160x600';

  return (
    <div
      data-adsterra-slot={slotId}
      data-adsterra-format={format}
      data-adsterra-dimensions={`${resolvedWidth}x${resolvedHeight}`}
      className={`mx-auto flex flex-col items-center justify-center ${className}`}
    >
      <div
        onClick={() => openConfigModal(slotId)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openConfigModal(slotId);
          }
        }}
        title={`Configure Adsterra ${format} slot (${slotId})`}
        className={`group relative flex cursor-pointer flex-col items-center justify-center border border-dashed border-slate-300 bg-slate-50/90 text-center transition-colors hover:border-blue-900 hover:bg-slate-100/80 focus-visible:outline-2 focus-visible:outline-blue-900 ${sizeContainerClasses[bannerFormat]}`}
      >
        {isCompactHorizontal ? (
          <div className="flex w-full items-center justify-between gap-2 text-left">
            <div className="min-w-0">
              <div className="truncate font-mono text-[10px] font-medium text-slate-700">
                ADSTERRA · {resolvedWidth}×{resolvedHeight}
              </div>
              <div className="truncate font-mono text-[9px] text-slate-400">
                {resolvedLabel} · {slotId}
              </div>
            </div>
            <span className="border border-slate-200 bg-white px-2 py-0.5 font-mono text-[9px] text-slate-600 group-hover:border-blue-900 group-hover:text-blue-900 whitespace-nowrap shrink-0">
              Paste Code
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-1.5">
            <span className="font-mono text-[10px] font-medium tracking-wider text-slate-400">
              ADSTERRA DISPLAY UNIT
            </span>
            <span className="font-mono text-sm font-semibold tabular-nums text-slate-800">
              {resolvedWidth} × {resolvedHeight}
            </span>
            <span className="text-[11px] font-medium text-slate-600">
              {resolvedLabel}
            </span>
            <span className="font-mono text-[10px] text-slate-400 break-all">
              #{slotId}
            </span>
            {isVerticalSkyscraper && (
              <span className="mt-2 text-[10px] leading-relaxed text-slate-400">
                Sticky / Stacked Sidebar Injection Hook
              </span>
            )}
            <span className="mt-2 inline-flex items-center gap-1 border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] text-slate-600 group-hover:border-blue-900 group-hover:text-blue-900">
              <Code2 className="h-3 w-3" />
              <span>Configure Slot</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
