import React, { useEffect, useState } from 'react';
import { BarChart3, ChevronDown, ChevronUp, ExternalLink, X } from 'lucide-react';
import { useAdCounter } from '../context/AdCounterContext';

export const AdsterraGlobalScripts: React.FC = () => {
  const {
    totalSlots,
    countsByFormat,
    registerSlot,
    unregisterSlot,
    config,
    openConfigModal,
  } = useAdCounter();

  const [socialBarDismissed, setSocialBarDismissed] = useState(false);
  const [counterExpanded, setCounterExpanded] = useState(false);

  // Register the 2 global Adsterra formats (Popunder + Social Bar) on mount
  useEffect(() => {
    registerSlot({
      slotId: 'global-popunder-hook',
      format: 'popunder',
      label: 'Global Popunder Trigger',
      placement: 'head-global',
    });
    registerSlot({
      slotId: 'global-social-bar-hook',
      format: 'social-bar',
      label: 'Floating Social Bar',
      placement: 'body-global',
    });
    return () => {
      unregisterSlot('global-popunder-hook');
      unregisterSlot('global-social-bar-hook');
    };
  }, [registerSlot, unregisterSlot]);

  // Inject Popunder <script> dynamically only if not already present in index.html
  useEffect(() => {
    const url = config.popunderScriptUrl?.trim();
    if (!url || (!url.startsWith('http://') && !url.startsWith('https://') && !url.startsWith('//'))) {
      return;
    }
    const alreadyExists = document.querySelector(`script[src="${url}"]`);
    if (alreadyExists) return;

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = url;
    script.setAttribute('data-cfasync', 'false');
    script.async = true;
    script.dataset.adsterraGlobal = 'popunder';
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [config.popunderScriptUrl]);

  // Inject Social Bar <script> dynamically only if not already present in index.html
  useEffect(() => {
    const url = config.socialBarScriptUrl?.trim();
    if (!url || (!url.startsWith('http://') && !url.startsWith('https://') && !url.startsWith('//'))) {
      return;
    }
    const alreadyExists = document.querySelector(`script[src="${url}"]`);
    if (alreadyExists) return;

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = url;
    script.setAttribute('data-cfasync', 'false');
    script.async = true;
    script.dataset.adsterraGlobal = 'social-bar';
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, [config.socialBarScriptUrl]);

  const hasLiveSocialBar = Boolean(config.socialBarScriptUrl?.trim());
  const smartHref = config.smartlinkUrl || '#adsterra-social-bar';
  const isExternalSmart = smartHref.startsWith('http');

  return (
    <>
      <div
        data-adsterra-slot="global-popunder-hook"
        data-adsterra-format="popunder"
        className="sr-only"
        aria-hidden="true"
      >
        Adsterra Popunder Global Trigger Active
      </div>
      <div
        data-adsterra-slot="global-social-bar-hook"
        data-adsterra-format="social-bar"
        className="sr-only"
        aria-hidden="true"
      >
        Adsterra Social Bar Global Script Active
      </div>

      {/* Dev / Preview Live Ad Counter Badge (Bottom Left) */}
      {config.showDevInspector && (
        <div className="fixed bottom-3 left-3 z-40 max-w-[290px]">
          {counterExpanded && (
            <div className="mb-2 border border-slate-300 bg-white p-3 shadow-lg">
              <div className="mb-2 flex items-center justify-between border-b border-slate-200 pb-1.5">
                <span className="font-mono text-[11px] font-semibold text-slate-900">
                  PAGE AD SLOT BREAKDOWN
                </span>
                <button
                  type="button"
                  onClick={() => setCounterExpanded(false)}
                  className="text-slate-400 hover:text-slate-700"
                  aria-label="Collapse breakdown"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-[11px]">
                {Object.entries(countsByFormat).map(([fmt, count]) => (
                  <div key={fmt} className="flex items-center justify-between text-slate-600">
                    <span>{fmt}</span>
                    <span className="font-semibold tabular-nums text-slate-900">{count}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-slate-200 pt-2">
                <span className="font-mono text-[10px] text-emerald-800">
                  {totalSlots >= 30 ? '30+ Target Met' : 'Below 30 Target'}
                </span>
                <button
                  type="button"
                  onClick={() => openConfigModal()}
                  className="bg-slate-900 px-2.5 py-1 font-mono text-[10px] text-white hover:bg-blue-900"
                >
                  Configure Scripts
                </button>
              </div>
            </div>
          )}

          <div className="flex items-center border border-slate-700 bg-slate-900 text-white shadow-md">
            <button
              type="button"
              onClick={() => setCounterExpanded((prev) => !prev)}
              className="flex items-center gap-2 px-3 py-1.5 font-mono text-[11px] hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <BarChart3 className="h-3.5 w-3.5 text-sky-300" />
              <span className="tabular-nums font-semibold">{totalSlots}</span>
              <span>Ad Slots Active</span>
              {counterExpanded ? (
                <ChevronDown className="h-3 w-3 text-slate-400" />
              ) : (
                <ChevronUp className="h-3 w-3 text-slate-400" />
              )}
            </button>
            <button
              type="button"
              onClick={() => openConfigModal()}
              className="border-l border-slate-700 px-2.5 py-1.5 font-mono text-[10px] text-sky-300 hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              Setup
            </button>
          </div>
        </div>
      )}

      {/* Placeholder Social Bar only shown when no live Social Bar script URL is active */}
      {!hasLiveSocialBar && !socialBarDismissed && (
        <div
          className="fixed bottom-3 right-3 z-40 hidden sm:flex max-w-[320px] items-center justify-between gap-2.5 border border-slate-300 bg-white px-3 py-2 shadow-lg"
        >
          <div className="min-w-0">
            <div className="font-mono text-[9px] font-medium text-slate-400">
              ADSTERRA SOCIAL BAR · GLOBAL
            </div>
            <a
              href={smartHref}
              target={isExternalSmart ? '_blank' : undefined}
              rel="sponsored nofollow noopener noreferrer"
              onClick={(e) => {
                if (!isExternalSmart) {
                  e.preventDefault();
                  openConfigModal('global-social-bar-hook');
                }
              }}
              className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-slate-900 hover:text-blue-900"
            >
              <span className="truncate">Compare Term Life & Health Guides</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          </div>
          <button
            type="button"
            onClick={() => setSocialBarDismissed(true)}
            aria-label="Close Social Bar placeholder"
            className="p-1 text-slate-400 hover:text-slate-700 shrink-0"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </>
  );
};
