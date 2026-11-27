import React, { useMemo, useState } from 'react';
import { AdSlot } from '../components/AdSlot';
import {
  ComparisonTable,
  EditorialCallout,
  FaqAccordion,
  InlineSmartlink,
} from '../components/EditorialBlocks';
import { PageShell } from '../components/PageShell';

export const HealthInsurancePage: React.FC = () => {
  // Interactive Health Plan Cost-Sharing Educational Simulator
  const [annualBills, setAnnualBills] = useState(14000);
  const [deductible, setDeductible] = useState(2500);
  const [coinsurancePct, setCoinsurancePct] = useState(20);
  const [oopMax, setOopMax] = useState(6500);

  const costBreakdown = useMemo(() => {
    const paidTowardDeductible = Math.min(annualBills, deductible);
    const remainingAfterDeductible = Math.max(0, annualBills - deductible);
    const rawCoinsurance = remainingAfterDeductible * (coinsurancePct / 100);
    const totalOutOfPocket = Math.min(oopMax, paidTowardDeductible + rawCoinsurance);
    const planPays = Math.max(0, annualBills - totalOutOfPocket);
    return {
      paidTowardDeductible,
      coinsurancePaid: Math.max(0, totalOutOfPocket - paidTowardDeductible),
      totalOutOfPocket,
      planPays,
    };
  }, [annualBills, deductible, coinsurancePct, oopMax]);

  return (
    <PageShell
      pageKey="health"
      kicker="Health Insurance Guide"
      title="Health Insurance Mechanics: Deductibles, Networks, Cost-Sharing & HSA Rules"
      subtitle="A comprehensive breakdown of how modern medical plans divide healthcare costs, compare HMO/PPO/EPO/HDHP structures, and protect households against catastrophic billing."
      readTime="14 min read"
      toc={[
        { id: 'cost-sharing', label: 'The Four Pillars of Cost-Sharing' },
        { id: 'cost-simulator', label: 'Interactive Cost-Sharing Simulator' },
        { id: 'network-types', label: 'HMO vs. PPO vs. EPO vs. HDHP' },
        { id: 'preventive-care', label: 'Preventive vs. Diagnostic Billing' },
        { id: 'eob-reading', label: 'Reading an Explanation of Benefits' },
        { id: 'enrollment', label: 'Open Enrollment & Qualifying Events' },
        { id: 'health-faqs', label: 'Health Insurance FAQs' },
      ]}
    >
      {/* In-Article Ad 1 */}
      <AdSlot
        format="468x60"
        slotId="health-in-468x60-1"
        placement="after-header"
        label="Health Guide Intro Banner"
      />

      {/* Section 1 */}
      <section id="cost-sharing" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          01. The Four Pillars of Medical Cost-Sharing
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-slate-900">
          Evaluating a health insurance policy strictly by its monthly premium often leads to unpleasant surprises when medical care is actually needed. Every health plan represents a trade-off between fixed upfront premiums and variable out-of-pocket cost-sharing when claims occur. Four mechanical terms govern almost every dollar you spend:
        </p>

        <ul className="list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-slate-700">
          <li>
            <strong>Annual Deductible:</strong> The cumulative amount you pay out of pocket for covered non-preventive services before the plan&apos;s percentage cost-sharing begins.
          </li>
          <li>
            <strong>Copayment (Copay):</strong> A fixed flat dollar fee (e.g., $25 for a primary care visit or $15 for a generic prescription) paid at the point of service. Depending on the plan, copays may apply either before or after the deductible.
          </li>
          <li>
            <strong>Coinsurance:</strong> The percentage split between you and the insurer after your deductible is satisfied (for example, an 80/20 split means the insurer pays 80% of the allowed network rate and you pay 20%).
          </li>
          <li>
            <strong>Out-of-Pocket Maximum (MOOP):</strong> The strict annual ceiling on your covered in-network spending. Once your deductible, copays, and coinsurance reach this cap, the insurer pays 100% of covered in-network medical expenses for the remainder of the plan year.
          </li>
        </ul>

        {/* In-Article Ad 2 */}
        <AdSlot
          format="300x250"
          slotId="health-in-300x250-1"
          placement="mid-section-1"
          label="Health Guide Rectangle 1"
        />

        <p className="text-[15px] leading-relaxed text-slate-700">
          Note that monthly premiums, out-of-network balance bills, and non-covered elective treatments do not count toward your in-network out-of-pocket maximum. Readers reviewing plan documents can also explore{' '}
          <InlineSmartlink text="supplemental health & HSA literacy guides" slotTag="health-inline-1" /> for additional terminology context.
        </p>
      </section>

      {/* In-Article Ad 3 */}
      <AdSlot
        format="native"
        slotId="health-in-native-1"
        placement="between-sections-1-2"
        nativeCardsCount={4}
      />

      {/* Section 2: Interactive Simulator */}
      <section id="cost-simulator" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          02. Interactive Medical Claim Cost-Sharing Simulator
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          See how a deductible, coinsurance rate, and out-of-pocket maximum interact during a hypothetical year of in-network medical bills (after negotiated network discounts).
        </p>

        <div className="border border-slate-200 bg-slate-50 p-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Allowed In-Network Bills ($)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={annualBills}
                onChange={(e) => setAnnualBills(Number(e.target.value) || 0)}
                className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums focus:border-blue-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Plan Deductible ($)
              </label>
              <input
                type="number"
                min={0}
                step={250}
                value={deductible}
                onChange={(e) => setDeductible(Number(e.target.value) || 0)}
                className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums focus:border-blue-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Your Coinsurance (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                step={5}
                value={coinsurancePct}
                onChange={(e) => setCoinsurancePct(Math.min(100, Number(e.target.value) || 0))}
                className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums focus:border-blue-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Out-of-Pocket Max ($)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={oopMax}
                onChange={(e) => setOopMax(Number(e.target.value) || 0)}
                className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums focus:border-blue-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 grid gap-3 border-t border-slate-200 pt-4 sm:grid-cols-3">
            <div className="border border-slate-200 bg-white p-3">
              <p className="font-mono text-[10px] uppercase text-slate-500">
                Deductible + Coinsurance
              </p>
              <p className="mt-1 font-serif text-xl font-semibold tabular-nums text-slate-900">
                ${costBreakdown.paidTowardDeductible.toLocaleString()} + $
                {Math.round(costBreakdown.coinsurancePaid).toLocaleString()}
              </p>
            </div>
            <div className="border border-slate-200 bg-white p-3">
              <p className="font-mono text-[10px] uppercase text-slate-500">
                Your Total Out-of-Pocket
              </p>
              <p className="mt-1 font-serif text-xl font-semibold tabular-nums text-blue-900">
                ${Math.round(costBreakdown.totalOutOfPocket).toLocaleString()}
              </p>
            </div>
            <div className="border border-slate-200 bg-white p-3">
              <p className="font-mono text-[10px] uppercase text-slate-500">
                Insurer Plan Pays
              </p>
              <p className="mt-1 font-serif text-xl font-semibold tabular-nums text-slate-900">
                ${Math.round(costBreakdown.planPays).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* In-Article Ad 4 */}
        <AdSlot
          format="728x90"
          slotId="health-in-728x90-1"
          placement="below-cost-simulator"
          label="Health Guide Mid Leaderboard 1"
        />
      </section>

      {/* Section 3: Network Types */}
      <section id="network-types" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          03. Plan Networks Compared: HMO, PPO, EPO, POS &amp; HDHP + HSA
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Provider networks dictate which physicians, imaging centers, and hospitals accept your plan&apos;s negotiated rate—and whether seeing an out-of-network specialist triggers partial reimbursement or zero coverage outside true emergencies.
        </p>

        {/* In-Article Ad 5 */}
        <AdSlot
          format="smartlink"
          slotId="health-in-smartlink-1"
          placement="above-network-table"
          smartlinkText="Compare Network Access & HSA Eligibility Rules"
          smartlinkSubtext="Sponsored educational Smartlink unit"
        />

        <ComparisonTable
          caption="Table 3.1 — Structural Differences Across U.S. Health Plan Networks"
          headers={['Plan Type', 'PCP Referral Needed?', 'Out-of-Network Non-Emergency', 'Typical Cost Profile']}
          rows={[
            ['HMO (Health Maintenance Org.)', 'Usually required for specialists', 'Not covered', 'Lower premiums, predictable copays, tighter local network'],
            ['PPO (Preferred Provider Org.)', 'Not required', 'Covered at higher deductible/coinsurance', 'Higher premiums, broad national access & flexibility'],
            ['EPO (Exclusive Provider Org.)', 'Usually not required', 'Not covered', 'Moderate premiums, no referral hassle, strict network'],
            ['POS (Point of Service)', 'Required for specialist referrals', 'Partially covered with referral', 'Hybrid between HMO coordination & PPO flexibility'],
            ['HDHP + HSA Eligible', 'Depends on HMO/PPO wrapper', 'Depends on underlying network', 'Lower premiums, higher deductible, triple-tax-advantaged HSA'],
          ]}
        />

        {/* In-Article Ad 6 & 7: Paired 300x250 */}
        <div className="grid gap-4 sm:grid-cols-2 place-items-center py-2">
          <AdSlot
            format="300x250"
            slotId="health-in-300x250-2"
            placement="below-network-left"
            label="Health Guide Rectangle A"
          />
          <AdSlot
            format="300x250"
            slotId="health-in-300x250-3"
            placement="below-network-right"
            label="Health Guide Rectangle B"
          />
        </div>
      </section>

      {/* Section 4: Preventive Care */}
      <section id="preventive-care" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          04. Preventive Care vs. Diagnostic Billing Distinctions
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Under ACA-compliant individual and employer plans, in-network preventive screenings—such as annual wellness exams, routine immunizations, mammograms, and age-appropriate colonoscopies—are covered at $0 cost-sharing even before meeting your deductible. However, a common billing friction occurs when an appointment shifts from <strong>preventive</strong> (screening an asymptomatic patient) to <strong>diagnostic</strong> (investigating an active symptom, removing a polyp, or ordering follow-up labs for an existing diagnosis).
        </p>

        <EditorialCallout title="Why Preventive Visits Sometimes Generate Bills">
          If you schedule an annual physical ($0 preventive code) and ask the physician to evaluate a new knee injury or adjust a chronic medication during the same visit, medical coders may attach an evaluation-and-management (E&amp;M) diagnostic code alongside the preventive code, triggering your standard office copay or deductible.
        </EditorialCallout>

        {/* In-Article Ad 8 */}
        <AdSlot
          format="320x50"
          slotId="health-in-320x50-1"
          placement="below-preventive"
          label="Health Guide Mobile Strip"
        />
      </section>

      {/* Section 5: EOB */}
      <section id="eob-reading" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          05. How to Read an Explanation of Benefits (EOB) Before Paying Any Medical Bill
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          An Explanation of Benefits (EOB) is not a bill—it is an accounting statement issued by your insurer showing how a claim was adjudicated. Never pay a provider invoice until it matches the &ldquo;Patient Responsibility&rdquo; line on your insurer&apos;s EOB. Check these four columns:
        </p>
        <ol className="list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-slate-700">
          <li><strong>Billed Amount:</strong> The provider&apos;s gross chargemaster price (often inflated above contracted rates).</li>
          <li><strong>Plan Discount / Allowed Amount:</strong> The lower contracted price your in-network provider agreed to accept.</li>
          <li><strong>Plan Paid:</strong> The portion remitted directly by your health insurer.</li>
          <li><strong>Patient Responsibility:</strong> The exact sum of deductible, copay, or coinsurance you legitimately owe the provider.</li>
        </ol>

        {/* In-Article Ad 9 */}
        <AdSlot
          format="468x60"
          slotId="health-in-468x60-2"
          placement="below-eob"
          label="Health Guide Mid Banner 2"
        />
      </section>

      {/* Section 6: Enrollment */}
      <section id="enrollment" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          06. Open Enrollment vs. Qualifying Life Events (QLEs)
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700">
          Individual marketplace and employer health plans restrict enrollment to an annual Open Enrollment Period (typically autumn) to prevent adverse selection—where people wait until falling ill to buy coverage. Outside that window, you generally have a 30- to 60-day Special Enrollment Period only after a Qualifying Life Event, such as losing prior coverage, marriage, birth or adoption of a child, or moving to a new coverage area.
        </p>

        {/* In-Article Ad 10 */}
        <AdSlot
          format="native"
          slotId="health-in-native-2"
          placement="between-sections-6-7"
          nativeCardsCount={3}
        />
      </section>

      {/* In-Article Ad 11 */}
      <AdSlot
        format="728x90"
        slotId="health-in-728x90-2"
        placement="above-faqs"
        label="Health Guide Mid Leaderboard 2"
      />

      {/* Section 7: FAQs */}
      <section id="health-faqs" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-950">
          07. Health Insurance Frequently Asked Questions
        </h2>
        <FaqAccordion
          items={[
            {
              question: 'What is an embedded vs. aggregate family deductible?',
              answer:
                'In an embedded family deductible, each covered individual has their own smaller individual deductible inside the larger family cap—once one person hits their individual limit, the plan begins paying for them. In an aggregate deductible (common in some HDHPs), the entire family deductible must be satisfied before coinsurance activates for anyone.',
            },
            {
              question: 'Do Health Savings Account (HSA) funds expire at year-end?',
              answer:
                'No. Unlike Flexible Spending Accounts (FSAs), which have "use-it-or-lose-it" deadlines, HSA balances roll over indefinitely, remain portable if you change employers, and can be invested for long-term medical expenses in retirement.',
            },
            {
              question: 'What does the No Surprises Act protect against?',
              answer:
                'Federal balance-billing protections generally prevent out-of-network emergency facilities and out-of-network ancillary specialists (such as anesthesiologists or radiologists) working at an in-network hospital from billing patients above normal in-network cost-sharing.',
            },
          ]}
        />

        {/* In-Article Ad 12 */}
        <AdSlot
          format="smartlink"
          slotId="health-in-smartlink-2"
          placement="below-faqs"
          smartlinkText="Explore Claims Auditing & Medical Billing Appeal Workflows"
          smartlinkSubtext="Sponsored Smartlink unit · Configure destination in Adsterra Setup"
        />
      </section>
    </PageShell>
  );
};
