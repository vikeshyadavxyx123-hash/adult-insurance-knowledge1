import React, { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { useAdCounter } from '../context/AdCounterContext';

export interface FaqItem {
  question: string;
  answer: string;
}

export const InlineSmartlink: React.FC<{
  text: string;
  slotTag?: string;
}> = ({ text, slotTag = '' }) => {
  const { config, openConfigModal } = useAdCounter();
  const useSecondary = slotTag.length % 2 === 1 && Boolean(config.smartlinkSecondaryUrl);
  const href =
    (useSecondary ? config.smartlinkSecondaryUrl : config.smartlinkUrl) || '#smartlink';
  const isExternal = href.startsWith('http');

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel="sponsored nofollow noopener noreferrer"
      onClick={(e) => {
        if (!isExternal) {
          e.preventDefault();
          openConfigModal();
        }
      }}
      className="inline-flex items-center gap-1 font-medium text-blue-900 underline decoration-blue-900/40 underline-offset-2 hover:text-slate-950 hover:decoration-slate-950"
    >
      <span>{text}</span>
      <ExternalLink className="h-3 w-3 inline shrink-0" />
    </a>
  );
};

export const EditorialCallout: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => (
  <div className="border border-slate-200 bg-slate-50 p-5">
    <h4 className="font-serif text-base font-semibold text-slate-900">{title}</h4>
    <div className="mt-2 text-sm leading-relaxed text-slate-700">{children}</div>
  </div>
);

export const ComparisonTable: React.FC<{
  headers: string[];
  rows: string[][];
  caption?: string;
}> = ({ headers, rows, caption }) => (
  <div className="overflow-x-auto border border-slate-200 bg-white">
    <table className="w-full border-collapse text-left text-sm">
      {caption && (
        <caption className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-left font-mono text-xs text-slate-600">
          {caption}
        </caption>
      )}
      <thead>
        <tr className="border-b border-slate-200 bg-slate-50">
          {headers.map((header) => (
            <th
              key={header}
              className="px-4 py-3 font-sans text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-200">
        {rows.map((row, idx) => (
          <tr key={idx} className="hover:bg-slate-50/70">
            {row.map((cell, cellIdx) => (
              <td
                key={cellIdx}
                className={`px-4 py-3 align-top leading-relaxed ${
                  cellIdx === 0
                    ? 'font-medium text-slate-900'
                    : 'text-slate-700 tabular-nums'
                }`}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const FaqAccordion: React.FC<{ items: FaqItem[] }> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 border border-slate-200 bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors"
            >
              <span className="font-serif text-base font-medium text-slate-900">
                {item.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-4 text-sm leading-relaxed text-slate-700">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const EditorialImage: React.FC<{
  src: string;
  alt: string;
  caption: string;
}> = ({ src, alt, caption }) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="my-4">
      <div className="overflow-hidden border border-slate-200 bg-slate-100">
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-auto w-full object-cover max-h-[420px]"
          />
        ) : (
          <div className="flex h-56 w-full items-center justify-center bg-slate-100 p-6 text-center text-xs font-mono text-slate-500">
            Editorial Figure — {alt}
          </div>
        )}
      </div>
      <figcaption className="mt-2 font-serif text-xs italic text-slate-500">
        {caption}
      </figcaption>
    </figure>
  );
};
