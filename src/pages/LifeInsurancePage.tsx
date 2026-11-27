import React, { useMemo, useState } from 'react';
import { AdSlot } from '../components/AdSlot';
import {
  ComparisonTable,
  EditorialCallout,
  EditorialImage,
  FaqAccordion,
  InlineSmartlink,
} from '../components/EditorialBlocks';
import { PageShell } from '../components/PageShell';

export const LifeInsurancePage: React.FC = () => {
  // Interactive Educational DIME Method Worksheet
  const [annualIncome, setAnnualIncome] = useState(85000);
  const [yearsToReplace, setYearsToReplace] = useState(12);
  const [mortgageBalance, setMortgageBalance] = useState(260000);
  const [otherDebts, setOtherDebts] = useState(25000);
  const [educationGoal, setEducationGoal] = useState(80000);
  const [existingAssets, setExistingAssets] = useState(50000);

  const dimeEstimate = useMemo(() => {
    const incomeBlock = annualIncome * yearsToReplace;
    const grossNeed = incomeBlock + mortgageBalance + otherDebts + educationGoal;
    return Math.max(0, grossNeed - existingAssets);
  }, [annualIncome, yearsToReplace, mortgageBalance, otherDebts, educationGoal, existingAssets]);

  return (
    <PageShell
      pageKey="life"
      kicker="Life Insurance Guide"
      title="Life Insurance Explained: Policy Types, Coverage Math & Beneficiary Rules"
      subtitle="A detailed educational manual on term, whole, and universal life structures, how underwriting risk classes are evaluated, and how households estimate income replacement."
      readTime="15 min read"
      toc={[
        { id: 'purpose', label: 'Economic Purpose of Life Coverage' },
        { id: 'policy-types', label: 'Term, Whole & Universal Life' },
        { id: 'dime-worksheet', label: 'DIME Coverage Sizing Worksheet' },
        { id: 'underwriting', label: 'Underwriting Tiers & Risk Classes' },
        { id: 'riders', label: 'Common Policy Riders' },
        { id: 'beneficiaries', label: 'Beneficiary Designations & Payouts' },
        { id: 'life-faqs', label: 'Life Insurance FAQs' },
      ]}
    >
      <EditorialImage
        src="/src/assets/images/family_protection_architecture_1795792666380.jpg"
        alt="Modern residential family home surrounded by landscaped gardens at golden hour"
        caption="Fig. 2 — Life insurance commonly protects long-duration household liabilities such as residential mortgages and dependent education."
      />

      {/* In-Article Ad 1 */}
      <AdSlot
        format="468x60"
        slotId="life-in-468x60-1"
        placement="after-hero"
        label="Life Guide Intro Banner"
      />

      {/* Section 1 */}
      <section id="purpose" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          01. The Economic Purpose of Life Insurance
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-slate-900">
          Life insurance does not insure a person&apos;s emotional value; it insures their future economic productivity and unpaid caregiving labor. When an adult passes away unexpectedly, surviving spouses, children, or aging parents face an immediate disruption in household cash flow alongside ongoing fixed obligations—rent or mortgage payments, childcare, property taxes, and debt service.
        </p>
        <p className="text-[15px] leading-relaxed text-slate-700">
          In most jurisdictions, individual life insurance death benefits paid to a named beneficiary are received free of federal income tax, providing immediate liquidity outside the delays of probate court. Readers comparing educational benchmarks can review{' '}
          <InlineSmartlink text="standard term duration frameworks" slotTag="life-inline-1" /> before evaluating specific policy riders.
        </p>

        {/* In-Article Ad 2 */}
        <AdSlot
          format="300x250"
          slotId="life-in-300x250-1"
          placement="mid-section-1"
          label="Life Guide Rectangle 1"
        />
      </section>

      {/* In-Article Ad 3 */}
      <AdSlot
        format="native"
        slotId="life-in-native-1"
        placement="between-sections-1-2"
        nativeCardsCount={4}
      />

      {/* Section 2 */}
      <section id="policy-types" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          02. Core Policy Architectures: Term, Whole, and Universal Life
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          While insurers market dozens of branded policy names, virtually all individual life contracts fall into one of two structural categories: temporary pure protection (term life) or permanent coverage pairing a death benefit with a tax-deferred cash value reserve (whole and universal life).
        </p>

        <ComparisonTable
          caption="Table 2.1 — Structural Comparison of Major Life Insurance Categories"
          headers={['Feature', 'Level Term Life', 'Whole Life', 'Universal Life (GUL / IUL)']}
          rows={[
            ['Duration', 'Fixed period (10, 15, 20, 25, or 30 years)', 'Lifelong (to age 100–121) if premiums paid', 'Lifelong or target age (flexible schedule)'],
            ['Cash Value Component', 'None (pure mortality coverage)', 'Guaranteed growth + non-guaranteed dividends', 'Credited interest or index-linked subaccount'],
            ['Premium Flexibility', 'Fixed level premium during initial term', 'Fixed level contractual premium', 'Adjustable within corridor limits'],
            ['Primary Educational Use', 'Income replacement during peak dependent years', 'Estate liquidity, special-needs trusts, forced savings', 'Permanent death benefit (GUL) or supplemental cash value (IUL)'],
          ]}
        />

        {/* In-Article Ad 4 */}
        <AdSlot
          format="728x90"
          slotId="life-in-728x90-1"
          placement="below-policy-table"
          label="Life Guide Mid Leaderboard 1"
        />

        <div className="space-y-3 text-[15px] leading-relaxed text-slate-700">
          <h3 className="font-serif text-xl font-semibold text-slate-900">
            Guaranteed Universal Life (GUL) vs. Indexed Universal Life (IUL)
          </h3>
          <p>
            Within the universal life family, <strong>Guaranteed Universal Life (GUL)</strong> behaves much like a permanent term policy: it strips away aggressive cash accumulation in favor of locking in a guaranteed death benefit to age 95, 105, or 121 at lower premiums than traditional whole life. By contrast, <strong>Indexed Universal Life (IUL)</strong> links cash-value interest credits to a market index (such as the S&amp;P 500) subject to contractual floors (often 0%) and participation caps, alongside rising internal cost-of-insurance charges in later decades.
          </p>
        </div>

        {/* In-Article Ad 5 */}
        <AdSlot
          format="smartlink"
          slotId="life-in-smartlink-1"
          placement="after-universal-life"
          smartlinkText="Compare Level Term vs. Permanent Policy Educational Structures"
          smartlinkSubtext="Adsterra Smartlink Resource Placement"
        />
      </section>

      {/* Section 3: Interactive DIME Worksheet */}
      <section id="dime-worksheet" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          03. Estimating Coverage Need: The DIME Methodology
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Rather than relying on an arbitrary rule like &ldquo;10 times income,&rdquo; financial educators often teach the <strong>DIME</strong> acronym: <strong>D</strong>ebt &amp; final expenses, <strong>I</strong>ncome replacement, <strong>M</strong>ortgage payoff, and <strong>E</strong>ducation funding, minus existing liquid assets earmarked for survivors. Adjust the educational inputs below to see how each variable shapes a hypothetical coverage calculation.
        </p>

        <div className="border border-slate-200 bg-slate-50 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Annual Household Income to Replace ($)
              </label>
              <input
                type="number"
                min={0}
                step={5000}
                value={annualIncome}
                onChange={(e) => setAnnualIncome(Number(e.target.value) || 0)}
                className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums focus:border-blue-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Years of Income Replacement
              </label>
              <input
                type="number"
                min={1}
                max={35}
                value={yearsToReplace}
                onChange={(e) => setYearsToReplace(Number(e.target.value) || 0)}
                className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums focus:border-blue-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Remaining Mortgage Balance ($)
              </label>
              <input
                type="number"
                min={0}
                step={10000}
                value={mortgageBalance}
                onChange={(e) => setMortgageBalance(Number(e.target.value) || 0)}
                className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums focus:border-blue-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Non-Mortgage Debts &amp; Final Expenses ($)
              </label>
              <input
                type="number"
                min={0}
                step={5000}
                value={otherDebts}
                onChange={(e) => setOtherDebts(Number(e.target.value) || 0)}
                className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums focus:border-blue-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Dependent Education Reserve ($)
              </label>
              <input
                type="number"
                min={0}
                step={5000}
                value={educationGoal}
                onChange={(e) => setEducationGoal(Number(e.target.value) || 0)}
                className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums focus:border-blue-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Existing Liquid Savings &amp; Group Coverage ($)
              </label>
              <input
                type="number"
                min={0}
                step={5000}
                value={existingAssets}
                onChange={(e) => setExistingAssets(Number(e.target.value) || 0)}
                className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums focus:border-blue-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Illustrative DIME Coverage Gap
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                Educational arithmetic only — not a formal underwriting recommendation.
              </p>
            </div>
            <p className="font-serif text-3xl font-semibold tabular-nums text-blue-900">
              ${dimeEstimate.toLocaleString()}
            </p>
          </div>
        </div>

        {/* In-Article Ad 6 & 7: Paired 300x250 Rectangles */}
        <div className="grid gap-4 sm:grid-cols-2 place-items-center py-2">
          <AdSlot
            format="300x250"
            slotId="life-in-300x250-2"
            placement="below-dime-left"
            label="Life Guide Rectangle A"
          />
          <AdSlot
            format="300x250"
            slotId="life-in-300x250-3"
            placement="below-dime-right"
            label="Life Guide Rectangle B"
          />
        </div>
      </section>

      {/* Section 4: Underwriting */}
      <section id="underwriting" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          04. Underwriting Tiers, Health Classes &amp; Accelerated Approval
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Insurers price mortality risk by assigning applicants to standardized underwriting classifications. Factors evaluated include blood pressure, lipid panels, hemoglobin A1C, body mass index, tobacco or nicotine usage, prescription history, driving violations, and family history of early cardiovascular disease.
        </p>

        <ComparisonTable
          caption="Table 2.2 — Standard Underwriting Risk Classifications"
          headers={['Risk Class', 'Typical Health Profile', 'Relative Cost Impact']}
          rows={[
            ['Preferred Plus / Super Preferred', 'Optimal blood pressure, cholesterol, BMI, no tobacco (3–5+ yrs)', 'Lowest baseline rate per $1,000'],
            ['Preferred Non-Tobacco', 'Minor controlled metric (e.g., slight cholesterol elevation)', 'Roughly +15% to +25% above Preferred Plus'],
            ['Standard Plus / Standard', 'Average health metrics, treated hypertension, mild history', 'Baseline standard mortality table pricing'],
            ['Table-Rated (Substandard)', 'Chronic medical conditions (diabetes, cardiac history)', '+25% per table increment (Tables A–J / 1–10)'],
            ['Tobacco / Smoker Classes', 'Cigarettes, vaping, or nicotine within past 12 months', 'Typically 2x to 3x equivalent non-smoker rate'],
          ]}
        />

        {/* In-Article Ad 8 */}
        <AdSlot
          format="320x50"
          slotId="life-in-320x50-1"
          placement="below-underwriting-table"
          label="Life Guide Mobile Strip"
        />
      </section>

      {/* Section 5: Riders */}
      <section id="riders" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          05. Common Policy Riders Worth Understanding
        </h2>
        <ul className="list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-slate-700">
          <li>
            <strong>Accelerated Death Benefit (ADB) Rider:</strong> Allows a policyholder diagnosed with a qualifying terminal illness (often 12–24 months life expectancy) to access a portion of the death benefit while living.
          </li>
          <li>
            <strong>Term Conversion Rider:</strong> Grants the right to convert a term policy into a permanent policy before a specified age or deadline without taking a new medical exam—critical if health declines mid-term.
          </li>
          <li>
            <strong>Waiver of Premium Rider:</strong> Suspends premium payments if the insured becomes totally disabled for a qualifying waiting period (commonly six months) while keeping coverage active.
          </li>
          <li>
            <strong>Child Term Rider:</strong> Adds modest level coverage for eligible dependent children under a single flat fee, often convertible later into an adult policy.
          </li>
        </ul>

        {/* In-Article Ad 9 */}
        <AdSlot
          format="468x60"
          slotId="life-in-468x60-2"
          placement="below-riders"
          label="Life Guide Mid Banner 2"
        />
      </section>

      {/* Section 6: Beneficiaries */}
      <section id="beneficiaries" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          06. Beneficiary Designations: Primary, Contingent, Per Stirpes &amp; Trusts
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Beneficiary designations on a life insurance contract legally override instructions written in a last will and testament. Naming both <strong>primary</strong> and <strong>contingent (secondary)</strong> beneficiaries prevents proceeds from defaulting to an estate, where funds could become subject to probate fees and creditor claims.
        </p>

        <EditorialCallout title="Avoid Naming Minor Children Directly as Beneficiaries">
          Insurance carriers generally cannot disburse lump-sum death benefits directly to minors under age 18 or 21. If no trust or Uniform Transfers to Minors Act (UTMA) custodian is named, a court must appoint a conservator to manage the funds until adulthood, introducing legal delays and administrative costs.
        </EditorialCallout>

        {/* In-Article Ad 10 */}
        <AdSlot
          format="native"
          slotId="life-in-native-2"
          placement="between-sections-6-7"
          nativeCardsCount={3}
        />
      </section>

      {/* In-Article Ad 11 */}
      <AdSlot
        format="728x90"
        slotId="life-in-728x90-2"
        placement="above-faqs"
        label="Life Guide Mid Leaderboard 2"
      />

      {/* Section 7: FAQs */}
      <section id="life-faqs" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          07. Life Insurance Frequently Asked Questions
        </h2>
        <FaqAccordion
          items={[
            {
              question: 'What is the two-year contestability period?',
              answer:
                'During the first 24 months a policy is in force, the insurer retains the right to investigate and verify all statements made on the original application if a death claim is filed. Material misstatements—such as undisclosed smoking or diagnosed medical conditions—can lead to rescission or adjusted benefits.',
            },
            {
              question: 'What does "per stirpes" mean on a beneficiary form?',
              answer:
                'Per stirpes ("by branch") specifies that if a named beneficiary predeceases the insured, that beneficiary’s share passes equally to their lineal descendants (children) rather than being redistributed solely among surviving siblings.',
            },
            {
              question: 'Should stay-at-home parents be considered when calculating life coverage?',
              answer:
                'Yes. Even without W-2 earnings, a stay-at-home caregiver provides substantial economic value through childcare, transportation, and household management that a surviving working spouse would have to replace via paid services.',
            },
          ]}
        />

        {/* In-Article Ad 12 */}
        <AdSlot
          format="smartlink"
          slotId="life-in-smartlink-2"
          placement="below-faqs"
          smartlinkText="Review Term vs. Whole Life Structural Breakdowns"
          smartlinkSubtext="Sponsored Smartlink unit · Configure URL in Adsterra Setup"
        />
      </section>
    </PageShell>
  );
};
