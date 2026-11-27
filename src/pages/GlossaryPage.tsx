import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { InlineSmartlink } from '../components/EditorialBlocks';
import { PageShell } from '../components/PageShell';

interface GlossaryTerm {
  term: string;
  category: 'Life' | 'Health' | 'Retirement & Disability' | 'Contracts & Claims';
  definition: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  { term: 'Accelerated Death Benefit (ADB)', category: 'Life', definition: 'A policy rider permitting an insured diagnosed with a qualifying terminal or chronic illness to receive a portion of the death benefit while living.' },
  { term: 'Actuarial Table (Mortality / Morbidity)', category: 'Contracts & Claims', definition: 'Statistical tables used by insurers to estimate life expectancy (mortality) or illness/disability incidence rates (morbidity) across age and risk cohorts.' },
  { term: 'Adverse Selection', category: 'Contracts & Claims', definition: 'The tendency for higher-risk individuals to seek insurance more aggressively than lower-risk individuals, which insurers manage via underwriting and open-enrollment windows.' },
  { term: 'Allowed Amount (Contracted Rate)', category: 'Health', definition: 'The maximum negotiated dollar fee an in-network healthcare insurer agrees to reimburse a provider for a specific CPT procedure code.' },
  { term: 'Annually Renewable Term (ART)', category: 'Life', definition: 'A one-year term structure whose premium recalculates upward each policy anniversary based on attained age; common after level-term expiration.' },
  { term: 'Annuity', category: 'Retirement & Disability', definition: 'An insurance contract converting lump-sum or periodic contributions into guaranteed future income streams or tax-deferred fixed growth.' },
  { term: 'Any-Occupation Definition', category: 'Retirement & Disability', definition: 'A stricter disability standard paying benefits only if the insured cannot perform any gainful employment suited to their education, training, and experience.' },
  { term: 'Balance Billing', category: 'Health', definition: 'When an out-of-network provider bills a patient for the difference between the provider’s gross charge and the insurer’s allowed reimbursement.' },
  { term: 'Beneficiary (Primary & Contingent)', category: 'Life', definition: 'The person, trust, or entity designated to receive policy proceeds. Contingent beneficiaries inherit only if all primary beneficiaries predecease the insured.' },
  { term: 'Cash Surrender Value', category: 'Life', definition: 'The net cash reserve a permanent life policyholder receives upon canceling the contract, equal to accumulated cash value minus any surrender charges or unpaid policy loans.' },
  { term: 'Coinsurance', category: 'Health', definition: 'The percentage split (such as 80/20) between insurer and insured for covered medical costs incurred after the annual deductible is met.' },
  { term: 'Contestability Period', category: 'Contracts & Claims', definition: 'The initial two-year period after policy issuance during which the insurer may investigate application accuracy and rescind coverage for material misrepresentation.' },
  { term: 'Conversion Privilege', category: 'Life', definition: 'A term policy clause permitting conversion into a permanent life contract offered by the same carrier without taking a new medical exam.' },
  { term: 'Copayment (Copay)', category: 'Health', definition: 'A fixed flat dollar fee paid at the time of service for routine visits, urgent care, or prescriptions.' },
  { term: 'Declarations Page', category: 'Contracts & Claims', definition: 'The front summary sheet of an insurance contract identifying named insureds, coverage limits, policy dates, riders, and premium amounts.' },
  { term: 'Deductible', category: 'Health', definition: 'The initial dollar amount a policyholder must pay out of pocket within a plan year before insurance cost-sharing begins.' },
  { term: 'Elimination Period', category: 'Retirement & Disability', definition: 'The waiting period (commonly 30 to 180 days) between the onset of a qualifying disability or LTC need and when monthly benefit payouts begin.' },
  { term: 'Exclusion', category: 'Contracts & Claims', definition: 'A specific peril, condition, or circumstance explicitly removed from coverage inside the policy contract.' },
  { term: 'Explanation of Benefits (EOB)', category: 'Health', definition: 'An informational statement from a health insurer detailing billed charges, network discounts, plan payments, and verified patient responsibility.' },
  { term: 'Fiduciary Standard', category: 'Retirement & Disability', definition: 'A legal obligation requiring an advisor to act solely in the client’s best financial interest, distinct from suitability standards.' },
  { term: 'Free-Look Period', category: 'Contracts & Claims', definition: 'A statutory window (typically 10 to 30 days after policy delivery) allowing a new policyholder to cancel for a full refund of initial premiums.' },
  { term: 'Grace Period', category: 'Contracts & Claims', definition: 'The post-due-date window (commonly 30 or 31 days) during which an overdue premium may be paid without causing the policy to lapse.' },
  { term: 'Guaranteed Universal Life (GUL)', category: 'Life', definition: 'A universal life structure engineered to maintain a guaranteed lifelong death benefit at lower premiums by minimizing internal cash-value accumulation.' },
  { term: 'Health Savings Account (HSA)', category: 'Health', definition: 'A tax-advantaged medical savings account paired with qualifying High-Deductible Health Plans (HDHPs) offering deductible contributions, tax-free growth, and tax-free qualified withdrawals.' },
  { term: 'In-Network vs. Out-of-Network', category: 'Health', definition: 'Distinction between providers who hold discounted reimbursement contracts with your insurer versus non-contracted providers.' },
  { term: 'Lapse', category: 'Contracts & Claims', definition: 'Termination of insurance coverage due to non-payment of premiums beyond the contractual grace period.' },
  { term: 'Level Term Life', category: 'Life', definition: 'Term life insurance whose death benefit and annual premium remain fixed throughout a 10-, 15-, 20-, or 30-year guarantee period.' },
  { term: 'Long-Term Care (LTC)', category: 'Retirement & Disability', definition: 'Custodial and personal assistance with Activities of Daily Living (bathing, dressing, eating, toileting, transferring, continence) or cognitive supervision.' },
  { term: 'Out-of-Pocket Maximum (MOOP)', category: 'Health', definition: 'The annual statutory ceiling on total in-network deductibles, copays, and coinsurance a covered person or family can pay in one plan year.' },
  { term: 'Own-Occupation Definition', category: 'Retirement & Disability', definition: 'A disability contract standard paying full benefits if you cannot perform the material duties of your specific profession, even if you earn income in another field.' },
  { term: 'Paid-Up Additions (PUAs)', category: 'Life', definition: 'Small blocks of fully paid whole life coverage purchased with policy dividends or extra premiums that increase both cash value and death benefit.' },
  { term: 'Per Stirpes', category: 'Life', definition: 'A beneficiary distribution rule ensuring that if a named beneficiary dies before the insured, their share passes to their surviving children.' },
  { term: 'Policy Loan', category: 'Life', definition: 'An interest-bearing loan secured by the cash value of a permanent life insurance contract; unpaid balances reduce the death benefit.' },
  { term: 'Pre-Authorization (Prior Auth)', category: 'Health', definition: 'Insurer approval required before certain non-emergency surgeries, advanced imaging, or specialty medications to confirm medical necessity.' },
  { term: 'Premium', category: 'Contracts & Claims', definition: 'The periodic payment (monthly, quarterly, or annual) required to keep an insurance contract in force.' },
  { term: 'Qualifying Life Event (QLE)', category: 'Health', definition: 'A major life change—such as marriage, childbirth, relocation, or loss of coverage—that opens a Special Enrollment Period outside annual open enrollment.' },
  { term: 'Reinstatement', category: 'Contracts & Claims', definition: 'The formal process of restoring a lapsed policy by paying overdue premiums plus interest and submitting renewed evidence of insurability.' },
  { term: 'Rider', category: 'Contracts & Claims', definition: 'An optional contractual amendment adding, modifying, or restricting benefits on a base insurance policy.' },
  { term: 'Sequence-of-Returns Risk', category: 'Retirement & Disability', definition: 'The hazard that poor investment returns early in retirement, combined with ongoing withdrawals, permanently impairs portfolio longevity.' },
  { term: 'Subrogation', category: 'Contracts & Claims', definition: 'An insurer’s legal right after paying a claim to pursue recovery from a third party responsible for causing the loss.' },
  { term: 'Surrender Charge', category: 'Retirement & Disability', definition: 'An early-withdrawal or cancellation fee applied during the initial years of a deferred annuity or cash-value life contract.' },
  { term: 'Underwriting', category: 'Contracts & Claims', definition: 'The risk-evaluation process insurers perform—reviewing medical, occupational, and financial records—to accept, rate, or decline an application.' },
  { term: 'Waiver of Premium', category: 'Life', definition: 'A rider suspending premium obligations while keeping coverage active if the insured suffers a qualifying long-term total disability.' },
];

const CATEGORIES = ['All', 'Life', 'Health', 'Retirement & Disability', 'Contracts & Claims'] as const;

export const GlossaryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  // Split filtered results into 4 visual bands so in-article ad slots remain interspersed cleanly
  const chunk1 = filteredTerms.slice(0, 10);
  const chunk2 = filteredTerms.slice(10, 21);
  const chunk3 = filteredTerms.slice(21, 32);
  const chunk4 = filteredTerms.slice(32);

  return (
    <PageShell
      pageKey="glossary"
      kicker="Reference Dictionary"
      title="Adult Insurance & Financial Glossary: 43 Essential Policy Terms"
      subtitle="A plain-language reference lexicon decoding actuarial terminology, healthcare billing language, disability definitions, and insurance contract clauses."
      readTime="16 min reference"
      toc={[
        { id: 'glossary-filter', label: 'Search & Category Filter' },
        { id: 'terms-a-c', label: 'Terms Band 1 (A – C)' },
        { id: 'terms-d-l', label: 'Terms Band 2 (D – L)' },
        { id: 'terms-m-q', label: 'Terms Band 3 (M – Q)' },
        { id: 'terms-r-w', label: 'Terms Band 4 (R – W)' },
      ]}
    >
      {/* In-Article Ad 1 */}
      <AdSlot
        format="468x60"
        slotId="glossary-in-468x60-1"
        placement="after-header"
        label="Glossary Intro Banner"
      />

      {/* Filter Toolbar */}
      <section id="glossary-filter" className="space-y-4">
        <div className="border border-slate-200 bg-slate-50 p-4 space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms (e.g., deductible, per stirpes, subrogation, elimination period)..."
              className="w-full border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-blue-900 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-500'
                }`}
              >
                {cat}
              </button>
            ))}
            <span className="ml-auto font-mono text-xs tabular-nums text-slate-500">
              Showing {filteredTerms.length} of {GLOSSARY_TERMS.length} terms
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-600">
          Need context on how these contract clauses work in practice? Review our{' '}
          <InlineSmartlink text="educational policy terminology & claims benchmarks" slotTag="glossary-inline-1" />.
        </p>

        {/* In-Article Ad 2 */}
        <AdSlot
          format="300x250"
          slotId="glossary-in-300x250-1"
          placement="below-filter"
          label="Glossary Rectangle 1"
        />
      </section>

      {/* In-Article Ad 3 */}
      <AdSlot
        format="native"
        slotId="glossary-in-native-1"
        placement="above-band-1"
        nativeCardsCount={4}
      />

      {filteredTerms.length === 0 ? (
        <div className="border border-slate-200 bg-slate-50 p-8 text-center">
          <p className="font-serif text-lg font-medium text-slate-900">
            No glossary terms matched &ldquo;{query}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-3 bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-blue-900"
          >
            Reset Glossary Filter
          </button>
        </div>
      ) : null}

      {/* Band 1 */}
      <section id="terms-a-c" className="space-y-3">
        <h2 className="font-serif text-xl font-semibold text-slate-950">
          Section A – C ({chunk1.length} entries)
        </h2>
        <dl className="divide-y divide-slate-200 border border-slate-200 bg-white">
          {chunk1.map((item) => (
            <div key={item.term} className="p-4">
              <dt className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-serif text-base font-semibold text-slate-900">
                  {item.term}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {item.category}
                </span>
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {item.definition}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* In-Article Ad 4 & 5 */}
      <AdSlot
        format="728x90"
        slotId="glossary-in-728x90-1"
        placement="between-bands-1-2"
        label="Glossary Mid Leaderboard 1"
      />
      <AdSlot
        format="smartlink"
        slotId="glossary-in-smartlink-1"
        placement="between-bands-1-2-smart"
        smartlinkText="Compare Policy Contract Terms Across Life & Health Guides"
      />

      {/* Band 2 */}
      <section id="terms-d-l" className="space-y-3">
        <h2 className="font-serif text-xl font-semibold text-slate-950">
          Section D – L ({chunk2.length} entries)
        </h2>
        <dl className="divide-y divide-slate-200 border border-slate-200 bg-white">
          {chunk2.map((item) => (
            <div key={item.term} className="p-4">
              <dt className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-serif text-base font-semibold text-slate-900">
                  {item.term}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {item.category}
                </span>
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {item.definition}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* In-Article Ad 6 & 7 */}
      <div className="grid gap-4 sm:grid-cols-2 place-items-center py-2">
        <AdSlot
          format="300x250"
          slotId="glossary-in-300x250-2"
          placement="mid-pair-left"
          label="Glossary Rectangle A"
        />
        <AdSlot
          format="300x250"
          slotId="glossary-in-300x250-3"
          placement="mid-pair-right"
          label="Glossary Rectangle B"
        />
      </div>

      {/* In-Article Ad 8 */}
      <AdSlot
        format="320x50"
        slotId="glossary-in-320x50-1"
        placement="above-band-3"
        label="Glossary Mobile Strip"
      />

      {/* Band 3 */}
      <section id="terms-m-q" className="space-y-3">
        <h2 className="font-serif text-xl font-semibold text-slate-950">
          Section M – Q ({chunk3.length} entries)
        </h2>
        <dl className="divide-y divide-slate-200 border border-slate-200 bg-white">
          {chunk3.map((item) => (
            <div key={item.term} className="p-4">
              <dt className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-serif text-base font-semibold text-slate-900">
                  {item.term}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {item.category}
                </span>
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {item.definition}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* In-Article Ad 9 & 10 */}
      <AdSlot
        format="468x60"
        slotId="glossary-in-468x60-2"
        placement="between-bands-3-4"
        label="Glossary Mid Banner 2"
      />
      <AdSlot
        format="native"
        slotId="glossary-in-native-2"
        placement="between-bands-3-4-native"
        nativeCardsCount={3}
      />

      {/* Band 4 */}
      <section id="terms-r-w" className="space-y-3">
        <h2 className="font-serif text-xl font-semibold text-slate-950">
          Section R – W ({chunk4.length} entries)
        </h2>
        <dl className="divide-y divide-slate-200 border border-slate-200 bg-white">
          {chunk4.map((item) => (
            <div key={item.term} className="p-4">
              <dt className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-serif text-base font-semibold text-slate-900">
                  {item.term}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {item.category}
                </span>
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {item.definition}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* In-Article Ad 11 & 12 */}
      <AdSlot
        format="728x90"
        slotId="glossary-in-728x90-2"
        placement="below-glossary"
        label="Glossary Mid Leaderboard 2"
      />
      <AdSlot
        format="smartlink"
        slotId="glossary-in-smartlink-2"
        placement="below-glossary-smart"
        smartlinkText="Proceed to Claims Workflows & Policy Maintenance Guide"
        smartlinkSubtext="Sponsored Smartlink unit · Configure destination in Adsterra Setup"
      />
    </PageShell>
  );
};
