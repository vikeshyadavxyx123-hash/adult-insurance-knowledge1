import React, { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw, X } from 'lucide-react';
import { AdsterraConfig } from '../config/adsterraConfig';
import { useAdCounter } from '../context/AdCounterContext';

export const AdConfigModal: React.FC = () => {
  const {
    isModalOpen,
    closeConfigModal,
    config,
    updateConfig,
    resetConfig,
    selectedSlotForModal,
    slots,
    totalSlots,
    countsByFormat,
  } = useAdCounter();

  const [draft, setDraft] = useState<AdsterraConfig>(config);
  const [slotSnippet, setSlotSnippet] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDraft(config);
    if (selectedSlotForModal) {
      setSlotSnippet(config.customSlotSnippets[selectedSlotForModal] || '');
    } else {
      setSlotSnippet('');
    }
  }, [config, selectedSlotForModal, isModalOpen]);

  if (!isModalOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const nextConfig: AdsterraConfig = {
      ...draft,
      customSlotSnippets: selectedSlotForModal
        ? {
            ...draft.customSlotSnippets,
            [selectedSlotForModal]: slotSnippet,
          }
        : draft.customSlotSnippets,
    };
    updateConfig(nextConfig);
    closeConfigModal();
  };

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(draft, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="adsterra-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col border border-slate-300 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <p className="font-mono text-[11px] text-slate-500">
              ADSTERRA INTEGRATION MANAGER · {totalSlots} ACTIVE SLOTS ON PAGE
            </p>
            <h2 id="adsterra-modal-title" className="text-xl font-semibold text-slate-900">
              Configure Adsterra Scripts, Keys & Smartlinks
            </h2>
          </div>
          <button
            type="button"
            onClick={closeConfigModal}
            aria-label="Close modal"
            className="border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Active Page Slot Summary */}
          <div className="border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-slate-800">
                LIVE PAGE INVENTORY: {totalSlots} SLOTS REGISTERED
              </span>
              <span className="font-mono text-[11px] text-emerald-800">
                Target: 30+ Ads/Page Verified
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[11px] text-slate-600">
              {Object.entries(countsByFormat).map(([format, count]) => (
                <span key={format}>
                  {format}: <strong className="text-slate-900 tabular-nums">{count}</strong>
                </span>
              ))}
            </div>
          </div>

          {selectedSlotForModal && (
            <div className="border border-blue-200 bg-blue-50/50 p-4">
              <label className="block font-mono text-xs font-semibold text-slate-900">
                CUSTOM HTML / SCRIPT OVERRIDE FOR SLOT: #{selectedSlotForModal}
              </label>
              <p className="mt-1 text-xs text-slate-600">
                Paste a raw Adsterra &lt;script&gt; or &lt;div&gt; snippet specifically for this slot, or leave blank to use the global format key below.
              </p>
              <textarea
                rows={4}
                value={slotSnippet}
                onChange={(e) => setSlotSnippet(e.target.value)}
                placeholder={`<!-- Paste Adsterra script for #${selectedSlotForModal} -->`}
                className="mt-2 w-full border border-slate-300 bg-white p-2.5 font-mono text-xs text-slate-900 focus:border-blue-900 focus:outline-none"
              />
            </div>
          )}

          {/* Global Formats */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-slate-900">
              1. Global Adsterra Formats (Popunder, Social Bar, Smartlink, Native)
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Popunder Script URL
                </label>
                <input
                  type="text"
                  value={draft.popunderScriptUrl}
                  onChange={(e) =>
                    setDraft({ ...draft, popunderScriptUrl: e.target.value })
                  }
                  placeholder="//pl00000000.effectivegatecpm.com/.../pop.js"
                  className="mt-1 w-full border border-slate-300 px-3 py-2 font-mono text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Social Bar Script URL
                </label>
                <input
                  type="text"
                  value={draft.socialBarScriptUrl}
                  onChange={(e) =>
                    setDraft({ ...draft, socialBarScriptUrl: e.target.value })
                  }
                  placeholder="//pl00000000.effectivegatecpm.com/.../social.js"
                  className="mt-1 w-full border border-slate-300 px-3 py-2 font-mono text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Primary Smartlink URL
                </label>
                <input
                  type="text"
                  value={draft.smartlinkUrl}
                  onChange={(e) =>
                    setDraft({ ...draft, smartlinkUrl: e.target.value })
                  }
                  placeholder="https://asiaso.org/4/..."
                  className="mt-1 w-full border border-slate-300 px-3 py-2 font-mono text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Secondary Smartlink URL
                </label>
                <input
                  type="text"
                  value={draft.smartlinkSecondaryUrl}
                  onChange={(e) =>
                    setDraft({ ...draft, smartlinkSecondaryUrl: e.target.value })
                  }
                  placeholder="https://asiaso.org/4/..."
                  className="mt-1 w-full border border-slate-300 px-3 py-2 font-mono text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Native Banner Script URL
                </label>
                <input
                  type="text"
                  value={draft.nativeBannerScriptUrl}
                  onChange={(e) =>
                    setDraft({ ...draft, nativeBannerScriptUrl: e.target.value })
                  }
                  placeholder="https://brijmohan.org/21/..."
                  className="mt-1 w-full border border-slate-300 px-3 py-2 font-mono text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Native Container ID
                </label>
                <input
                  type="text"
                  value={draft.nativeContainerId}
                  onChange={(e) =>
                    setDraft({ ...draft, nativeContainerId: e.target.value })
                  }
                  placeholder="container-..."
                  className="mt-1 w-full border border-slate-300 px-3 py-2 font-mono text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Banner Invoke Host
                </label>
                <input
                  type="text"
                  value={draft.invokeHost}
                  onChange={(e) =>
                    setDraft({ ...draft, invokeHost: e.target.value })
                  }
                  placeholder="brijmohan.org/22"
                  className="mt-1 w-full border border-slate-300 px-3 py-2 font-mono text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Display Banner Keys */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-900">
              2. Display Banner Zone Keys (Applied Across All Matching Sizes)
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {(['728x90', '468x60', '300x250', '160x300', '160x600', '320x50'] as const).map(
                (size) => (
                  <div key={size}>
                    <label className="block font-mono text-[11px] font-medium text-slate-700">
                      {size} Key
                    </label>
                    <input
                      type="text"
                      value={draft.zoneKeys[size]}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          zoneKeys: {
                            ...draft.zoneKeys,
                            [size]: e.target.value,
                          },
                        })
                      }
                      placeholder={`Adsterra ${size} key`}
                      className="mt-1 w-full border border-slate-300 px-2.5 py-1.5 font-mono text-xs focus:border-blue-900 focus:outline-none"
                    />
                  </div>
                )
              )}
            </div>
          </div>

          {/* All Slot IDs Reference List */}
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              3. Registered Slot IDs on Current Page ({slots.length})
            </h3>
            <div className="mt-2 max-h-40 overflow-y-auto border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] text-slate-700">
              <div className="grid gap-1 sm:grid-cols-2">
                {slots.map((slot, index) => (
                  <div key={slot.slotId} className="flex items-center justify-between gap-2 border-b border-slate-200/70 py-1">
                    <span className="truncate">
                      {String(index + 1).padStart(2, '0')}. {slot.slotId}
                    </span>
                    <span className="text-slate-500 shrink-0">{slot.format}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetConfig();
                  closeConfigModal();
                }}
                className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Defaults</span>
              </button>
              <button
                type="button"
                onClick={handleCopyConfig}
                className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied JSON' : 'Copy JSON Config'}</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={closeConfigModal}
                className="border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-slate-900 px-5 py-2 text-xs font-medium text-white hover:bg-blue-900"
              >
                Save Configuration
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
