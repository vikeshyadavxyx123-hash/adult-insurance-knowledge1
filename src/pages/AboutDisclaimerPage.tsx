import React from 'react';
import { AdSlot } from '../components/AdSlot';
import {
  ComparisonTable,
  EditorialCallout,
  FaqAccordion,
  InlineSmartlink,
} from '../components/EditorialBlocks';
import { PageShell } from '../components/PageShell';
import { useAdCounter } from '../context/AdCounterContext';

export const AboutDisclaimerPage: React.FC = () => {
  const { openConfigModal, totalSlots } = useAdCounter();

  return (
    <PageShell
      pageKey="about"
      kicker="About & Editorial Standards"
      title="Editorial Mission, Research Methodology & Non-Advisory Disclaimer"
      subtitle="How ClearPolicy researches adult insurance concepts, maintains strict independence from carriers and brokers, and supports free public access through transparent advertising."
      readTime="10 min read"
      toc={[
        { id: 'mission', label: 'Educational Mission & Independence' },
        { id: 'methodology', label: 'How Guides Are Researched & Updated' },
        { id: 'disclaimer', label: 'Informational-Only Legal Disclaimer' },
        { id: 'ad-disclosure', label: 'Advertising & Adsterra Transparency' },
        { id: 'about-faqs', label: 'Editorial Policy FAQs' },
      ]}
    >
      {/* In-Article Ad 1 */}
      <AdSlot
        format="468x60"
        slotId="about-in-468x60-1"
        placement="after-header"
        label="About Page Intro Banner"
      />

      {/* Section 1 */}
      <section id="mission" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          01. Our Educational Mission: Clarity Without Commission Pressure
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-slate-900">
          Insurance contracts are among the longest and most consequential legal agreements adults sign, yet mainstream guidance is frequently fragmented across carrier marketing brochures or commission-driven sales funnels. ClearPolicy was established with a single objective: to publish calm, plain-language educational primers explaining how life, health, disability, and retirement protection contracts actually function under the hood.
        </p>
        <p className="text-[15px] leading-relaxed text-slate-700">
          We do not underwrite policies, broker applications, sell consumer leads to call centers, or endorse specific insurance carriers. Every interactive worksheet on this site—such as the DIME estimator, health cost-sharing calculator, and term-vs-whole explorer—is designed purely for conceptual learning. You can also review{' '}
          <InlineSmartlink text="external public financial literacy resources" slotTag="about-inline-1" /> via our sponsored partner links.
        </p>

        {/* In-Article Ad 2 */}
        <AdSlot
          format="300x250"
          slotId="about-in-300x250-1"
          placement="mid-section-1"
          label="About Page Rectangle 1"
        />
      </section>

      {/* In-Article Ad 3 */}
      <AdSlot
        format="native"
        slotId="about-in-native-1"
        placement="between-sections-1-2"
        nativeCardsCount={4}
      />

      {/* Section 2 */}
      <section id="methodology" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          02. How Guides Are Researched, Verified &amp; Maintained
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Editorial content on ClearPolicy is structured around primary regulatory frameworks, model policy language published by state insurance departments, and standard actuarial definitions. Whenever numerical examples appear (such as cost-sharing splits or 20-year premium trade-offs), they are labeled explicitly as illustrative educational models rather than market quotes.
        </p>

        <ComparisonTable
          caption="Table 8.1 — ClearPolicy Editorial Verification Standards"
          headers={['Editorial Dimension', 'Standard Applied on ClearPolicy', 'What We Exclude']}
          rows={[
            ['Source Material', 'Specimen policy filings, NAIC consumer guides, federal health cost-sharing rules', 'Unverified carrier marketing claims or promotional hype'],
            ['Numerical Examples', 'Clearly labeled hypothetical scenarios with transparent math formulas', 'Binding premium quotes or guaranteed investment projections'],
            ['Product Comparisons', 'Objective structural trade-offs (liquidity, fees, riders, exclusions)', '"Best company" rankings paid for by affiliate commissions'],
            ['Update Cadence', 'Annual review of statutory limits, HSA thresholds, and enrollment windows', 'Outdated legacy rules left unannotated'],
          ]}
        />

        {/* In-Article Ad 4 */}
        <AdSlot
          format="728x90"
          slotId="about-in-728x90-1"
          placement="below-methodology-table"
          label="About Page Mid Leaderboard 1"
        />
      </section>

      {/* Section 3: Legal Disclaimer */}
      <section id="disclaimer" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          03. Informational-Only &amp; Non-Advisory Legal Disclaimer
        </h2>
        <EditorialCallout title="Important Regulatory & Educational Notice">
          All articles, tables, glossaries, and calculators published on ClearPolicy are provided strictly for general educational and informational purposes. Nothing on this website constitutes licensed insurance advice, financial planning advice, investment advice, tax advice, medical advice, or legal counsel. Insurance regulations, underwriting guidelines, policy riders, and tax rules vary significantly by state, country, carrier, and individual household circumstances. Before purchasing, replacing, surrendering, or modifying any financial or insurance contract, consult a state-licensed insurance producer, Certified Financial Planner (CFP), CPA, or qualified attorney, and read the official specimen policy contract in full.
        </EditorialCallout>

        {/* In-Article Ad 5 */}
        <AdSlot
          format="smartlink"
          slotId="about-in-smartlink-1"
          placement="below-disclaimer"
          smartlinkText="Explore Independent Insurance & Financial Education Partners"
          smartlinkSubtext="Adsterra Smartlink Resource Placement"
        />
      </section>

      {/* Section 4: Adsterra Disclosure */}
      <section id="ad-disclosure" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          04. Reader-Supported Advertising &amp; Adsterra Integration Transparency
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          To keep every long-form guide, glossary entry, and interactive worksheet free without paywalls or mandatory account registrations, ClearPolicy displays programmatic advertising slots across its header, sidebars, in-article breaks, and pre-footer grids. Currently, <strong>{totalSlots}</strong> configurable Adsterra ad placements are active on this page—spanning Leaderboard (`728x90`), Banner (`468x60`), Medium Rectangle (`300x250`), Skyscraper (`160x600` &amp; `160x300`), Mobile Leaderboard (`320x50`), Native Banner grids, Smartlinks, Social Bar, and Popunder script hooks.
        </p>

        <div className="border border-slate-200 bg-slate-50 p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-serif text-base font-semibold text-slate-900">
              Publisher Adsterra Configuration Panel
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Site administrators can paste live Adsterra zone keys, Smartlink URLs, Popunder tags, and Social Bar scripts directly from the setup inspector.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openConfigModal()}
            className="bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-blue-900 whitespace-nowrap shrink-0"
          >
            Open Adsterra Setup
          </button>
        </div>

        {/* In-Article Ad 6 & 7: Paired 300x250 */}
        <div className="grid gap-4 sm:grid-cols-2 place-items-center py-2">
          <AdSlot
            format="300x250"
            slotId="about-in-300x250-2"
            placement="mid-pair-left"
            label="About Page Rectangle A"
          />
          <AdSlot
            format="300x250"
            slotId="about-in-300x250-3"
            placement="mid-pair-right"
            label="About Page Rectangle B"
          />
        </div>

        {/* In-Article Ad 8 */}
        <AdSlot
          format="320x50"
          slotId="about-in-320x50-1"
          placement="below-disclosure-pair"
          label="About Page Mobile Strip"
        />

        {/* In-Article Ad 9 */}
        <AdSlot
          format="468x60"
          slotId="about-in-468x60-2"
          placement="above-native-2"
          label="About Page Mid Banner 2"
        />

        {/* In-Article Ad 10 */}
        <AdSlot
          format="native"
          slotId="about-in-native-2"
          placement="above-faqs-native"
          nativeCardsCount={3}
        />
      </section>

      {/* In-Article Ad 11 */}
      <AdSlot
        format="728x90"
        slotId="about-in-728x90-2"
        placement="above-faqs"
        label="About Page Mid Leaderboard 2"
      />

      {/* Section 5: FAQs */}
      <section id="about-faqs" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          05. Editorial &amp; Advertising Policy FAQs
        </h2>
        <FaqAccordion
          items={[
            {
              question: 'Do advertisers influence which insurance concepts or policy caveats ClearPolicy highlights?',
              answer:
                'No. Display banners, native grids, and Smartlinks are strictly separated from editorial prose. ClearPolicy discusses policy downsides—such as surrender charges, exclusions, and contestability periods—candidly across every guide.',
            },
            {
              question: 'Can I rely on the DIME or Health Cost-Sharing worksheets to choose my exact policy limit?',
              answer:
                'No. Our interactive worksheets are simplified arithmetic illustrations designed to teach how variables interact. Real coverage underwriting must account for state laws, tax brackets, employer benefits, and full household balance sheets.',
            },
            {
              question: 'Where do publishers paste live Adsterra scripts in this codebase?',
              answer:
                'Global Popunder and Social Bar tags can be pasted directly into index.html (clearly commented) or configured at runtime via src/config/adsterraConfig.ts and the Adsterra Setup button in the top navigation bar.',
            },
          ]}
        />

        {/* In-Article Ad 12 */}
        <AdSlot
          format="smartlink"
          slotId="about-in-smartlink-2"
          placement="below-faqs"
          smartlinkText="Return to Home Overview & Core Adult Insurance Guides"
          smartlinkSubtext="Sponsored Smartlink unit · Configure destination in Adsterra Setup"
        />
      </section>
    </PageShell>
  );
};
