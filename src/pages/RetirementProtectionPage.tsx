import React from 'react';
import { AdSlot } from '../components/AdSlot';
import {
  ComparisonTable,
  EditorialCallout,
  EditorialImage,
  FaqAccordion,
  InlineSmartlink,
} from '../components/EditorialBlocks';
import { PageShell } from '../components/PageShell';

export const RetirementProtectionPage: React.FC = () => {
  return (
    <PageShell
      pageKey="retirement"
      kicker="Retirement & Income Protection"
      title="Protecting Paychecks & Retirement Cash Flow: Disability, Annuities & Long-Term Care"
      subtitle="How adults safeguard earned income during peak working years and convert accumulated savings into resilient, longevity-adjusted retirement cash flow."
      readTime="15 min read"
      toc={[
        { id: 'paycheck-asset', label: 'Your Earning Power as a Financial Asset' },
        { id: 'disability-mechanics', label: 'Disability Insurance Mechanics' },
        { id: 'disability-definitions', label: 'Own-Occupation vs. Any-Occupation' },
        { id: 'annuities-overview', label: 'Annuities: SPIAs, MYGAs & Deferred Structures' },
        { id: 'long-term-care', label: 'Long-Term Care & Longevity Planning' },
        { id: 'retirement-faqs', label: 'Retirement & Income FAQs' },
      ]}
    >
      <EditorialImage
        src="/src/assets/images/retirement_horizon_study_1795792666201.jpg"
        alt="Archival financial reference books and notebook on a sunlit stone table"
        caption="Fig. 3 — Coordinating disability replacement ratios, Social Security timing, and fixed annuity payouts."
      />

      {/* In-Article Ad 1 */}
      <AdSlot
        format="468x60"
        slotId="ret-in-468x60-1"
        placement="after-hero"
        label="Retirement Guide Intro Banner"
      />

      {/* Section 1 */}
      <section id="paycheck-asset" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          01. Treating Future Earning Power as Your Largest Financial Asset
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-slate-900">
          For an adult earning $80,000 a year at age 35, remaining career earnings before age 65 exceed $2.4 million—before raises or compounding. Households routinely insure homes and vehicles worth a fraction of that figure while overlooking the risk that an illness, back disorder, autoimmune flare, or injury interrupts their ability to work for several years.
        </p>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Income protection spans two distinct horizons: <strong>disability insurance</strong> shields active paychecks during working decades, while <strong>annuities and long-term care planning</strong> defend retirement portfolios against longevity risk and late-life custodial care expenses. Explore{' '}
          <InlineSmartlink text="income-protection & annuity literacy benchmarks" slotTag="ret-inline-1" /> for deeper reading.
        </p>

        {/* In-Article Ad 2 */}
        <AdSlot
          format="300x250"
          slotId="ret-in-300x250-1"
          placement="mid-section-1"
          label="Retirement Guide Rectangle 1"
        />
      </section>

      {/* In-Article Ad 3 */}
      <AdSlot
        format="native"
        slotId="ret-in-native-1"
        placement="between-sections-1-2"
        nativeCardsCount={4}
      />

      {/* Section 2 */}
      <section id="disability-mechanics" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          02. Disability Insurance Mechanics: Elimination Periods, Benefit Caps &amp; Taxability
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Disability policies pay a monthly cash benefit when a covered medical condition prevents you from performing your job. Unlike life insurance—which pays a single lump sum—disability claims are governed by four interdependent levers:
        </p>

        <ComparisonTable
          caption="Table 5.1 — Short-Term vs. Long-Term Disability Insurance Parameters"
          headers={['Parameter', 'Short-Term Disability (STD)', 'Long-Term Disability (LTD)']}
          rows={[
            ['Elimination (Waiting) Period', '0 to 14 days after qualifying event', '60, 90, 180, or 365 days'],
            ['Maximum Benefit Duration', '3 to 12 months', '2 years, 5 years, or to age 65/67'],
            ['Income Replacement Ratio', 'Typically 60%–70% of gross base pay', 'Typically 55%–65% of gross income (capped)'],
            ['Taxability of Payouts', 'Taxable if employer pays pre-tax; tax-free if paid with after-tax dollars', 'Tax-free when individual premiums paid with post-tax income'],
            ['Role of Emergency Fund', 'Emergency savings often substitutes for STD', '90-day emergency fund pairs smoothly with a 90-day LTD waiting period'],
          ]}
        />

        {/* In-Article Ad 4 */}
        <AdSlot
          format="728x90"
          slotId="ret-in-728x90-1"
          placement="below-disability-table"
          label="Retirement Guide Mid Leaderboard 1"
        />
      </section>

      {/* Section 3 */}
      <section id="disability-definitions" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          03. The Crucial Clause: Own-Occupation vs. Any-Occupation Definitions
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          The single most important sentence in a disability contract is how it defines &ldquo;total disability.&rdquo; Under a <strong>True Own-Occupation</strong> definition, if a surgeon loses fine motor control in one hand, benefits are payable even if the surgeon pivots to teaching medical school or consulting. Under an <strong>Any-Occupation</strong> definition (common in group plans after the first 24 months), benefits stop if you can reasonably perform <em>any</em> gainful job suited to your education and experience.
        </p>

        <EditorialCallout title="Key Riders in Individual Disability Contracts">
          When reviewing individual long-term disability sample policies, educators highlight three riders: <strong>Residual / Partial Disability</strong> (pays proportional benefits if illness forces a 30%–50% reduction in hours or pay), <strong>Cost-of-Living Adjustment (COLA)</strong> (indexes monthly payouts to inflation during long claims), and <strong>Future Increase Option</strong> (lets early-career earners buy more coverage later without fresh medical underwriting).
        </EditorialCallout>

        {/* In-Article Ad 5 */}
        <AdSlot
          format="smartlink"
          slotId="ret-in-smartlink-1"
          placement="below-disability-callout"
          smartlinkText="Compare Disability Policy Definitions & Income Replacement Guides"
          smartlinkSubtext="Adsterra Smartlink Resource Placement"
        />
      </section>

      {/* Section 4: Annuities */}
      <section id="annuities-overview" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          04. Annuities in Retirement Planning: Transferring Longevity Risk
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          While life insurance protects against dying too soon, an <strong>income annuity</strong> protects against outliving your retirement savings (longevity risk). An annuity is a contract with an insurance carrier where lump-sum or periodic contributions convert into guaranteed future income—effectively creating a private pension alongside Social Security. However, annuity categories vary dramatically in fees, liquidity, and transparency.
        </p>

        {/* In-Article Ad 6 & 7: Paired 300x250 */}
        <div className="grid gap-4 sm:grid-cols-2 place-items-center py-2">
          <AdSlot
            format="300x250"
            slotId="ret-in-300x250-2"
            placement="mid-pair-left"
            label="Retirement Guide Rectangle A"
          />
          <AdSlot
            format="300x250"
            slotId="ret-in-300x250-3"
            placement="mid-pair-right"
            label="Retirement Guide Rectangle B"
          />
        </div>

        <ComparisonTable
          caption="Table 5.2 — Major Annuity Categories Explained"
          headers={['Annuity Type', 'How It Works', 'Fee & Liquidity Profile']}
          rows={[
            ['Single Premium Immediate Annuity (SPIA)', 'Lump sum converts immediately (within 12 months) into fixed monthly payouts for life or period certain', 'No explicit annual fee; irrevocable principal trade-off'],
            ['Deferred Income Annuity (DIA / QLAC)', 'Lump sum locks in guaranteed payouts starting years later (e.g., age 80 or 85)', 'Low complexity; insures against extreme late-life longevity'],
            ['Multi-Year Guaranteed Annuity (MYGA)', 'Fixed interest rate guaranteed for 3–10 years (similar to an insurance CD)', 'No annual fee; surrender penalties for early withdrawals'],
            ['Fixed Indexed Annuity (FIA)', 'Principal protected; returns tied to index caps/spreads with optional income riders', 'Complex crediting formulas; 7–12 year surrender schedules'],
            ['Variable Annuity (VA)', 'Funds invested in market subaccounts; value fluctuates with investments', 'Highest fees (mortality & expense + subaccount + rider fees)'],
          ]}
        />

        {/* In-Article Ad 8 */}
        <AdSlot
          format="320x50"
          slotId="ret-in-320x50-1"
          placement="below-annuity-table"
          label="Retirement Guide Mobile Strip"
        />
      </section>

      {/* Section 5: Long-Term Care */}
      <section id="long-term-care" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          05. Long-Term Care (LTC): Understanding Custodial Care Gaps
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Standard health insurance and Medicare cover short-term acute rehabilitation—not extended custodial assistance with Activities of Daily Living (ADLs) such as bathing, dressing, transferring, or cognitive supervision for dementia. Long-term care strategies typically involve one of three paths: self-funding from dedicated investment reserves, standalone LTC policies (which have experienced steep rate increases historically), or hybrid life-plus-LTC policies that allow unused LTC benefits to pass as a death benefit.
        </p>

        {/* In-Article Ad 9 */}
        <AdSlot
          format="468x60"
          slotId="ret-in-468x60-2"
          placement="below-ltc"
          label="Retirement Guide Mid Banner 2"
        />

        {/* In-Article Ad 10 */}
        <AdSlot
          format="native"
          slotId="ret-in-native-2"
          placement="above-faqs-native"
          nativeCardsCount={3}
        />
      </section>

      {/* In-Article Ad 11 */}
      <AdSlot
        format="728x90"
        slotId="ret-in-728x90-2"
        placement="above-faqs"
        label="Retirement Guide Mid Leaderboard 2"
      />

      {/* Section 6: FAQs */}
      <section id="retirement-faqs" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          06. Retirement &amp; Income Protection FAQs
        </h2>
        <FaqAccordion
          items={[
            {
              question: 'Why does Social Security Disability Insurance (SSDI) not replace private LTD coverage?',
              answer:
                'SSDI uses a strict "any gainful work in the national economy" standard, requires impairments expected to last at least 12 months or result in death, has a multi-month processing backlog, and caps monthly payouts well below professional incomes.',
            },
            {
              question: 'What is "sequence-of-returns risk" in early retirement?',
              answer:
                'Sequence-of-returns risk occurs when a retiree experiences steep equity market declines during the first 3 to 5 years of withdrawals. Selling depressed shares to fund living expenses permanently shrinks portfolio recovery capacity—one reason retirees evaluate cash buffers, bond ladders, or modest SPIA income floors.',
            },
            {
              question: 'What is a surrender charge on a deferred annuity?',
              answer:
                'A surrender charge is a declining percentage fee (for example, 7% in year 1 stepping down to 0% in year 7) charged if you withdraw more than the penalty-free allowance (often 10% annually) before the contract’s surrender schedule concludes.',
            },
          ]}
        />

        {/* In-Article Ad 12 */}
        <AdSlot
          format="smartlink"
          slotId="ret-in-smartlink-2"
          placement="below-faqs"
          smartlinkText="Browse Complete Insurance Terminology & Claims Reference"
          smartlinkSubtext="Sponsored Smartlink unit · Configure destination in Adsterra Setup"
        />
      </section>
    </PageShell>
  );
};
