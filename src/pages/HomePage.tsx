import React, { useState } from 'react';
import { ArrowRight, CheckSquare, Square } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import {
  ComparisonTable,
  EditorialCallout,
  EditorialImage,
  FaqAccordion,
  InlineSmartlink,
} from '../components/EditorialBlocks';
import { PageShell } from '../components/PageShell';
import { useRouter } from '../context/RouterContext';

const CHECKLIST_ITEMS = [
  {
    id: 'emergency-fund',
    label: 'Liquid reserve of 3–6 months of core household expenses before locking in high-premium policies',
  },
  {
    id: 'health-max',
    label: 'Verified annual health plan out-of-pocket maximum and in-network hospital coverage',
  },
  {
    id: 'income-protection',
    label: 'Evaluated employer vs. individual long-term disability replacement ratio (typically 60% of gross income)',
  },
  {
    id: 'dependent-term',
    label: 'Quantified years of dependent income replacement and mortgage obligations for life coverage',
  },
  {
    id: 'beneficiary-audit',
    label: 'Reviewed primary and contingent beneficiaries across retirement accounts and insurance contracts',
  },
];

export const HomePage: React.FC = () => {
  const { navigate } = useRouter();
  const [checkedIds, setCheckedIds] = useState<string[]>(['emergency-fund', 'health-max']);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <PageShell
      pageKey="home"
      kicker="Foundational Overview"
      title="Adult Insurance & Financial Knowledge: A Structural Field Guide"
      subtitle="Understanding how risk transfer, policy contracts, healthcare cost-sharing, and retirement income protection fit together across every decade of adulthood."
      readTime="12 min read"
      toc={[
        { id: 'risk-architecture', label: 'The Household Risk Architecture' },
        { id: 'core-hubs', label: 'Core Insurance Topic Hubs' },
        { id: 'lifecycle-matrix', label: 'Life-Stage Coverage Matrix' },
        { id: 'readiness-checklist', label: 'Annual Coverage Readiness Audit' },
        { id: 'policy-reading', label: 'How to Read Any Policy Contract' },
        { id: 'home-faqs', label: 'Frequently Asked Questions' },
      ]}
    >
      <EditorialImage
        src="/src/assets/images/editorial_planning_desk_1795792665274.jpg"
        alt="Organized oak study desk with open printed policy ledgers and fountain pen"
        caption="Fig. 1 — Reviewing policy declarations, exclusions, and beneficiary schedules in a unified household ledger."
      />

      {/* In-Article Ad 1 */}
      <AdSlot
        format="468x60"
        slotId="home-in-468x60-1"
        placement="after-hero-image"
        label="In-Article Intro Banner"
      />

      {/* Section 1 */}
      <section id="risk-architecture" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          01. The Household Risk Architecture: Why Insurance Precedes Investing
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-slate-900">
          Most adult financial planning discussions begin with investment returns, brokerage accounts, or tax brackets. Yet in institutional risk management, wealth accumulation sits on top of a protective foundation: transferring low-frequency, high-severity financial shocks away from household cash flow. An unbudgeted hospital stay, a multi-year inability to work due to illness, or the premature loss of a primary earner can liquidate decades of savings in months.
        </p>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Insurance is fundamentally a contractual risk-pooling mechanism. Policyholders pay predictable, relatively small premiums so that an insurer absorbs catastrophic losses that an individual household cannot self-fund. Understanding where to self-insure (through deductibles and emergency reserves) versus where to transfer risk (through health, disability, life, and liability contracts) is the central discipline of adult financial literacy. For deeper context on standard contract vocabulary, explore our{' '}
          <InlineSmartlink text="educational policy term benchmarks" slotTag="home-inline-1" /> or consult the full alphabetical dictionary.
        </p>

        {/* In-Article Ad 2 */}
        <AdSlot
          format="300x250"
          slotId="home-in-300x250-1"
          placement="mid-section-1"
          label="In-Article Rectangle 1"
        />

        <EditorialCallout title="Self-Insurance vs. Risk Transfer Rule of Thumb">
          Small, predictable expenses—such as routine dental cleanings, minor eyewear updates, or low-dollar deductibles—are generally inefficient to insure when administrative overhead exceeds expected claims. Conversely, tail risks exceeding 10% to 20% of annual household net worth (major surgery, long-term disability, premature mortality with dependents) are prime candidates for formal insurance contracts.
        </EditorialCallout>
      </section>

      {/* In-Article Ad 3: Native Grid */}
      <AdSlot
        format="native"
        slotId="home-in-native-1"
        placement="between-sections-1-2"
        nativeCardsCount={4}
      />

      {/* Section 2: Topic Hubs */}
      <section id="core-hubs" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          02. Core Knowledge Hubs Across This Publication
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Each guide on ClearPolicy examines one pillar of adult financial protection without sales pressure or carrier bias. Use the directory below to navigate directly to long-form tutorials, side-by-side policy tables, and practical claim checklists.
        </p>

        {/* In-Article Ad 4 */}
        <AdSlot
          format="728x90"
          slotId="home-in-728x90-1"
          placement="above-hub-grid"
          label="In-Article Mid Leaderboard 1"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              path: '/life-insurance',
              kicker: 'Protection',
              title: 'Life Insurance Guide',
              desc: 'Term, whole, and universal life mechanics, DIME coverage sizing, underwriting tiers, riders, and beneficiary rules.',
            },
            {
              path: '/health-insurance',
              kicker: 'Healthcare',
              title: 'Health Insurance Guide',
              desc: 'Deductibles, copays, coinsurance, out-of-pocket caps, HMO vs. PPO networks, HDHPs, and preventive care.',
            },
            {
              path: '/term-vs-whole-life',
              kicker: 'Policy Structure',
              title: 'Term vs. Whole Life',
              desc: 'Cost-per-thousand curves, cash value accumulation, policy loans, dividend structures, and conversion riders.',
            },
            {
              path: '/retirement-protection',
              kicker: 'Income Security',
              title: 'Retirement & Income Protection',
              desc: 'Fixed and immediate annuities, own-occupation disability coverage, elimination periods, and long-term care.',
            },
            {
              path: '/glossary',
              kicker: 'Reference',
              title: 'Insurance Glossary & Terms',
              desc: 'Searchable alphabetical dictionary covering 45+ essential actuarial, medical billing, and contract terms.',
            },
            {
              path: '/claims-guide',
              kicker: 'Operations',
              title: 'Claims & Policy Management',
              desc: 'Step-by-step claim submission workflows, EOB auditing, annual policy reviews, lapse prevention, and appeals.',
            },
          ].map((hub) => (
            <a
              key={hub.path}
              href={hub.path}
              onClick={(e) => {
                e.preventDefault();
                navigate(hub.path);
              }}
              className="group flex flex-col justify-between border border-slate-200 bg-white p-5 transition-colors hover:border-blue-900"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  {hub.kicker}
                </p>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-slate-900 group-hover:text-blue-900">
                  {hub.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{hub.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-900">
                <span>Read Full Guide</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>

        {/* In-Article Ad 5 */}
        <AdSlot
          format="smartlink"
          slotId="home-in-smartlink-1"
          placement="below-hub-grid"
          smartlinkText="Compare Adult Coverage Educational Guides & Policy Calculators"
          smartlinkSubtext="Direct Adsterra Smartlink block positioned beneath core topic hubs"
        />
      </section>

      {/* Section 3: Life-Stage Matrix */}
      <section id="lifecycle-matrix" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          03. How Coverage Priorities Shift Across Adult Life Stages
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Insurance needs are rarely static. An effective policy portfolio expands when financial dependents, mortgages, or business liabilities enter the picture, and often contracts or shifts toward longevity protection once children become independent and retirement assets mature.
        </p>

        {/* In-Article Ad 6 & 7: Paired 300x250 Rectangles */}
        <div className="grid gap-4 sm:grid-cols-2 place-items-center py-2">
          <AdSlot
            format="300x250"
            slotId="home-in-300x250-2"
            placement="mid-pair-left"
            label="In-Article Rectangle A"
          />
          <AdSlot
            format="300x250"
            slotId="home-in-300x250-3"
            placement="mid-pair-right"
            label="In-Article Rectangle B"
          />
        </div>

        <ComparisonTable
          caption="Table 1.1 — Illustrative Risk Priorities by Household Stage (Educational Framework)"
          headers={[
            'Life Stage',
            'Primary Financial Risk',
            'Core Protection Focus',
            'Secondary Review Item',
          ]}
          rows={[
            [
              'Early Career (22–32)',
              'Loss of future earning capacity due to illness or injury',
              'Comprehensive Health Plan + Short/Long-Term Disability',
              'Small term policy only if co-signed debts or dependents exist',
            ],
            [
              'Family Formation (30–45)',
              'Premature loss of earner while mortgage & childcare costs peak',
              '20- or 30-Year Level Term Life + Own-Occupation Disability',
              'Updated primary/contingent beneficiaries & guardianship wills',
            ],
            [
              'Peak Earning Years (45–58)',
              'Lifestyle inflation, college funding, & chronic health onset',
              'Health Out-of-Pocket Audit + Umbrella Liability Coverage',
              'Long-Term Care planning window (underwriting eligibility)',
            ],
            [
              'Pre-Retirement & Retirement (60+)',
              'Sequence-of-returns risk, longevity, & healthcare inflation',
              'Medicare/Supplement transitions + Fixed Income Annuities',
              'Evaluating whether expiring term policies remain necessary',
            ],
          ]}
        />

        {/* In-Article Ad 8 */}
        <AdSlot
          format="320x50"
          slotId="home-in-320x50-1"
          placement="below-lifecycle-table"
          label="In-Article Mobile Strip"
        />
      </section>

      {/* Section 4: Interactive Checklist */}
      <section id="readiness-checklist" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          04. Interactive Annual Coverage Readiness Audit
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Before researching new policies or adjusting deductibles during open enrollment, adults benefit from running a structured baseline check. Use this educational checklist to track which foundational items you have reviewed this year.
        </p>

        <div className="border border-slate-200 bg-slate-50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <span className="font-serif text-base font-semibold text-slate-900">
              Household Protection Baseline
            </span>
            <span className="font-mono text-xs tabular-nums text-slate-600">
              {checkedIds.length} / {CHECKLIST_ITEMS.length} Reviewed
            </span>
          </div>
          <ul className="mt-3 space-y-2.5">
            {CHECKLIST_ITEMS.map((item) => {
              const isChecked = checkedIds.includes(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-start gap-3 border border-slate-200 bg-white p-3 text-left text-sm transition-colors hover:border-slate-400"
                  >
                    {isChecked ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-blue-900" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <span className={isChecked ? 'text-slate-900 font-medium' : 'text-slate-700'}>
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* In-Article Ad 9 */}
        <AdSlot
          format="468x60"
          slotId="home-in-468x60-2"
          placement="below-checklist"
          label="In-Article Mid Banner 2"
        />
      </section>

      {/* Section 5: How to Read a Contract */}
      <section id="policy-reading" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          05. Anatomy of an Insurance Contract: Four Sections That Govern Claims
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Whether you are reading a term life policy, an employer health plan Summary of Benefits, or an individual disability contract, nearly every North American policy follows a standardized four-part legal structure:
        </p>
        <ol className="list-decimal space-y-2.5 pl-5 text-[15px] leading-relaxed text-slate-700">
          <li>
            <strong>Declarations Page:</strong> The personalized summary sheet listing the named insured, policy number, coverage limits, deductible amounts, effective dates, and premium schedule.
          </li>
          <li>
            <strong>Insuring Agreement:</strong> The core promise stating what events, perils, or conditions trigger a payout or medical reimbursement in exchange for timely premiums.
          </li>
          <li>
            <strong>Exclusions &amp; Limitations:</strong> Specific circumstances the policy will not cover—such as experimental procedures, pre-existing waiting periods, war clauses, or material misrepresentation during the two-year contestability window.
          </li>
          <li>
            <strong>Conditions &amp; Riders:</strong> Procedural obligations (such as notice-of-claim deadlines, proof of loss requirements, and grace periods) plus optional endorsements modifying base coverage.
          </li>
        </ol>

        {/* In-Article Ad 10: Native 3-Card Grid */}
        <AdSlot
          format="native"
          slotId="home-in-native-2"
          placement="between-sections-5-6"
          nativeCardsCount={3}
        />
      </section>

      {/* In-Article Ad 11 */}
      <AdSlot
        format="728x90"
        slotId="home-in-728x90-2"
        placement="above-faqs"
        label="In-Article Mid Leaderboard 2"
      />

      {/* Section 6: FAQs */}
      <section id="home-faqs" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          06. Frequently Asked Questions
        </h2>
        <FaqAccordion
          items={[
            {
              question: 'Is employer-sponsored life and disability coverage enough on its own?',
              answer:
                'Employer group plans are valuable because they often require no medical underwriting for baseline coverage. However, group life policies typically cap at 1x to 2x annual salary and terminate when you leave the employer. Group disability payouts may also be taxable if the employer pays the premiums with pre-tax dollars.',
            },
            {
              question: 'What is the difference between a deductible and an out-of-pocket maximum?',
              answer:
                'A deductible is the initial dollar amount you pay for covered healthcare services before your plan begins sharing costs via coinsurance. The out-of-pocket maximum is the annual ceiling on total in-network deductibles, copays, and coinsurance you can be required to pay in a plan year.',
            },
            {
              question: 'Does ClearPolicy sell insurance policies or provide personalized advice?',
              answer:
                'No. ClearPolicy is strictly an independent educational publication designed to explain insurance mechanics, financial concepts, and policy terminology. Always verify policy terms directly with a state-licensed agent, broker, or fiduciary advisor.',
            },
          ]}
        />

        {/* In-Article Ad 12 */}
        <AdSlot
          format="smartlink"
          slotId="home-in-smartlink-2"
          placement="below-faqs"
          smartlinkText="Continue Reading: Deep-Dive Life, Health & Retirement Policy Guides"
          smartlinkSubtext="Sponsored Smartlink unit · Click to configure destination URL"
        />
      </section>
    </PageShell>
  );
};
