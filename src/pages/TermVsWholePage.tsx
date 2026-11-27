import React, { useState } from 'react';
import { AdSlot } from '../components/AdSlot';
import {
  ComparisonTable,
  EditorialCallout,
  FaqAccordion,
  InlineSmartlink,
} from '../components/EditorialBlocks';
import { PageShell } from '../components/PageShell';

const HORIZON_DATA = {
  10: {
    termCumulative: '$5,400',
    wholeCumulative: '$68,000',
    wholeCashValue: '$42,500',
    sideFundIfInvested: '$87,400',
    takeaway:
      'At Year 10, whole life cash value frequently trails total premiums paid because early policy years absorb administrative fees and agent commissions.',
  },
  20: {
    termCumulative: '$10,800',
    wholeCumulative: '$136,000',
    wholeCashValue: '$148,000',
    sideFundIfInvested: '$256,800',
    takeaway:
      'Around Year 18–20, a well-funded participating whole life policy may reach cash-value break-even relative to cumulative premiums, though equity-oriented side funds often outpace it over long horizons.',
  },
  30: {
    termCumulative: '$16,200 (Term expires)',
    wholeCumulative: '$204,000',
    wholeCashValue: '$284,000',
    sideFundIfInvested: '$589,000',
    takeaway:
      'At Year 30, level term expires—assuming the household no longer depends on working income—while whole life remains in force permanently with a growing paid-up death benefit.',
  },
} as const;

export const TermVsWholePage: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<10 | 20 | 30>(20);
  const currentHorizon = HORIZON_DATA[selectedYear];

  return (
    <PageShell
      pageKey="term-vs-whole"
      kicker="Policy Structure Comparison"
      title="Term vs. Whole Life Insurance: Cost Curves, Cash Value & Decision Frameworks"
      subtitle="An objective side-by-side analysis of temporary level term coverage versus permanent participating whole life contracts, including conversion privileges and real-world trade-offs."
      readTime="14 min read"
      toc={[
        { id: 'core-distinction', label: 'Pure Risk vs. Bundled Savings' },
        { id: 'side-by-side', label: '20-Point Structural Comparison' },
        { id: 'horizon-explorer', label: '10, 20 & 30-Year Trade-Off Explorer' },
        { id: 'cash-value-mechanics', label: 'Cash Value, Dividends & Policy Loans' },
        { id: 'conversion-bridge', label: 'The Term-to-Permanent Conversion Bridge' },
        { id: 'scenarios', label: 'When Each Structure Makes Sense' },
        { id: 'tvw-faqs', label: 'Term vs. Whole Life FAQs' },
      ]}
    >
      {/* In-Article Ad 1 */}
      <AdSlot
        format="468x60"
        slotId="tvw-in-468x60-1"
        placement="after-header"
        label="Term vs Whole Intro Banner"
      />

      {/* Section 1 */}
      <section id="core-distinction" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          01. Pure Mortality Transfer vs. Bundled Permanent Reserve
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-slate-900">
          Few topics in personal finance generate more confusion—or polarized sales pitches—than the choice between term life and whole life insurance. Stripped of marketing jargon, the difference is mechanical. <strong>Term life</strong> rents pure death protection for a defined window (commonly 10 to 30 years) when your family&apos;s financial vulnerability is highest. If you outlive the term, the contract ends without a payout—much like auto or homeowners insurance.
        </p>
        <p className="text-[15px] leading-relaxed text-slate-700">
          <strong>Whole life</strong> combines lifelong death protection with an internal actuarial savings reserve called <em>cash value</em>. Because the insurer knows a death claim is mathematically certain if premiums continue, initial premiums are substantially higher—typically 6 to 15 times higher than an equivalent 20-year term policy—to pre-fund later-life mortality costs. For foundational terms, review our{' '}
          <InlineSmartlink text="policy reserve & dividend overview" slotTag="tvw-inline-1" />.
        </p>

        {/* In-Article Ad 2 */}
        <AdSlot
          format="300x250"
          slotId="tvw-in-300x250-1"
          placement="mid-section-1"
          label="Term vs Whole Rectangle 1"
        />
      </section>

      {/* In-Article Ad 3 */}
      <AdSlot
        format="native"
        slotId="tvw-in-native-1"
        placement="between-sections-1-2"
        nativeCardsCount={4}
      />

      {/* Section 2 */}
      <section id="side-by-side" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          02. Side-by-Side Structural Comparison Table
        </h2>
        <ComparisonTable
          caption="Table 4.1 — Term Life vs. Participating Whole Life Mechanics"
          headers={['Attribute', 'Level Term Life', 'Participating Whole Life']}
          rows={[
            ['Coverage Expiration', 'Ends after 10–30 years (or renews at steeply higher annual rates)', 'Never expires as long as premiums are paid'],
            ['Typical Cost ($500k, Healthy 35-Yr-Old)', '~$30–$45/month (20-year level term)', '~$450–$600/month (lifelong guaranteed schedule)'],
            ['Cash Value Accumulation', 'Zero ($0)', 'Guaranteed schedule + non-guaranteed mutual dividends'],
            ['Surrender Penalty / Early Exit', 'Cancel anytime with zero penalty', 'Early surrender often returns less than cumulative premiums paid'],
            ['Tax Treatment of Death Benefit', 'Generally income-tax-free to beneficiaries', 'Generally income-tax-free to beneficiaries'],
            ['Inflation Exposure', 'Fixed nominal death benefit; household assets expected to grow alongside', 'Fixed base benefit unless dividends purchase Paid-Up Additions (PUAs)'],
            ['Complexity & Fee Transparency', 'Simple contract; low administrative drag', 'Complex internal actuarial crediting & commission structures'],
          ]}
        />

        {/* In-Article Ad 4 */}
        <AdSlot
          format="728x90"
          slotId="tvw-in-728x90-1"
          placement="below-comparison-table"
          label="Term vs Whole Mid Leaderboard 1"
        />
      </section>

      {/* Section 3: Interactive Horizon Explorer */}
      <section id="horizon-explorer" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          03. Illustrative 10-, 20-, and 30-Year Trade-Off Explorer
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Compare a hypothetical healthy 35-year-old evaluating $500,000 of 30-year level term ($45/month) versus $500,000 of whole life ($567/month), assuming the $522/month difference is invested in a diversified portfolio averaging 6% net annual compounding. Select a milestone year below:
        </p>

        <div className="border border-slate-200 bg-slate-50 p-5">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
            <span className="mr-2 font-mono text-xs font-medium text-slate-600">
              SELECT HORIZON:
            </span>
            {([10, 20, 30] as const).map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`px-3.5 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedYear === yr
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-500'
                }`}
              >
                Year {yr}
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-slate-200 bg-white p-3.5">
              <p className="font-mono text-[10px] uppercase text-slate-500">
                Term Premiums Paid
              </p>
              <p className="mt-1 font-serif text-lg font-semibold tabular-nums text-slate-900">
                {currentHorizon.termCumulative}
              </p>
            </div>
            <div className="border border-slate-200 bg-white p-3.5">
              <p className="font-mono text-[10px] uppercase text-slate-500">
                Whole Premiums Paid
              </p>
              <p className="mt-1 font-serif text-lg font-semibold tabular-nums text-slate-900">
                {currentHorizon.wholeCumulative}
              </p>
            </div>
            <div className="border border-slate-200 bg-white p-3.5">
              <p className="font-mono text-[10px] uppercase text-slate-500">
                Whole Life Cash Value
              </p>
              <p className="mt-1 font-serif text-lg font-semibold tabular-nums text-blue-900">
                {currentHorizon.wholeCashValue}
              </p>
            </div>
            <div className="border border-slate-200 bg-white p-3.5">
              <p className="font-mono text-[10px] uppercase text-slate-500">
                Invested Difference (6%)
              </p>
              <p className="mt-1 font-serif text-lg font-semibold tabular-nums text-blue-900">
                {currentHorizon.sideFundIfInvested}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            <strong>Educational Observation:</strong> {currentHorizon.takeaway}
          </p>
        </div>

        {/* In-Article Ad 5 */}
        <AdSlot
          format="smartlink"
          slotId="tvw-in-smartlink-1"
          placement="below-horizon-explorer"
          smartlinkText="Explore Independent Policy Illustration Auditing Guides"
          smartlinkSubtext="Adsterra Smartlink Resource Placement"
        />
      </section>

      {/* Section 4: Cash Value Mechanics */}
      <section id="cash-value-mechanics" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          04. How Cash Value, Mutual Dividends, and Policy Loans Actually Work
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          A frequent misconception about whole life insurance is that cash value is a separate bonus paid <em>on top</em> of the death benefit. In standard contracts, when the insured passes away, the beneficiary receives the stated death benefit—and the insurer retains the accumulated cash reserve (unless dividends were used to buy Paid-Up Additions, which raise both cash value and total death benefit).
        </p>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Policyholders can borrow against their cash value through a <strong>policy loan</strong> without credit checks. However, the insurer charges annual loan interest (often 5%–8%); unpaid loans plus accrued interest reduce the final death benefit dollar-for-dollar, and allowing a heavily loaned policy to lapse can trigger an unexpected taxable event on gains above basis.
        </p>

        {/* In-Article Ad 6 & 7: Paired 300x250 */}
        <div className="grid gap-4 sm:grid-cols-2 place-items-center py-2">
          <AdSlot
            format="300x250"
            slotId="tvw-in-300x250-2"
            placement="mid-pair-left"
            label="Term vs Whole Rectangle A"
          />
          <AdSlot
            format="300x250"
            slotId="tvw-in-300x250-3"
            placement="mid-pair-right"
            label="Term vs Whole Rectangle B"
          />
        </div>
      </section>

      {/* Section 5: Conversion */}
      <section id="conversion-bridge" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          05. The Term-to-Permanent Conversion Bridge
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          You do not necessarily have to commit to permanent premiums on day one to protect lifelong insurability. Most quality level-term contracts include a <strong>conversion privilege</strong> allowing you to exchange part or all of your term death benefit into a permanent policy offered by the same insurer—locked in at your original health rating, even if you later develop a serious medical condition.
        </p>

        {/* In-Article Ad 8 */}
        <AdSlot
          format="320x50"
          slotId="tvw-in-320x50-1"
          placement="below-conversion"
          label="Term vs Whole Mobile Strip"
        />
      </section>

      {/* Section 6: Scenarios */}
      <section id="scenarios" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          06. Lifecycle Scenarios: Matching the Contract to the Liability
        </h2>
        <EditorialCallout title="When Term Life Usually Fits Best">
          Young families, dual-income mortgage holders, and households prioritizing tax-advantaged retirement accounts (401(k), Roth IRA, HSA) generally benefit from maximizing pure protection per premium dollar via 20- or 30-year level term, allowing investments to grow independently.
        </EditorialCallout>
        <EditorialCallout title="When Permanent Life Is Commonly Evaluated">
          High-net-worth estates facing estate tax liquidity constraints, parents establishing lifelong special-needs trusts for a dependent child, or business owners structuring formal buy-sell agreements may utilize permanent coverage where a guaranteed payout at any age—even age 95—is required.
        </EditorialCallout>

        {/* In-Article Ad 9 */}
        <AdSlot
          format="468x60"
          slotId="tvw-in-468x60-2"
          placement="below-scenarios"
          label="Term vs Whole Mid Banner 2"
        />

        {/* In-Article Ad 10 */}
        <AdSlot
          format="native"
          slotId="tvw-in-native-2"
          placement="above-faqs-native"
          nativeCardsCount={3}
        />
      </section>

      {/* In-Article Ad 11 */}
      <AdSlot
        format="728x90"
        slotId="tvw-in-728x90-2"
        placement="above-faqs"
        label="Term vs Whole Mid Leaderboard 2"
      />

      {/* Section 7: FAQs */}
      <section id="tvw-faqs" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          07. Term vs. Whole Life Frequently Asked Questions
        </h2>
        <FaqAccordion
          items={[
            {
              question: 'What is "laddering" term life insurance policies?',
              answer:
                'Laddering means purchasing two or three smaller term policies with staggered expiration dates—for example, a $500,000 10-year term plus a $500,000 20-year term—instead of one $1,000,000 20-year policy. As debts shrink and savings grow, total premiums drop automatically when the shorter rung expires.',
            },
            {
              question: 'Are whole life dividends guaranteed?',
              answer:
                'No. Mutual insurer dividends reflect annual mortality, expense, and investment surplus and are never legally guaranteed, although several century-old mutual carriers have long historical streaks of paying annual dividends.',
            },
            {
              question: 'What happens at the end of a 20-year term policy if I still need coverage?',
              answer:
                'Most level term policies convert to Annually Renewable Term (ART) after the level period ends, meaning coverage remains active without a medical exam, but premiums jump substantially each year. Planning ahead before the conversion deadline expires prevents sudden cost shocks.',
            },
          ]}
        />

        {/* In-Article Ad 12 */}
        <AdSlot
          format="smartlink"
          slotId="tvw-in-smartlink-2"
          placement="below-faqs"
          smartlinkText="Continue to Retirement & Disability Income Protection Guide"
          smartlinkSubtext="Sponsored Smartlink CTA · Configure URL in Adsterra Setup"
        />
      </section>
    </PageShell>
  );
};
