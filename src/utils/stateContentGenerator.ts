import { stateLegalDetails } from "../data/stateLegalDetails";

function formatUSD(num: number | null) {
  if (num === null) return "$0";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(num);
}

export function generateNegligenceContent(
  stateName: string,
  rule: string,
  statuteRef: string
): string {
  const commonIntro = `Under ${stateName} personal injury statutes (specifically governed by the provisions of ${statuteRef}), liability for a motor vehicle collision is decided by establishing fault. `;
  
  if (stateName === "Georgia") {
    return `${commonIntro}Georgia enforces a <strong>50% modified comparative negligence bar</strong> under <strong>O.C.G.A. § 51-12-33(g)</strong>. Under this rule, you remain eligible to seek damages from an at-fault driver only if your share of responsibility is strictly less than 50% (49% or lower). If you are found 50% or more responsible for the collision, you are completely barred from recovering any damages. Under subsection (a), if you are less than 50% at fault, the judge reduces your damages in direct proportion to your percentage of fault (for example, a 20% fault rating on a $50,000 award reduces net recovery to $40,000). Crucially, under subsection (b), liability is several rather than joint, meaning each defendant is responsible only for their apportioned percentage of fault, with no right of contribution. Under subsections (c) and (d), the jury must consider the fault of contributing non-parties, but a non-party's fault can be submitted to the jury only if the plaintiff settled with that non-party or a defending party filed a formal notice designating the non-party at least <strong>120 days prior to trial</strong>.`;
  }

  if (rule === "contributory") {
    return `${commonIntro}The jurisdiction of ${stateName} is one of the very few in the United States that strictly adheres to the traditional <strong>pure contributory negligence doctrine</strong>. Under this severe legal standard, if you are found to have contributed to the car accident in any way whatsoever—even if your share of blame is evaluated at a mere 1%—you are legally barred from recovering any financial compensation from the other driver. In practice, this makes it extremely critical to secure exhaustive documentation (such as dashcam footage, witness reports, and police files) proving the other motorist was 100% responsible for the collision. Insurance adjusters will search for any reason to assign a tiny fraction of fault to you to deny your claim.`;
  }
  
  if (rule === "pure") {
    return `${commonIntro}${stateName} utilizes a <strong>pure comparative negligence standard</strong>. Unlike contributory jurisdictions, this system allows you to recover compensation even if you were found to be mostly responsible for the collision (up to 99% at fault). However, your final financial award is docked in direct proportion to your share of the blame. For example, if you incur $10,000 in damages but are found 30% at fault for failing to brake in time, your net payout is limited to $7,000. Under this system, insurance companies will actively negotiate to inflate your fault percentage to minimize their net payout.`;
  }
  
  if (rule === "modified_50") {
    return `${commonIntro}${stateName} enforces a <strong>50% modified comparative negligence bar</strong>. Under this rule, you remain eligible to seek damages from the at-fault driver only if your share of responsibility is strictly less than 50% (49% or lower). If you split blame 50/50 or are found to carry the majority of fault, you are completely barred from obtaining any recovery. If you qualify for recovery under the 50% bar, your total settlement is reduced by your exact percentage of liability. For instance, if your claim is worth $50,000 and you are 20% at fault, you will receive $40,000. If you are 50% at fault, you receive $0.`;
  }
  
  if (rule === "modified_51") {
    return `${commonIntro}${stateName} applies a <strong>51% modified comparative negligence standard</strong> (proportionate responsibility rules). This framework allows you to collect compensation as long as your share of fault does not exceed 50%. A 50/50 fault split still allows for a partial recovery. However, if you are found 51% or more responsible for causing the crash, your claim is legally barred. Any recovery is reduced proportionally by your specific fault rating. For example, if you are found 50% responsible for a collision and your damages are $100,000, you will collect $50,000. If you are 51% responsible, you collect nothing.`;
  }
  
  return "";
}

export function generateInsuranceContent(
  stateName: string,
  noFault: boolean,
  pipLimit: number,
  verbalThreshold: boolean,
  monetaryThreshold: number | null,
  minInsurance: string
): string {
  if (stateName === "California") {
    return `Under California motor vehicle financial responsibility laws (specifically governed by California Insurance Code <strong>§ 11580.1b</strong>, updated under SB 1107), every driver operating a motor vehicle must maintain minimum liability insurance limits of <strong>30/60/15</strong> ($30,000 per person for bodily injury, $60,000 per accident for total bodily injury, and $15,000 for property damage). Under <strong>Cal. Ins. Code § 11580.2</strong>, insurance carriers are also statutorily required to offer Uninsured/Underinsured Motorist (UM/UIM) coverage matching bodily injury limits unless rejected in writing. Liability insurance limits represent the maximum contractual coverage limit of a specific policy, rather than establishing the total possible financial recovery across all potential sources or defendants.`;
  }

  if (stateName === "Georgia") {
    return `Under Georgia motor vehicle financial responsibility laws and <strong>O.C.G.A. § 33-7-11(a)(1)</strong>, every driver operating a motor vehicle must maintain minimum liability insurance limits of <strong>25/50/25</strong> ($25,000 per person for bodily injury, $50,000 per accident for total bodily injury, and $25,000 for property damage). These policy limits represent the maximum contractual coverage of that specific policy, rather than establishing a cap on an at-fault driver's legal liability or guaranteeing a settlement value. Georgia is a traditional at-fault (tort) state and does not require no-fault Personal Injury Protection (PIP). Key policy protections in Georgia include:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Optional Medical Payments (MedPay) Coverage:</strong> Defined under <strong>O.C.G.A. § 33-34-2(1)</strong>, MedPay is optional first-party coverage that reimburses reasonable and necessary medical and funeral expenses incurred from a motor vehicle accident regardless of fault. Georgia law does not mandate MedPay or require a statutory waiver if omitted.</li>
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM) Coverage:</strong> Under <strong>O.C.G.A. § 33-7-11</strong>, auto insurers are statutorily required to offer UM/UIM coverage up to the policy's bodily injury liability limits. UM/UIM coverage is optional and applies unless the named insured rejects or selects lower limits in writing (O.C.G.A. § 33-7-11(a)(3)).</li>
      <li><strong>"Add-On" vs. "Reduced" UM Coverage:</strong> Under <strong>O.C.G.A. § 33-7-11(b)(1)(D)(ii)</strong>, "add-on" coverage is the statutory default for Georgia auto policies. Add-on UM coverage stacks on top of the at-fault driver's available liability policy. An insurer may apply "reduced-by" (offset) coverage—which deducts the at-fault driver's payment from your UM limit—only if the named insured specifically selected that reduced option in writing.</li>
    </ul>`;
  }

  if (stateName === "Michigan") {
    return `Under Michigan's No-Fault auto insurance system (updated under PA 21 of 2019), your first line of recovery is your own Personal Injury Protection (PIP) medical coverage, regardless of who caused the crash. Drivers select from <strong>6 PIP medical coverage levels</strong>: (1) Unlimited coverage (statutory default), (2) $500,000 cap, (3) $250,000 cap, (4) $250,000 with PIP medical exclusion for qualified health coverage, (5) $50,000 cap (Medicaid enrollees only), or (6) PIP medical opt-out (eligible Medicare Parts A & B beneficiaries). PIP also provides wage loss replacement for 85% of gross income for up to 3 years. For third-party residual liability when suing an at-fault driver, Michigan policyholders maintain Bodily Injury (BI) coverage set at a default limit of <strong>$250,000 per person / $500,000 per accident</strong> (governed by MCL § 500.3009), with an elective statutory minimum opt-down of <strong>$50,000 / $100,000</strong> upon signing a DIFS waiver.`;
  }

  if (stateName === "Missouri") {
    return `Under Missouri motor vehicle financial responsibility laws (RSMo § 303.026), every driver must maintain minimum liability insurance set at <strong>25/50/25</strong> ($25,000 per person / $50,000 per accident for Bodily Injury Liability, and $25,000 for Property Damage Liability). Additionally, under <strong>RSMo § 379.203</strong>, Missouri strictly mandates that all policies include <strong>Uninsured Motorist (UM) coverage</strong> of at least $25,000 per person / $50,000 per accident to protect you if struck by an uninsured or hit-and-run driver. Unlike mandatory UM coverage, Underinsured Motorist (UIM) coverage is optional in Missouri. Liability limits set the maximum amount an insurance carrier is obligated to pay under a policy, rather than guaranteeing a specific payout.`;
  }

  if (stateName === "New Hampshire") {
    return `New Hampshire is unique in that it does not generally require every driver to purchase auto liability insurance under its <strong>Financial Responsibility Law (RSA 264:3)</strong>. However, drivers are legally required to prove financial responsibility if involved in an at-fault accident or convicted of certain serious driving violations. When an auto liability policy is purchased, New Hampshire law (RSA 264:25) requires minimum policy limits of <strong>25/50/25</strong> ($25,000 per person / $50,000 per accident for Bodily Injury Liability, and $25,000 for Property Damage Liability). Furthermore, under <strong>RSA 264:16</strong>, all auto policies issued in NH must include a minimum of <strong>$1,000 in Medical Payments (MedPay)</strong> coverage. Under <strong>RSA 264:15</strong>, policies must also include <strong>Uninsured/Underinsured Motorist (UM/UIM) coverage</strong> matching the policy's bodily injury liability limits. Policy limits set maximum carrier liability rather than guaranteeing a settlement payout.`;
  }

  if (stateName === "Oklahoma") {
    return `Under Oklahoma's Financial Responsibility Law (47 O.S. § 7-601), every driver operating a motor vehicle must maintain minimum liability insurance limits of <strong>25/50/25</strong> ($25,000 per person for bodily injury, $50,000 per accident for total bodily injury, and $25,000 for property damage). Liability insurance limits represent the maximum contractually obligated payment by the insurer, rather than a guaranteed settlement value. Furthermore, under <strong>36 O.S. § 3636</strong>, insurance companies are statutorily required to offer <strong>Uninsured/Underinsured Motorist (UM/UIM) coverage</strong> matching the policy's bodily injury liability limits. UM/UIM coverage protects you if struck by an uninsured or underinsured driver, and can only be excluded if the policyholder executes a signed <strong>written rejection</strong>.`;
  }

  if (stateName === "Pennsylvania") {
    return `Under Pennsylvania's Motor Vehicle Financial Responsibility Law (MVFRL, <strong>75 Pa.C.S. § 1705</strong>), Pennsylvania operates a <strong>Choice No-Fault</strong> system where policyholders elect between two tort options:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Full Tort Option:</strong> Preserves your unrestricted right to seek financial recovery for both economic losses (medical bills, wage loss) and non-economic damages (pain and suffering) from an at-fault driver.</li>
      <li><strong>Limited Tort Option:</strong> Limits your ability to seek non-economic damages for pain and suffering <em>unless</em> your injury meets the statutory <strong>"serious injury"</strong> standard under <strong>75 Pa.C.S. § 1702</strong> (defined as death, permanent serious disfigurement, or serious impairment of body function) or an applicable statutory exception under § 1705 applies. Limited Tort does <em>not</em> restrict recovery for out-of-pocket economic losses.</li>
      <li><strong>Statutory Exceptions to Limited Tort:</strong> Under § 1705(d), Limited Tort restrictions on pain and suffering damages do not apply if: (1) the at-fault driver is convicted of or accepts ARD for DUI under 75 Pa.C.S. § 3802; (2) the at-fault vehicle is registered in another state; (3) the injury was intentionally caused; (4) the injured person was an occupant of a non-owned commercial passenger vehicle; or (5) the at-fault vehicle owner failed to maintain required financial responsibility.</li>
      <li><strong>Mandatory First-Party Medical Benefits ($5,000 PIP):</strong> Under <strong>75 Pa.C.S. § 1711</strong>, all Pennsylvania auto policies must carry a minimum of <strong>$5,000 in First-Party Medical Benefits</strong> to cover initial medical care regardless of fault. First-party PIP medical coverage is separate and distinct from a third-party liability settlement.</li>
      <li><strong>Minimum Liability Limits (15/30/5):</strong> Under 75 Pa.C.S. § 1702 and § 1786, Pennsylvania requires minimum liability coverage of <strong>15/30/5</strong> ($15,000 per person / $30,000 per accident for bodily injury, and $5,000 for property damage). Under <strong>75 Pa.C.S. § 1731</strong>, insurers must offer Uninsured/Underinsured Motorist (UM/UIM) coverage matching bodily injury limits unless rejected in writing using statutory waiver forms. Liability limits set coverage caps, not guaranteed settlement values.</li>
    </ul>`;
  }

  if (stateName === "Texas") {
    return `Under Texas motor vehicle financial responsibility laws (governed by Texas Transportation Code <strong>§ 601.072</strong>), every driver operating a motor vehicle must maintain minimum liability insurance limits of <strong>30/60/25</strong> ($30,000 per person for bodily injury, $60,000 per accident for total bodily injury, and $25,000 for property damage). Under <strong>Texas Insurance Code § 1952.152</strong>, automobile liability policies issued in Texas must include <strong>Personal Injury Protection (PIP)</strong> coverage of at least $2,500 per person, unless the named insured rejects the coverage in writing. Under <strong>Tex. Ins. Code § 1952.153</strong>, PIP covers 100% of reasonable medical expenses and <strong>80% of actual lost income</strong> incurred within 3 years of the crash. Crucially, under <strong>Tex. Ins. Code § 1952.155</strong>, an insurer paying PIP benefits has <strong>no right of subrogation</strong> against any third-party liability settlement or recovery obtained by the injured party. Additionally, under <strong>Tex. Ins. Code § 1952.101</strong>, insurers must offer Uninsured/Underinsured Motorist (UM/UIM) coverage matching bodily injury limits unless rejected in writing. Liability policy limits represent maximum contractual coverage caps rather than guaranteed settlement values.`;
  }

  if (stateName === "Nevada") {
    return `Under Nevada motor vehicle financial responsibility laws (<strong>NRS 485.185</strong>), every driver operating a motor vehicle must maintain minimum liability insurance limits of <strong>25/50/20</strong> ($25,000 per person for bodily injury, $50,000 per accident for total bodily injury, and $20,000 for property damage), effective July 1, 2018 under Senate Bill 308 (2017). These limits represent the maximum contractual coverage of a specific policy, not a cap on an at-fault driver's legal liability. Nevada is a traditional <strong>at-fault (tort) state</strong> and does not require no-fault Personal Injury Protection (PIP). Key Nevada insurance provisions include:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Medical Payments (MedPay) Coverage:</strong> Optional first-party coverage that reimburses reasonable medical and funeral expenses regardless of fault. Nevada law does not mandate MedPay, but many policies include it.</li>
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM) Coverage:</strong> Under <strong>NRS 687B.145</strong> and <strong>NRS 690B.020</strong>, insurers must offer UM/UIM coverage at limits not less than the liability limits purchased. The named insured must reject or select lower limits in writing. UM/UIM applies when the at-fault driver lacks sufficient coverage.</li>
      <li><strong>No PIP Requirement to Sue:</strong> Unlike no-fault states, Nevada imposes no threshold (verbal or monetary) to bring a tort claim for pain and suffering against an at-fault driver.</li>
    </ul>`;
  }

  if (stateName === "Florida") {
    return `Under Florida's Motor Vehicle No-Fault Law (<strong>F.S. § 627.730–627.7405</strong>), Florida is a <strong>no-fault state</strong> requiring <strong>$10,000 in Personal Injury Protection (PIP)</strong> coverage. PIP pays <strong>80% of reasonable medical expenses</strong> and <strong>60% of lost wages</strong> (plus $5,000 death benefit) up to the $10,000 limit, regardless of fault (<strong>F.S. § 627.736</strong>). Initial treatment must be received within <strong>14 days</strong> of the accident; non-emergency conditions are limited to <strong>$2,500</strong>. Key Florida insurance provisions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>No Mandatory Bodily Injury Liability (BI):</strong> Florida requires only <strong>$10,000 Property Damage Liability (PDL)</strong> and <strong>$10,000 PIP</strong> (<strong>10/20/10</strong> — the middle "20" refers to PIP per accident). BI liability is optional but strongly recommended.</li>
      <li><strong>Verbal Threshold to Sue for Pain & Suffering:</strong> Under <strong>F.S. § 627.737</strong>, you cannot recover non-economic damages unless the injury involves: (a) significant and permanent loss of an important bodily function, (b) permanent injury within a reasonable degree of medical probability, (c) significant and permanent scarring or disfigurement, or (d) death.</li>
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM):</strong> Insurers must offer UM/UIM matching BI limits if BI is purchased; rejection must be in writing (<strong>F.S. § 627.727</strong>). Given Florida's low BI compliance, UM/UIM is critical.</li>
      <li><strong>MedPay Optional:</strong> Medical Payments coverage is available but not required; it can cover the 20% medical / 40% wage gap left by PIP.</li>
    </ul>`;
  }

  if (stateName === "North Carolina") {
    return `Under North Carolina's Motor Vehicle Safety and Financial Responsibility Act (<strong>G.S. § 20-279.21</strong>), every driver must maintain minimum liability insurance limits of <strong>30/60/25</strong> ($30,000 per person for bodily injury, $60,000 per accident for total bodily injury, and $25,000 for property damage). <strong>Effective July 1, 2025, limits increase to 50/100/50</strong> per NCDMV rulemaking. North Carolina is a traditional <strong>at-fault (tort) state</strong> with no no-fault PIP requirement. Key North Carolina insurance provisions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Uninsured Motorist (UM) Coverage:</strong> Under <strong>G.S. § 20-279.21(b)(3)</strong>, UM coverage is mandatory at limits equal to the highest bodily injury liability limits in the policy (minimum 30/60). Rejection must be in writing on a Rate Bureau form.</li>
      <li><strong>Underinsured Motorist (UIM) Coverage:</strong> Under <strong>G.S. § 20-279.21(b)(4)</strong>, UIM is mandatory on policies with BI limits exceeding the minimum (i.e., >30/60). UIM limits must equal the policy's BI limits. Rejection/selection must be in writing.</li>
      <li><strong>No PIP / MedPay Required:</strong> North Carolina does not require Personal Injury Protection or Medical Payments coverage. MedPay is optional first-party coverage.</li>
      <li><strong>Immediate Tort Right:</strong> No threshold (verbal or monetary) to bring a tort claim against an at-fault driver. You can sue immediately for both economic and non-economic damages.</li>
    </ul>`;
  }

  if (stateName === "Virginia") {
    return `Under Virginia's motor vehicle insurance requirements (<strong>Va. Code § 46.2-472</strong>), every driver must maintain minimum liability insurance limits of <strong>30/60/20</strong> ($30,000 per person for bodily injury, $60,000 per accident for total bodily injury, and $20,000 for property damage) for policies effective January 1, 2022 through December 31, 2024. <strong>Effective January 1, 2025, limits increase to 50/100/25</strong> per 2021 Sp. Sess. I, c. 273. Virginia is a traditional <strong>at-fault (tort) state</strong> with no no-fault PIP requirement. Key Virginia insurance provisions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM) Coverage:</strong> Under <strong>Va. Code § 38.2-2206</strong>, UM/UIM coverage is mandatory at limits <strong>equal to the liability limits</strong> in the policy. The named insured may reject higher UM/UIM limits in writing, but the default is matching liability limits. UIM coverage equals UM limits.</li>
      <li><strong>No PIP / MedPay Required:</strong> Virginia does not require Personal Injury Protection or Medical Payments coverage. MedPay is optional first-party coverage.</li>
      <li><strong>Immediate Tort Right:</strong> No threshold (verbal or monetary) to bring a tort claim against an at-fault driver. You can sue immediately for both economic and non-economic damages.</li>
      <li><strong>Guest Statute:</strong> Under <strong>Va. Code § 8.01-63</strong>, a guest passenger (no payment for ride) cannot recover for simple negligence — only gross negligence or intoxication. This does not apply to paying passengers.</li>
    </ul>`;
  }

  if (stateName === "Tennessee") {
    return `Under Tennessee's Financial Responsibility Law (<strong>T.C.A. § 55-12-102</strong>), every driver must maintain minimum liability insurance limits of <strong>25/50/15</strong> ($25,000 per person for bodily injury, $50,000 per accident for total bodily injury, and $15,000 for property damage). Tennessee is a traditional <strong>at-fault (tort) state</strong> with no no-fault PIP requirement. Key Tennessee insurance provisions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM) Coverage:</strong> Under <strong>T.C.A. § 56-7-1201</strong>, insurers must offer UM/UIM coverage at limits equal to the liability limits. The named insured may reject in writing. UM/UIM applies when the at-fault driver lacks sufficient coverage.</li>
      <li><strong>No PIP / MedPay Required:</strong> Tennessee does not require Personal Injury Protection or Medical Payments coverage. MedPay is optional first-party coverage.</li>
      <li><strong>Immediate Tort Right:</strong> No threshold (verbal or monetary) to bring a tort claim against an at-fault driver. You can sue immediately for both economic and non-economic damages.</li>
    </ul>`;
  }

  if (stateName === "Colorado") {
    return `Under Colorado's Motor Vehicle Financial Responsibility Act (<strong>C.R.S. § 42-7-103</strong>), every driver must maintain minimum liability insurance limits of <strong>25/50/15</strong> ($25,000 per person for bodily injury, $50,000 per accident for total bodily injury, and $15,000 for property damage). Colorado is a traditional <strong>at-fault (tort) state</strong> with no no-fault PIP requirement. Key Colorado insurance provisions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM) Coverage:</strong> Under <strong>C.R.S. § 10-4-609</strong>, insurers must offer UM/UIM coverage at limits equal to the insured's bodily injury liability limits. The named insured may reject in writing. UM/UIM applies when the at-fault driver lacks sufficient coverage.</li>
      <li><strong>Medical Payments (MedPay) Coverage:</strong> Under <strong>C.R.S. § 10-4-601</strong>, insurers must offer at least $5,000 in optional MedPay coverage. The named insured may reject in writing. MedPay provides first-party reimbursement for reasonable medical expenses regardless of fault.</li>
      <li><strong>No PIP Required:</strong> Colorado does not require Personal Injury Protection. No threshold (verbal or monetary) to bring a tort claim against an at-fault driver.</li>
      <li><strong>Immediate Tort Right:</strong> You can sue immediately for both economic and non-economic damages.</li>
    </ul>`;
  }

  if (stateName === "Maryland") {
    return `Under Maryland's Motor Vehicle Insurance Requirements (<strong>Md. Transportation § 17-103</strong>), every driver must maintain minimum liability insurance limits of <strong>30/60/15</strong> ($30,000 per person for bodily injury, $60,000 per accident for total bodily injury, and $15,000 for property damage). Maryland is a traditional <strong>at-fault (tort) state</strong> with mandatory PIP. Key Maryland insurance provisions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Protection (PIP):</strong> Under <strong>Md. Insurance § 19-505</strong>, <strong>$2,500 in PIP coverage is mandatory</strong> (full PIP), unless waived in writing for limited PIP. PIP covers medical expenses, lost wages (85%), and essential services.</li>
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM) Coverage:</strong> Under <strong>Md. Insurance § 19-509</strong>, UM/UIM coverage is <strong>mandatory and must equal the liability limits</strong> (30/60/15 minimum) unless waived in writing. <strong>Enhanced Underinsured Motorist (EUIM) coverage</strong> under <strong>Md. Insurance § 19-509.1</strong> is the default option (stacks on top of at-fault driver's limits) unless affirmatively waived.</li>
      <li><strong>MedPay Optional:</strong> Medical Payments coverage is available but not required; it supplements PIP.</li>
      <li><strong>Immediate Tort Right:</strong> No threshold to bring a tort claim, but pure contributory negligence bars recovery if plaintiff is even 1% at fault.</li>
    </ul>`;
  }

  if (stateName === "Louisiana") {
    return `Under Louisiana's Motor Vehicle Safety Responsibility Law (<strong>La. R.S. 32:861</strong>), every driver must maintain minimum liability insurance limits of <strong>15/30/25</strong> ($15,000 per person for bodily injury, $30,000 per accident for total bodily injury, and $25,000 for property damage). Louisiana is a traditional <strong>at-fault (tort) state</strong> with no no-fault PIP requirement. Key Louisiana insurance provisions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM) Coverage:</strong> Under <strong>La. R.S. 22:1295</strong> (formerly 22:680), insurers must offer UM/UIM coverage at limits equal to the bodily injury liability limits. The named insured may reject in writing. UM/UIM applies when the at-fault driver lacks sufficient coverage.</li>
      <li><strong>Direct Action Statute:</strong> Under <strong>La. R.S. 22:1269</strong> (formerly R.S. 22:443), an injured party may bring a <strong>direct action against the insurer</strong> under specific circumstances: (1) insured's bankruptcy/insolvency, (2) inability to serve the insured, (3) intra-family immunity, (4) UM carrier, (5) insured's death, (6) insurer defending under reservation of rights or denying coverage. This right exists regardless of policy language forbidding direct action, provided the accident occurred in Louisiana.</li>
      <li><strong>No PIP / MedPay Required:</strong> Louisiana does not require Personal Injury Protection or Medical Payments coverage. MedPay is optional first-party coverage.</li>
      <li><strong>Immediate Tort Right:</strong> No threshold (verbal or monetary) to bring a tort claim against an at-fault driver.</li>
    </ul>`;
  }

  if (stateName === "Arizona") {
    return `Under Arizona's Motor Vehicle Financial Responsibility Law (<strong>A.R.S. § 28-4009</strong>), every driver must maintain minimum liability insurance limits of <strong>25/50/15</strong> ($25,000 per person for bodily injury, $50,000 per accident for total bodily injury, and $15,000 for property damage), effective July 1, 2020 (prior limits were 15/30/10). Arizona is a traditional <strong>at-fault (tort) state</strong> with no no-fault PIP requirement. Key Arizona insurance provisions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM) Coverage:</strong> Under <strong>A.R.S. § 20-259.01</strong>, insurers must offer UM/UIM coverage at limits equal to the bodily injury liability limits. The named insured may reject in writing. UM/UIM applies when the at-fault driver lacks sufficient coverage.</li>
      <li><strong>No PIP / MedPay Required:</strong> Arizona does not require Personal Injury Protection or Medical Payments coverage. MedPay is optional first-party coverage.</li>
      <li><strong>Immediate Tort Right:</strong> No threshold (verbal or monetary) to bring a tort claim against an at-fault driver. You can sue immediately for both economic and non-economic damages.</li>
      <li><strong>Constitutional Ban on Damage Caps:</strong> Under <strong>Arizona Constitution Article II, Section 31</strong>, <strong>no law shall be enacted limiting the amount of damages to be recovered for causing the death or injury of any person</strong> (with a crime victim exception added by Proposition 114). This constitutional provision makes damage caps for personal injury unconstitutional in Arizona.</li>
    </ul>`;
  }

  if (stateName === "Idaho") {
    return `Under Idaho's Motor Vehicle Financial Responsibility Law (<strong>Idaho Code § 49-117</strong>), every driver must maintain minimum liability insurance limits of <strong>25/50/15</strong> ($25,000 per person for bodily injury, $50,000 per accident for total bodily injury, and $15,000 for property damage). Idaho is a traditional <strong>at-fault (tort) state</strong> with no no-fault PIP requirement. Key Idaho insurance provisions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM) Coverage:</strong> Under <strong>Idaho Code § 41-2502</strong>, insurers must offer UM and UIM bodily injury coverage at limits <strong>equal to the liability limits</strong> (minimum 25/50). The named insured may reject either or both coverages in writing or electronic record; the rejection applies to all renewals/replacements. A standard disclosure form approved by the Director of Insurance must be provided at new policy issuance (effective Jan 1, 2009).</li>
      <li><strong>No PIP / MedPay Required:</strong> Idaho does not require Personal Injury Protection or Medical Payments coverage. MedPay is optional first-party coverage.</li>
      <li><strong>Immediate Tort Right:</strong> No threshold (verbal or monetary) to bring a tort claim against an at-fault driver. You can sue immediately for both economic and non-economic damages.</li>
    </ul>`;
  }

  if (stateName === "Hawaii") {
    return `Under Hawaii's Motor Vehicle Insurance Law (<strong>HRS § 431:10C-104</strong>), every driver must maintain minimum liability insurance limits of <strong>20/40/10</strong> ($20,000 per person for bodily injury, $40,000 per accident for total bodily injury, and $10,000 for property damage). <strong>Effective January 1, 2026, limits increase to 40/80/20</strong> ($40,000 per person / $80,000 per accident bodily injury, $20,000 property damage) per the CCA Hawaii FAQ. Hawaii is a <strong>no-fault state</strong> with mandatory PIP. Key Hawaii insurance provisions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Protection (PIP):</strong> Under <strong>HRS § 431:10C-103.5</strong>, <strong>$10,000 in PIP coverage is mandatory</strong> per person. PIP covers medical and rehabilitation costs regardless of fault. Proof of PIP coverage must be carried when driving.</li>
      <li><strong>Verbal/Monetary Threshold to Sue:</strong> Under <strong>HRS § 431:10C-306</strong>, you cannot sue the at-fault driver for non-economic damages (pain and suffering) unless: (a) PIP benefits exceed <strong>$5,000</strong>; (b) significant permanent loss of use of a body part/function; (c) serious permanent disfigurement; or (d) death.</li>
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM) Coverage:</strong> Under <strong>HRS § 431:10C-301(b)(3)-(4)</strong>, UM/UIM coverage must be offered at limits equal to the liability limits (minimum 20/40, becoming 40/80 in 2026). The named insured may reject in writing.</li>
      <li><strong>No PIP / MedPay Required Beyond Mandatory PIP:</strong> Additional MedPay is optional; basic PIP is the primary no-fault coverage.</li>
    </ul>`;
  }

if (stateName === "Washington") {
    return `Under Washington's Motor Vehicle Financial Responsibility Law (<strong>RCW 42-7-103</strong>), every driver must maintain minimum liability insurance limits of <strong>25/50/15</strong> ($25,000 per person for bodily injury, $50,000 per accident for total bodily injury, and $15,000 for property damage). Washington is a traditional <strong>at-fault (tort) state</strong> with no no-fault PIP requirement. Key Washington insurance provisions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM) Coverage:</strong> Under <strong>RCW 10-4-609</strong>, insurers must offer UM/UIM coverage at limits equal to the insured's bodily injury liability limits. The named insured may reject in writing. UM/UIM applies when the at-fault driver lacks sufficient coverage.</li>
      <li><strong>Medical Payments (MedPay) Coverage:</strong> Under <strong>RCW 10-4-601</strong>, insurers must offer at least $5,000 in optional MedPay coverage. The named insured may reject in writing. MedPay provides first-party reimbursement for reasonable medical expenses regardless of fault.</li>
      <li><strong>No PIP Required:</strong> Washington does not require Personal Injury Protection. No threshold (verbal or monetary) to bring a tort claim against an at-fault driver.</li>
      <li><strong>Immediate Tort Right:</strong> You can sue immediately for both economic and non-economic damages.</li>
    </ul>`;
  }

  if (stateName === "Illinois") {
    return `Under Illinois's Financial Responsibility Law (<strong>735 ILCS 5/5-101</strong>), every driver must maintain minimum liability insurance limits of <strong>25/50/20</strong> ($25,000 per person for bodily injury, $50,000 per accident for total bodily injury, and $20,000 for property damage). Illinois is a traditional <strong>at-fault (tort) state</strong> with no no-fault PIP requirement. Key Illinois insurance provisions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Uninsured/Underinsured Motorist (UM/UIM) Coverage:</strong> Under <strong>215 ILCS 5/143a</strong>, insurers must offer UM/UIM coverage at limits equal to the bodily injury liability limits. The named insured may reject in writing. UM/UIM applies when the at-fault driver lacks sufficient coverage.</li>
      <li><strong>No PIP / MedPay Required:</strong> Illinois does not require Personal Injury Protection or Medical Payments coverage. MedPay is optional first-party coverage.</li>
      <li><strong>Immediate Tort Right:</strong> No threshold (verbal or monetary) to bring a tort claim against an at-fault driver. You can sue immediately for both economic and non-economic damages.</li>
    </ul>`;
  }

  const limitsIntro = `Every registered vehicle owner in ${stateName} must maintain minimum auto liability policy coverage, currently set at ${minInsurance}. `;
  
  if (!noFault) {
    return `${limitsIntro}As a traditional <strong>at-fault (tort) jurisdiction</strong>, the driver who caused the accident is financially liable for all subsequent damages. Following a crash, you have the immediate right to file a third-party claim against the negligent driver's liability insurance policy, or file a civil lawsuit in court to seek compensation for both economic losses (medical bills and lost wages) and non-economic damages (pain and suffering) without any statutory limits or PIP constraints. If the at-fault driver's policy is insufficient to cover your medical costs, you may look to your own Underinsured Motorist (UIM) policy for recovery.`;
  } else {
    const thresholdDesc = verbalThreshold
      ? "a serious injury verbal threshold, which requires proof of permanent physical impairment, significant scarring, or disfigurement to sue"
      : `a statutory monetary threshold, requiring your medical bills to exceed ${formatUSD(monetaryThreshold)} before you are eligible to bring a lawsuit`;

    return `${limitsIntro}Because ${stateName} operates under a <strong>no-fault auto insurance system</strong>, your first line of financial recovery is your own Personal Injury Protection (PIP) policy. Regardless of who caused the accident, your PIP insurer covers initial medical bills, diagnostic expenses, and wage replacement up to the statutory limit of ${formatUSD(pipLimit)}. You are legally restricted from bringing a lawsuit against the other motorist for non-economic pain and suffering unless your injuries satisfy the state's ${thresholdDesc}. If your injuries are minor, you must seek compensation solely through your own PIP coverage.`;
  }
}

export function generateStatuteContent(
  stateName: string,
  statuteOfLimitations: number,
  govDeadline: string
): string {
  if (stateName === "California") {
    return `In California, personal injury and property damage civil claims are governed by statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (2 Years):</strong> Under California Code of Civil Procedure <strong>§ 335.1</strong>, you generally have 2 years from the date of the collision to file a personal injury civil lawsuit against an at-fault driver, subject to statutory tolling exceptions.</li>
      <li><strong>Property Damage Lawsuits (3 Years):</strong> Under <strong>Cal. CCP § 338(b)</strong>, claims for motor vehicle repair or property damage must be filed within 3 years.</li>
      <li><strong>Government Entity Claims (6 Months Notice):</strong> Under the California Government Claims Act (<strong>Cal. Gov. Code § 911.2</strong>), if your claim for money or damages is against a public entity (such as a city transit bus, municipal vehicle, or state agency), a formal written claim presentation must be delivered within <strong>6 months</strong> of the incident before initiating litigation.</li>
    </ul>
    Applicable deadlines depend on specific facts, and individuals should consult qualified California legal counsel.`;
  }

  if (stateName === "Georgia") {
    return `In Georgia, car accident civil claims and governmental notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (2 Years):</strong> Under <strong>O.C.G.A. § 9-3-33</strong>, actions for injuries to the person must be brought within <strong>2 years</strong> after the right of action accrues (typically the date of the crash). Actions for loss of consortium carry a 4-year limitation period.</li>
      <li><strong>Property Damage Lawsuits (4 Years):</strong> Under <strong>O.C.G.A. § 9-3-32</strong>, actions for the recovery of personal property or damages for conversion or destruction (including motor vehicle repairs or total vehicle loss) must be brought within <strong>4 years</strong> after the right of action accrues.</li>
      <li><strong>Criminal Prosecution Tolling (O.C.G.A. § 9-3-99):</strong> If the civil cause of action in tort arises out of facts and circumstances relating to an alleged crime committed in Georgia (such as DUI, reckless driving, or hit-and-run), the limitation period is tolled from the date of the crime until the criminal prosecution becomes final or otherwise terminates, up to a statutory ceiling of <strong>6 years</strong>.</li>
      <li><strong>Government Entity Ante Litem Notice Requirements:</strong> Before filing a lawsuit against a governmental entity in Georgia, claimants must serve a timely written notice of claim (ante litem notice). Deadlines and procedural requirements differ significantly depending on the level of government:
        <ul class="list-disc pl-5 space-y-1 my-1">
          <li><strong>Municipalities (Cities):</strong> Under <strong>O.C.G.A. § 36-33-5</strong>, written notice must be presented to the municipal governing authority within <strong>6 months</strong> of the event. The notice must specify the time, place, extent of injury, alleged negligence, and a <strong>specific monetary amount</strong> of damages claimed (subsection (e)). Notice must be served personally or via certified mail/statutory overnight delivery to the mayor or council chair (subsection (f)). The city has 30 days to act before a lawsuit may be filed.</li>
          <li><strong>Counties:</strong> Under <strong>O.C.G.A. § 36-11-1</strong>, all claims against a county must be presented within <strong>12 months</strong> after they accrue or become payable. Minors and persons under legal disabilities are allowed 12 months after the removal of the disability to present claims.</li>
          <li><strong>State of Georgia (Georgia Tort Claims Act):</strong> Under <strong>O.C.G.A. § 50-21-26</strong>, written notice of claim must be given within <strong>12 months</strong> of the date the loss was discovered or should have been discovered. Notice must be delivered to the Risk Management Division of the Department of Administrative Services (DOAS) and a copy to the involved state agency. Lawsuits cannot be filed until DOAS denies the claim in writing or 90 days elapse without a decision, and notice receipts must be attached to the complaint.</li>
        </ul>
      </li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified Georgia legal counsel to verify deadlines for their claim.`;
  }

  if (stateName === "Michigan") {
    return `In Michigan, auto accident legal claims are governed by two distinct statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Third-Party Tort Lawsuits (3 Years):</strong> Under <strong>MCL § 600.5805(2)</strong>, you have 3 years from the date of the accident to file a civil lawsuit against an at-fault driver for excess economic damages and noneconomic pain and suffering.</li>
      <li><strong>First-Party PIP Insurance Claims (1 Year):</strong> Under <strong>MCL § 500.3145</strong>, you must give formal written notice of injury to your PIP insurance carrier within <strong>1 year</strong> of the accident. Additionally, the "one-year-back rule" restricts legal recovery of unpaid PIP benefits to expenses incurred within 1 year prior to filing suit.</li>
      <li><strong>Government Claims (6 Months):</strong> If your accident involves a public transit vehicle or government agency, an administrative notice of claim must be submitted within 6 months.</li>
    </ul>`;
  }

  if (stateName === "Missouri") {
    return `In Missouri, auto accident legal claims are governed by statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Tort Lawsuits (5 Years):</strong> Under <strong>RSMo § 516.120(4)</strong>, Missouri provides a 5-year statute of limitations to file a civil lawsuit for personal injury car accident claims—one of the longest in the United States.</li>
      <li><strong>Wrongful Death Lawsuits (3 Years):</strong> Under <strong>RSMo § 537.100</strong>, claims for wrongful death resulting from a motor vehicle crash must be filed within 3 years of the date of death.</li>
      <li><strong>Municipal Entity Notice (90 Days):</strong> If your accident involves a municipality or city government agency (such as a city bus or public road defect in Kansas City or St. Louis), a formal written notice of claim must be served within 90 days under <strong>RSMo § 82.210</strong> before initiating litigation.</li>
    </ul>`;
  }

  if (stateName === "New Hampshire") {
    return `In New Hampshire, personal injury and property damage civil claims are governed by statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Tort Lawsuits (3 Years):</strong> Under <strong>RSA 508:4</strong>, you have 3 years from the date of the collision to file a personal injury lawsuit in court.</li>
      <li><strong>Property Damage Lawsuits (3 Years):</strong> Claims for damage to your motor vehicle must also be filed within 3 years under <strong>RSA 508:4</strong>.</li>
      <li><strong>Wrongful Death Lawsuits (3 Years):</strong> Under <strong>RSA 508:4</strong>, claims for wrongful death arising from a vehicle crash must be initiated within 3 years.</li>
      <li><strong>Municipal Entity Notice (60 Days):</strong> If your accident involves a town, city, or municipal government agency (such as a municipal vehicle or town road maintenance defect), a formal written notice of claim must be delivered by registered mail to the clerk within <strong>60 days</strong> under <strong>RSA 507-B:7</strong> before filing a lawsuit.</li>
    </ul>`;
  }

  if (stateName === "Oklahoma") {
    return `In Oklahoma, car accident civil claims are governed by statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (2 Years):</strong> Under <strong>12 O.S. § 95(A)(3)</strong>, you have 2 years from the date of the collision to file a personal injury lawsuit against an at-fault driver.</li>
      <li><strong>Property Damage Lawsuits (2 Years):</strong> Under <strong>12 O.S. § 95(A)(3)</strong>, claims for vehicle or property damage must also be filed within 2 years.</li>
      <li><strong>Wrongful Death Lawsuits (2 Years):</strong> Under <strong>12 O.S. § 1053</strong>, wrongful death claims arising from a motor vehicle crash must be initiated within 2 years of the date of death.</li>
      <li><strong>Governmental Entity Claims (1 Year):</strong> Under the Oklahoma Governmental Tort Claims Act (<strong>51 O.S. § 156</strong>), if your claim involves a state, county, or municipal government entity (such as a city bus or government vehicle), a formal written notice of claim must be filed within <strong>1 year</strong> of the loss before bringing a lawsuit.</li>
    </ul>`;
  }

  if (stateName === "Pennsylvania") {
    return `In Pennsylvania, car accident civil claims and legal filings are governed by statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (2 Years):</strong> Under <strong>42 Pa.C.S. § 5524(2)</strong>, you have 2 years from the date of the collision to file a personal injury civil lawsuit against an at-fault driver.</li>
      <li><strong>Property Damage Lawsuits (2 Years):</strong> Under <strong>42 Pa.C.S. § 5524(7)</strong>, claims for motor vehicle repair or property damage must also be filed within 2 years.</li>
      <li><strong>Wrongful Death Lawsuits (2 Years):</strong> Under <strong>42 Pa.C.S. § 5524(2)</strong>, wrongful death actions arising from a vehicle crash must be initiated within 2 years of the date of death.</li>
      <li><strong>Government Entity Claims (6 Months Notice):</strong> Under <strong>42 Pa.C.S. § 5522(a)</strong>, if your claim involves a local government agency (Political Subdivision Tort Claims Act, 42 Pa.C.S. § 8541 et seq.) or a Commonwealth agency (Sovereign Immunity Act, 42 Pa.C.S. § 8521 et seq.), a formal written notice of claim must be served within <strong>6 months</strong> of the injury. Statutory damages caps apply to government defendants ($250,000 per occurrence for Commonwealth entities under 42 Pa.C.S. § 8528; $500,000 aggregate cap for local political subdivisions under 42 Pa.C.S. § 8553), which are separate and distinct from private driver claims.</li>
    </ul>
    Applicable deadlines depend on the specific facts of your crash, and readers should consult qualified Pennsylvania legal counsel regarding their specific claim.`;
  }

  if (stateName === "Texas") {
    return `In Texas, car accident legal claims and administrative notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury & Property Damage Lawsuits (2 Years):</strong> Under Texas Civil Practice and Remedies Code <strong>§ 16.003(a)</strong>, you have 2 years from the date of the collision to file a personal injury or property damage civil lawsuit against an at-fault driver.</li>
      <li><strong>Wrongful Death Lawsuits (2 Years):</strong> Under <strong>Tex. Civ. Prac. & Rem. Code § 16.003(b)</strong>, wrongful death actions arising from a motor vehicle crash must be filed within 2 years of the date of death.</li>
      <li><strong>State & County Government Entity Claims (6 Months Notice):</strong> Under the Texas Tort Claims Act (<strong>Tex. Civ. Prac. & Rem. Code § 101.101(a)</strong>), formal written notice of claim must be delivered to a state or county governmental unit within <strong>6 months (180 days)</strong> of the incident.</li>
      <li><strong>Municipal Charter Claim Notice Deadlines (45–90 Days):</strong> Under <strong>Tex. Civ. Prac. & Rem. Code § 101.101(b)</strong>, city charter notice requirements are explicitly preserved. Many Texas municipalities enforce significantly shorter deadlines (e.g., City of Austin requires written notice within 45 days; City of Houston and City of San Antonio require notice within 90 days). Claimants should not assume a universal 180-day window applies to all public entities.</li>
    </ul>
    Applicable deadlines depend on specific facts, and readers should consult qualified Texas legal counsel regarding their claim.`;
  }

  if (stateName === "Nevada") {
    return `In Nevada, car accident civil claims and governmental notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (2 Years):</strong> Under <strong>NRS 11.190(4)(e)</strong>, actions for injuries to the person must be brought within <strong>2 years</strong> after the cause of action accrues (typically the date of the crash).</li>
      <li><strong>Property Damage Lawsuits (3 Years):</strong> Under <strong>NRS 11.190(3)(c)</strong>, actions for injury to personal property (including motor vehicle repairs or total vehicle loss) must be brought within <strong>3 years</strong> after the cause of action accrues.</li>
      <li><strong>Wrongful Death Lawsuits (2 Years):</strong> Under <strong>NRS 41.085(4)</strong>, wrongful death actions must be filed within <strong>2 years</strong> of the date of death.</li>
      <li><strong>Government Entity Claims (2 Years Notice):</strong> Under <strong>NRS 41.036</strong>, a tort claim against the State of Nevada or any of its agencies must be filed with the Attorney General within <strong>2 years</strong> after the cause of action accrues. A claim against a political subdivision (city, county, school district) must be filed with the governing body of that subdivision within <strong>2 years</strong>. This administrative filing is a prerequisite to suit under NRS 41.031.</li>
      <li><strong>Tolling for Minors:</strong> Under <strong>NRS 11.250</strong>, the statute of limitations is tolled while the injured person is under 18 years of age.</li>
      <li><strong>Defendant Absent from State:</strong> Under <strong>NRS 11.300</strong>, the limitations period may be tolled during periods when the defendant is outside Nevada.</li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified Nevada legal counsel to verify deadlines for their claim.`;
  }

  if (stateName === "Florida") {
    return `In Florida, car accident civil claims and governmental notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (2 Years):</strong> Under <strong>F.S. § 95.11(4)(a)</strong>, actions founded on negligence (including car accidents) must be filed within <strong>2 years</strong> of the incident. <em>Critical:</em> This was reduced from 4 years by <strong>HB 837 (Ch. 2023-15)</strong> effective <strong>March 24, 2023</strong>. Claims accruing before that date may still have 4 years.</li>
      <li><strong>Wrongful Death Lawsuits (2 Years):</strong> Under <strong>F.S. § 95.11(4)(d)</strong>, wrongful death actions must be filed within <strong>2 years</strong> of the date of death.</li>
      <li><strong>Property Damage Lawsuits (4 Years):</strong> Under <strong>F.S. § 95.11(3)(h)</strong>, property damage claims (vehicle repair) have a <strong>4-year</strong> statute of limitations.</li>
      <li><strong>PIP Claims (5 Years for Contract / 14-Day Treatment Rule):</strong> PIP benefits are governed by the insurance contract (typically 5-year contract SOL under <strong>F.S. § 95.11(2)(b)</strong>), but initial treatment must occur within <strong>14 days</strong> of the accident (<strong>F.S. § 627.736(1)(a)</strong>) or benefits are forfeited.</li>
      <li><strong>Government Entity Claims (3 Years Notice / 2-Year Cap):</strong> Under <strong>F.S. § 768.28(6)(a)</strong>, a written claim must be presented to the appropriate agency (and the Department of Financial Services for state claims) within <strong>3 years</strong> of accrual. Suit cannot be filed until 180 days after notice or denial. Liability is capped at <strong>$200,000 per person / $300,000 per incident</strong> (<strong>F.S. § 768.28(5)</strong>); no punitive damages against government.</li>
      <li><strong>Tolling for Minors:</strong> Under <strong>F.S. § 95.051</strong>, the statute of limitations is tolled until the minor reaches age 18 (with a 7-year statute of repose for medical malpractice).</li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified Florida legal counsel to verify deadlines for their claim.`;
  }

  if (stateName === "North Carolina") {
    return `In North Carolina, car accident civil claims and governmental notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (3 Years):</strong> Under <strong>G.S. § 1-52(5)</strong>, actions for injury to the person (including car accidents) must be filed within <strong>3 years</strong> after the cause of action accrues (typically the date of the crash).</li>
      <li><strong>Property Damage Lawsuits (3 Years):</strong> Under <strong>G.S. § 1-52(4)</strong>, actions for injury to personal property (vehicle damage) must be filed within <strong>3 years</strong> after the cause of action accrues.</li>
      <li><strong>Wrongful Death Lawsuits (2 Years):</strong> Under <strong>G.S. § 1-53(4)</strong>, wrongful death actions must be filed within <strong>2 years</strong> of the date of death.</li>
      <li><strong>State Government Tort Claims (No Fixed Notice Period / 3-Year SOL):</strong> Under the <strong>State Tort Claims Act (G.S. § 143-291 et seq.)</strong>, claims against state departments/agencies are heard exclusively by the <strong>North Carolina Industrial Commission</strong>. There is <strong>no mandatory pre-suit notice statute</strong>, but the claim must be filed within the <strong>3-year statute of limitations (G.S. § 1-52)</strong>. Contributory negligence is a complete defense (G.S. § 143-291). Damages are capped at <strong>$150,000 per claimant</strong> (G.S. § 143-299.2), with excess paid from the State Excess Liability Fund (G.S. § 143-299.4).</li>
      <li><strong>Local Government Claims:</strong> Under <strong>G.S. § 153A-445</strong> (counties) and <strong>G.S. § 160A-485</strong> (municipalities), claims against local governments may have specific notice requirements; consult counsel. The 3-year SOL applies.</li>
      <li><strong>Tolling for Minors:</strong> Under <strong>G.S. § 1-17(a)</strong>, the statute of limitations is tolled while the injured person is under 18 (or legally incompetent), with a statute of repose of 10 years for medical malpractice.</li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified North Carolina legal counsel to verify deadlines for their claim.`;
  }

  if (stateName === "Virginia") {
    return `In Virginia, car accident civil claims and governmental notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (2 Years):</strong> Under <strong>Va. Code § 8.01-243(A)</strong>, actions for personal injuries (including car accidents) must be filed within <strong>2 years</strong> after the cause of action accrues (typically the date of the crash).</li>
      <li><strong>Property Damage Lawsuits (5 Years):</strong> Under <strong>Va. Code § 8.01-243(B)</strong>, actions for injury to property (vehicle damage) must be filed within <strong>5 years</strong> after the cause of action accrues.</li>
      <li><strong>Wrongful Death Lawsuits (2 Years):</strong> Under <strong>Va. Code § 8.01-244</strong>, wrongful death actions must be filed within <strong>2 years</strong> of the date of death.</li>
      <li><strong>State Government Tort Claims (1-Year Notice / 18-Month SOL):</strong> Under the <strong>Virginia Tort Claims Act (Va. Code § 8.01-195.1 et seq.)</strong>, a written notice of claim must be filed with the <strong>Director of the Division of Risk Management or the Attorney General</strong> within <strong>1 year</strong> of accrual (<strong>Va. Code § 8.01-195.6</strong>). Suit may be filed upon denial or after 6 months; all claims are forever barred unless commenced within <strong>18 months of filing notice</strong> or <strong>2 years after accrual</strong> (<strong>Va. Code § 8.01-195.7</strong>). Contributory negligence is a complete defense (<strong>Va. Code § 8.01-195.3</strong>). Damages capped at <strong>$100,000 per claimant</strong> (<strong>Va. Code § 8.01-195.3</strong>).</li>
      <li><strong>Local Government Claims:</strong> Counties/cities may have specific notice requirements under <strong>Va. Code § 15.2-209</strong> et seq.; consult counsel. The 2-year SOL applies.</li>
      <li><strong>Tolling for Minors/Disability:</strong> Under <strong>Va. Code § 8.01-229</strong>, the statute of limitations is tolled while the injured person is under 18 or legally incapacitated.</li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified Virginia legal counsel to verify deadlines for their claim.`;
  }

  if (stateName === "Tennessee") {
    return `In Tennessee, car accident civil claims and governmental notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (1 Year):</strong> Under <strong>T.C.A. § 28-3-104(a)(1)</strong>, actions for injuries to the person (including car accidents) must be filed within <strong>1 year</strong> after the cause of action accrues — the shortest SOL in the U.S. for car accidents.</li>
      <li><strong>Property Damage Lawsuits (3 Years):</strong> Under <strong>T.C.A. § 28-3-105(a)(2)</strong>, actions for injury to personal property (vehicle damage) must be filed within <strong>3 years</strong> after the cause of action accrues.</li>
      <li><strong>2-Year Extension for Criminal Charges:</strong> Under <strong>T.C.A. § 28-3-104(a)(2)</strong>, if criminal charges are brought against the at-fault driver within 1 year, the personal injury SOL extends to <strong>2 years</strong>.</li>
      <li><strong>Wrongful Death Lawsuits (1 Year):</strong> Under <strong>T.C.A. § 28-3-104(a)(1)</strong>, wrongful death actions must be filed within <strong>1 year</strong> of the date of death.</li>
      <li><strong>State Government Claims (Tennessee Claims Commission Act):</strong> Under <strong>T.C.A. § 9-8-402</strong>, a written notice of claim must be given to the <strong>Division of Claims and Risk Management</strong> as a condition precedent to recovery. The claim must be filed within the applicable statute of limitations (1 year for personal injury). The Claims Commission has exclusive jurisdiction; state liability capped at <strong>$300,000 per claimant / $1,000,000 per occurrence</strong> (<strong>T.C.A. § 9-8-307</strong>).</li>
      <li><strong>Local Government Claims (Governmental Tort Liability Act):</strong> Under <strong>T.C.A. § 29-20-101 et seq.</strong>, governmental entities are immune unless immunity is removed. Notice requirements vary; liability capped at <strong>$300,000 per person / $1,000,000 per occurrence</strong> (<strong>T.C.A. § 29-20-403</strong>). No punitive damages against government.</li>
      <li><strong>Tolling for Minors:</strong> Under <strong>T.C.A. § 28-1-106</strong>, the statute of limitations is tolled while the injured person is under 18.</li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified Tennessee legal counsel to verify deadlines for their claim.`;
  }

  if (stateName === "Colorado") {
    return `In Colorado, car accident civil claims and governmental notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (3 Years):</strong> Under <strong>C.R.S. § 13-80-101(1)(n)</strong>, tort actions for bodily injury or property damage arising out of the use or operation of a motor vehicle must be filed within <strong>3 years</strong> after the cause of action accrues (typically the date of the crash).</li>
      <li><strong>Property Damage Lawsuits (3 Years):</strong> Same 3-year statute under <strong>C.R.S. § 13-80-101(1)(n)</strong> for vehicle damage claims.</li>
      <li><strong>Wrongful Death Lawsuits (2 Years):</strong> Under <strong>C.R.S. § 13-80-102(1)(a)</strong>, wrongful death actions must be filed within <strong>2 years</strong> of the date of death.</li>
      <li><strong>Government Entity Claims (182-Day Notice):</strong> Under the <strong>Colorado Governmental Immunity Act (C.R.S. § 24-10-109)</strong>, a written notice of claim must be filed within <strong>182 days</strong> after discovery of the injury. For state claims, file with the <strong>Attorney General</strong>; for local entities, file with the <strong>governing body</strong>. This notice is a jurisdictional prerequisite — failure to comply forever bars the action. State liability is capped at <strong>$424,000 per person / $1,145,000 per occurrence</strong> (adjusted for inflation under C.R.S. § 24-10-114).</li>
      <li><strong>UM/UIM Claims:</strong> Under <strong>C.R.S. § 13-80-107.5</strong>, uninsured/underinsured motorist claims have a 3-year statute from the accident, or 2 years from when the insured knew the tortfeasor was uninsured/underinsured, whichever is later (minimum 3 years).</li>
      <li><strong>Tolling for Minors/Disability:</strong> Under <strong>C.R.S. § 13-81-103</strong>, the statute of limitations is tolled while the injured person is under 18 or legally disabled.</li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified Colorado legal counsel to verify deadlines for their claim.`;
  }

  if (stateName === "Maryland") {
    return `In Maryland, car accident civil claims and governmental notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (3 Years):</strong> Under <strong>Md. Courts & Judicial Proceedings § 5-101</strong>, a civil action at law shall be filed within <strong>3 years</strong> from the date it accrues (typically the date of the crash).</li>
      <li><strong>Property Damage Lawsuits (3 Years):</strong> Same 3-year statute under <strong>Md. Courts & Judicial Proceedings § 5-101</strong> for vehicle damage claims.</li>
      <li><strong>Wrongful Death Lawsuits (3 Years):</strong> Under <strong>Md. Courts & Judicial Proceedings § 3-904</strong>, wrongful death actions must be filed within <strong>3 years</strong> of the date of death.</li>
      <li><strong>State Government Tort Claims (1-Year Notice / $400k Cap):</strong> Under the <strong>Maryland Tort Claims Act (Md. State Government § 12-106)</strong>, a written claim must be submitted to the <strong>State Treasurer or designee</strong> within <strong>1 year</strong> after the injury. The claim is denied or 1 year passes; suit must be filed within <strong>3 years</strong> of accrual. State liability capped at <strong>$400,000 per claimant</strong> (<strong>Md. State Government § 12-104</strong>).</li>
      <li><strong>Local Government Claims (1-Year Notice / $400k Cap):</strong> Under the <strong>Local Government Tort Claims Act (Md. Courts & Judicial Proceedings § 5-304)</strong>, notice must be given within <strong>1 year</strong> after the injury (extended from 180 days effective Oct 1, 2015 per Ch. 131). Notice to county commissioners/council or county attorney. Local government liability capped at <strong>$400,000 per individual claim / $800,000 per total claims</strong> from same occurrence (<strong>Md. Courts & Judicial Proceedings § 5-303</strong>).</li>
      <li><strong>Tolling for Minors/Disability:</strong> Under <strong>Md. Courts & Judicial Proceedings § 5-201</strong>, the statute of limitations is tolled while the injured person is under 18 or mentally incompetent.</li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified Maryland legal counsel to verify deadlines for their claim.`;
  }

  if (stateName === "Louisiana") {
    return `In Louisiana, car accident civil claims are governed by specific statutory deadlines that have recently changed:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (2 Years — Effective July 1, 2024):</strong> Under <strong>La. Civ. Code Art. 3493.11</strong> (enacted by <strong>Acts 2024, No. 423</strong> effective <strong>July 1, 2024</strong>), delictual (tort) actions are subject to a liberative prescription of <strong>2 years</strong>. This prescription commences from the day injury or damage is sustained. <strong>Prior law (old Art. 3492) provided only 1 year</strong> — the shortest in the nation. The 2-year period applies prospectively to claims arising on or after July 1, 2024.</li>
      <li><strong>Property Damage Lawsuits (2 Years):</strong> Under <strong>La. Civ. Code Art. 3493.12</strong>, damage to immovable property has a <strong>2-year</strong> prescription commencing from the day the owner acquired or should have acquired knowledge of the damage.</li>
      <li><strong>Wrongful Death Lawsuits (1 Year):</strong> Under <strong>La. Civ. Code Art. 2315.2</strong>, wrongful death actions must be filed within <strong>1 year</strong> of the date of death. This 1-year period was not changed by the 2024 reforms.</li>
      <li><strong>Crime of Violence Exception:</strong> Under <strong>La. Civ. Code Art. 3493.10</strong>, delictual actions for damages arising from a crime of violence (except sexual assault) have a <strong>2-year</strong> prescriptive period. Sexual assault claims have a <strong>3-year</strong> period.</li>
      <li><strong>Tolling for Minors/Interdicts:</strong> The prescription does <strong>not run against minors or interdicts</strong> in actions involving permanent disability brought under the Louisiana Products Liability Act (<strong>La. Civ. Code Art. 3493.11</strong>).</li>
      <li><strong>No Separate Government Notice Statute:</strong> Claims against state/local entities follow the same 2-year prescriptive period; no separate pre-suit notice period is required (though La. R.S. 13:5107 provides procedures for suits against public entities).</li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified Louisiana legal counsel to verify deadlines for their claim.`;
  }

  if (stateName === "Arizona") {
    return `In Arizona, car accident civil claims and governmental notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (2 Years):</strong> Under <strong>A.R.S. § 12-542</strong>, actions for injuries to the person (including car accidents) must be filed within <strong>2 years</strong> after the cause of action accrues (typically the date of the crash).</li>
      <li><strong>Property Damage Lawsuits (2 Years):</strong> Under <strong>A.R.S. § 12-542</strong>, actions for injury to property (vehicle damage) must also be filed within <strong>2 years</strong> after the cause of action accrues.</li>
      <li><strong>Wrongful Death Lawsuits (2 Years):</strong> Under <strong>A.R.S. § 12-542</strong>, wrongful death actions must be filed within <strong>2 years</strong> of the date of death.</li>
      <li><strong>Government Entity Claims (180-Day Notice / 1-Year SOL):</strong> Under <strong>A.R.S. § 12-821.01</strong>, a claim against a public entity or public employee must be filed with the person authorized to accept service within <strong>180 days</strong> after the cause of action accrues. Claims are deemed denied 60 days after filing unless expressly denied earlier (<strong>A.R.S. § 12-821.01(E)</strong>). The statute of limitations for suits against public entities is <strong>1 year</strong> (<strong>A.R.S. § 12-821</strong>). Notice to the State must be filed with the Attorney General; notice to local entities filed with the authorized person per Arizona Rules of Civil Procedure 4.1.</li>
      <li><strong>Tolling for Minors/Disability:</strong> Under <strong>A.R.S. § 12-821.01(D)</strong>, minors and incompetent persons must file notice of claim within <strong>180 days after the disability ceases</strong> (e.g., after turning 18).</li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified Arizona legal counsel to verify deadlines for their claim.`;
  }

  if (stateName === "Idaho") {
    return `In Idaho, car accident civil claims and governmental notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (2 Years):</strong> Under <strong>Idaho Code § 5-219(4)</strong>, actions for personal injuries (including car accidents) must be filed within <strong>2 years</strong> after the cause of action accrues (typically the date of the crash).</li>
      <li><strong>Property Damage Lawsuits (3 Years):</strong> Under <strong>Idaho Code § 5-218</strong>, actions for injury to personal property (vehicle damage) must be filed within <strong>3 years</strong> after the cause of action accrues.</li>
      <li><strong>Wrongful Death Lawsuits (2 Years):</strong> Under <strong>Idaho Code § 5-311</strong>, wrongful death actions must be filed within <strong>2 years</strong> of the date of death.</li>
      <li><strong>State Government Claims (Idaho Tort Claims Act):</strong> Under <strong>Idaho Code § 6-905</strong>, a claim against the State or its employee must be filed with the <strong>Secretary of State</strong> within <strong>180 days</strong> after the claim arose or reasonably should have been discovered. Suit must be filed within <strong>2 years</strong> (<strong>Idaho Code § 6-911</strong>).</li>
      <li><strong>Local Government Claims (Idaho Tort Claims Act):</strong> Under <strong>Idaho Code § 6-906</strong>, a claim against a political subdivision (city, county) or its employee must be filed with the <strong>clerk or secretary of the political subdivision</strong> within <strong>180 days</strong> after the claim arose or reasonably should have been discovered. Suit must be filed within <strong>2 years</strong> (<strong>Idaho Code § 6-911</strong>).</li>
      <li><strong>Tolling for Minors:</strong> Under <strong>Idaho Code § 5-230</strong>, the statute of limitations is tolled for minors until the earlier of <strong>6 years after the injury</strong> or the <strong>minor's 18th birthday</strong>. Under <strong>Idaho Code § 6-906A</strong>, minors have 180 days after turning 18 to file a tort claim against a governmental entity.</li>
      <li><strong>Tolling for Defendant Absent from State:</strong> Under <strong>Idaho Code § 5-229</strong>, the limitations period is tolled while the defendant is absent from Idaho, up to 6 years after the injury or when the defendant returns.</li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified Illinois legal counsel to verify deadlines for their claim.`;
  }

  if (stateName === "Hawaii") {
    return `In Hawaii, car accident civil claims and governmental notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (2 Years):</strong> Under <strong>HRS § 657-7</strong>, actions for damage to persons or property must be filed within <strong>2 years</strong> after the cause of action accrues (typically the date of the crash).</li>
      <li><strong>Property Damage Lawsuits (2 Years):</strong> Same 2-year statute under <strong>HRS § 657-7</strong> for vehicle damage claims.</li>
      <li><strong>Wrongful Death Lawsuits (2 Years):</strong> Under <strong>HRS § 663-3</strong>, wrongful death actions must be filed within <strong>2 years</strong> of the date of death.</li>
      <li><strong>State Government Claims (State Tort Liability Act):</strong> Under <strong>HRS § 662-4</strong>, a tort claim against the State must be filed within <strong>2 years</strong> after the claim accrues. Medical tort claims follow <strong>HRS § 657-7.3</strong>. No separate pre-suit notice statute for the State; the 2-year limitation is the prerequisite.</li>
      <li><strong>County/Municipal Claims:</strong> Under <strong>HRS § 46-72</strong>, claims against a county require written notice to the county clerk/council chair within <strong>2 years</strong> after the injury accrues (the 2006 six-month limit was held unconstitutional in <em>Cox v. City & County of Honolulu</em>, 115 H. 1 (2007)). The same 2-year SOL applies.</li>
      <li><strong>Insurance Contract Claims:</strong> Under <strong>HRS § 431:10C-315</strong>, suits on motor vehicle insurance contracts must be brought within <strong>2 years</strong> of the accident, last payment of benefits, or final arbitration/judgment.</li>
      <li><strong>Tolling for Minors/Disability:</strong> Under <strong>HRS § 657-13</strong>, the statute of limitations is tolled during minority, insanity, or imprisonment.</li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified Hawaii legal counsel to verify deadlines for their claim.`;
  }

  if (stateName === "Washington") {
    return `In Washington, car accident civil claims and governmental notices are governed by specific statutory deadlines:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Personal Injury Lawsuits (3 Years):</strong> Under <strong>RCW 4.16.080(2)</strong>, actions for injuries to the person or rights of another (including car accidents) must be filed within <strong>3 years</strong> after the cause of action accrues (typically the date of the crash).</li>
      <li><strong>Property Damage Lawsuits (3 Years):</strong> Under <strong>RCW 4.16.080(2)</strong>, actions for taking, detaining, or injuring personal property (vehicle damage) must be filed within <strong>3 years</strong> after the cause of action accrues.</li>
      <li><strong>Wrongful Death Lawsuits (3 Years):</strong> Under <strong>RCW 4.16.080(2)</strong>, actions for injury to the person resulting in death must be filed within <strong>3 years</strong> of the date of death.</li>
      <li><strong>State Government Claims (Standard Tort Claim / 120-Day Notice):</strong> Under <strong>RCW 4.92.100</strong> and <strong>RCW 4.92.110</strong>, all tort claims against the State must be presented to the <strong>Office of Risk Management</strong> on the standard tort claim form. No suit may be commenced until <strong>60 calendar days</strong> have elapsed after presentment (<strong>RCW 4.92.110</strong>). The applicable statute of limitations is tolled during this 60-day period. Claims must be filed within the standard 3-year SOL (<strong>RCW 4.16.080</strong>).</li>
      <li><strong>Local Government Claims:</strong> Under <strong>RCW 4.96.020</strong>, claims against local entities (cities, counties) require presentment to the appropriate local authority. No suit may be commenced until <strong>60 calendar days</strong> have elapsed after presentment. The same 3-year SOL applies.</li>
      <li><strong>Tolling for Minors/Disability:</strong> Under <strong>RCW 4.16.190</strong>, the statute of limitations is tolled for minors and persons under disability.</li>
      <li><strong>Defendant Absent from State:</strong> Under <strong>RCW 4.16.180</strong>, the limitations period is tolled while the defendant is outside Washington.</li>
    </ul>
    Applicable deadlines and tolling exceptions depend on the specific facts of your collision. Claimants should consult qualified Washington legal counsel to verify deadlines for their claim.`;
  }

  return `To preserve your legal right to seek recovery in ${stateName}, you must file a personal injury lawsuit within a strict time frame. The standard statute of limitations for car accident claims is <strong>${statuteOfLimitations} years</strong> from the date of the collision. If you let this deadline expire without filing your civil complaint, you lose your right to sue permanently. Furthermore, if your accident involved a government vehicle or municipal entity (such as a city bus or state vehicle), you must file a formal administrative notice of claim much sooner, typically within <strong>${govDeadline}</strong> of the incident. This notice is a mandatory prerequisite to suing a government agency.`;
}

export function generateDamageCapContent(
  stateName: string,
  cap: number | null,
  damageCapExplanation: string | null
): string {
  if (stateName === "California") {
    return `Under the California Civil Code (<strong>§ 1714</strong>) and landmark California Supreme Court precedent (<em>Li v. Yellow Cab Co.</em> (1975) 13 Cal.3d 804), California imposes no statutory dollar caps on general non-economic damages (pain and suffering) for standard passenger vehicle accident claims against private motorists. However, recovery is governed by key statutory and evidentiary rules:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Proposition 213 Non-Economic Restrictions (Cal. Civ. Code § 3333.4):</strong> Under Civil Code § 3333.4, drivers who are uninsured at the time of the crash (or drivers convicted of DUI in connection with the accident) are statutorily barred from recovering non-economic pain and suffering damages. Prop 213 does <em>not</em> bar recovery for out-of-pocket economic losses (medical bills, wage loss), nor does it restrict non-economic recovery for injured passengers who do not own the uninsured vehicle.</li>
      <li><strong>Medical Expense Valuation under <em>Howell</em>:</strong> Under <em>Howell v. Hamilton Meats & Provisions, Inc.</em> (2011) 52 Cal.4th 541, recoverable medical economic damages are limited to the amounts actually paid by health insurance or accepted by medical providers as payment in full, rather than gross itemized billings.</li>
      <li><strong>Pure Comparative Negligence:</strong> An injured party's total recoverable damages are reduced in direct proportion to their percentage of fault.</li>
    </ul>`;
  }

  if (stateName === "Georgia") {
    return `For standard passenger vehicle car accident claims against private motorists, Georgia law does <strong>not</strong> impose statutory dollar caps on general non-economic damages, which encompass pain and suffering, physical impairment, mental anguish, and loss of enjoyment of life. Determining non-economic damages is a core fact-finding function protected under the right to trial by jury in Article I, Section I, Paragraph XI of the Georgia Constitution. In <em>Atlanta Oculoplastic Surgery, P.C. v. Nestlehutt</em>, 286 Ga. 731, 691 S.E.2d 218 (2010), the Supreme Court of Georgia struck down legislative caps on non-economic damages in medical malpractice cases (former O.C.G.A. § 51-13-1) on constitutional right-to-jury grounds; standard car accident claims against private motorists were never subject to statutory non-economic damages caps. Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (stateName === "Michigan") {
    return `For third-party motor vehicle claims in Michigan, there are no statutory dollar caps on noneconomic damages (pain and suffering). However, under <strong>MCL § 500.3135(1) & (5)</strong>, recovery for pain and suffering is restricted by a strict statutory verbal threshold. To recover noneconomic damages from an at-fault driver, an injured victim must establish a <strong>"serious impairment of body function,"</strong> defined by a 3-part test:
    <ol class="list-decimal pl-5 space-y-1 my-2">
      <li><strong>Objectively Manifested:</strong> The impairment must be observable or perceivable from actual symptoms by a medical professional (verified via clinical testing, MRIs, X-rays, or physician findings).</li>
      <li><strong>Important Body Function:</strong> The impairment must involve a body function of great value, significance, or consequence to the specific individual.</li>
      <li><strong>Affects General Ability to Lead Normal Life:</strong> The impairment must influence the person's capacity to live in their normal, pre-accident manner.</li>
    </ol>
    Pain and suffering multipliers are not established by statute; general damages are evaluated on a case-by-case basis only after this statutory threshold is satisfied.`;
  }

  if (stateName === "Missouri") {
    return `Under Missouri law, there are no statutory caps or legislative limits on general non-economic damages (pain and suffering) for standard passenger vehicle personal injury claims. Under the Missouri Constitution (Art. I, § 22) and Missouri Supreme Court precedent (such as <em>Watts v. Lester E. Cox Medical Centers</em>), determining non-economic damages is a constitutional jury function. Non-economic loss is evaluated based on severity of injury, treatment history, and impact on daily living. Illustrative multipliers are tools for calculation models rather than statutory mandates.`;
  }

  if (stateName === "New Hampshire") {
    return `Under New Hampshire law, there are no statutory caps or legislative limits on general non-economic damages (pain and suffering) for standard passenger vehicle personal injury claims. Following landmark decisions by the New Hampshire Supreme Court (such as <em>Carson v. Maurer</em> and <em>Brannigan v. Usitalo</em>), statutory damage caps on personal injury torts were declared unconstitutional. Non-economic damages are evaluated based on injury severity, diagnostic evidence, medical treatment history, and impact on daily living. Illustrative calculation multipliers serve as modeling tools rather than statutory rules.`;
  }

  if (stateName === "Kansas") {
    return `Kansas enacted a statutory cap on non-economic damages (pain and suffering) under <strong>K.S.A. § 60-19a02</strong>, set at <strong>$350,000</strong> for causes of action accruing on or after July 1, 2022. However, the Kansas Supreme Court held this cap <strong>facially unconstitutional</strong> under Section 5 of the Kansas Constitution Bill of Rights in <em>Hilburn v. Enerpipe Ltd.</em>, 309 Kan. 1127, 442 P.3d 509 (2019). The Court ruled that the cap intrudes on the jury's constitutional determination of compensation owed to personal injury plaintiffs. As a result, the statutory cap is <strong>unenforceable for ordinary personal injury claims, including motor vehicle accidents</strong>. The statute remains published but has no operative effect. Medical malpractice and wrongful death actions are governed by separate statutory frameworks (K.S.A. § 60-3407 and § 60-1903).`;
  }

  if (stateName === "Oklahoma") {
    return `Under Oklahoma law, there are no statutory caps or legislative limits on general non-economic damages (pain and suffering) for standard passenger vehicle personal injury claims. In <em>Beason v. I.E. Miller Services, Inc.</em> (2019 OK 28), the Oklahoma Supreme Court declared the statutory non-economic damages cap (23 O.S. § 61.2) unconstitutional. Non-economic damages are evaluated based on injury severity, treatment duration, diagnostic proof, and lifestyle impact. Multipliers used in software calculators serve as educational modeling tools rather than legal rules.`;
  }

  if (stateName === "Pennsylvania") {
    return `Under the Pennsylvania Constitution (<strong>Art. III, § 18</strong>), the General Assembly is prohibited from limiting the amount of damages recovered for injuries resulting in death or for injuries to person or property in claims against private individuals. For claims against private motorists, Pennsylvania imposes no statutory dollar caps on economic or non-economic damages. However, for policyholders who selected Limited Tort, non-economic damages (pain and suffering) are barred unless the injury satisfies the <strong>75 Pa.C.S. § 1702</strong> "serious injury" threshold (death, serious impairment of body function, or permanent serious disfigurement) or a § 1705 statutory exception. Statutory damages caps do apply to government defendants ($250,000 per occurrence for state Commonwealth entities under 42 Pa.C.S. § 8528, and $500,000 total aggregate limit for local political subdivisions under 42 Pa.C.S. § 8553). Mathematical multipliers in software calculators serve as educational modeling tools rather than legal formulas or statutory guarantees.`;
  }

  if (stateName === "Texas") {
    return `Under the Texas Constitution (Art. I, § 13) and Texas Civil Practice and Remedies Code (<strong>Chapter 41</strong>), Texas imposes no statutory dollar caps on general non-economic damages (pain and suffering) for standard personal injury claims against private motorists. However, recovery is subject to specific statutory frameworks and legal distinctions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Proportionate Responsibility (§ 33.001):</strong> Under Tex. Civ. Prac. & Rem. Code § 33.001, a claimant cannot recover damages if their percentage of responsibility is greater than 50% (51% bar). Under <strong>§ 33.013(a)</strong>, each defendant is liable only for the percentage of responsibility assigned to them, unless <strong>§ 33.013(b)</strong> applies: joint and several liability is imposed on a defendant only if their percentage of responsibility is greater than 50% (or for specific intentional criminal acts).</li>
      <li><strong>Government Entity Damage Caps (TTCA § 101.023):</strong> Unlike private-driver torts, claims against public entities under the Texas Tort Claims Act are subject to strict statutory liability caps:
        <ul class="list-disc pl-5 space-y-1 my-1">
          <li><strong>State Government:</strong> Capped at $250,000 per person and $500,000 per occurrence for bodily injury or death; $100,000 per occurrence for property damage (§ 101.023(a)).</li>
          <li><strong>Unit of Local Government:</strong> Capped at $100,000 per person and $300,000 per occurrence for bodily injury or death; $100,000 per occurrence for property damage (§ 101.023(b)), except as provided by subsection (c).</li>
          <li><strong>Municipality:</strong> Capped at $250,000 per person and $500,000 per occurrence for bodily injury or death; $100,000 per occurrence for property damage (§ 101.023(c)).</li>
          <li><strong>Emergency Service Organization:</strong> Capped at $100,000 per person and $300,000 per occurrence for bodily injury or death; $100,000 per occurrence for property damage (§ 101.023(d)), subject to the statutory exception.</li>
        </ul>
      </li>
      <li><strong>Medical Expense Valuation ("Paid vs. Incurred"):</strong> Under Tex. Civ. Prac. & Rem. Code <strong>§ 41.0105</strong>, recoverable medical expenses in court are limited to amounts actually paid or incurred by or on behalf of the claimant, rather than initial gross itemized billings.</li>
    </ul>`;
  }

  if (stateName === "Nevada") {
    return `For standard passenger vehicle car accident claims against private motorists, Nevada law does <strong>not</strong> impose statutory dollar caps on general non-economic damages (pain and suffering, emotional distress, loss of consortium, loss of enjoyment of life). This is confirmed by the absence of a general damages cap in the Nevada Revised Statutes for ordinary negligence claims. Key distinctions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Medical Malpractice Only:</strong> Under <strong>NRS 41A.035</strong>, non-economic damages in professional negligence actions against healthcare providers are capped (e.g., $590,000 for 2026, increasing annually). This cap <em>does not apply</em> to motor vehicle accident claims.</li>
      <li><strong>Government Claims:</strong> Under <strong>NRS 41.035</strong>, tort claims against the State or political subdivisions are capped at $200,000 (excluding interest), with no punitive damages allowed against public employees acting within scope.</li>
      <li><strong>Punitive Damages:</strong> Under <strong>NRS 42.005</strong>, punitive damages are capped at 3x compensatory damages (if compensatory ≥ $100,000) or $300,000 (if less), with exceptions for DUI drivers (NRS 42.010), defective products, and toxic exposure where no cap applies.</li>
    </ul>
    Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (stateName === "Florida") {
    return `For standard passenger vehicle car accident claims against private motorists, Florida law does <strong>not</strong> impose statutory dollar caps on general non-economic damages (pain and suffering, mental anguish, loss of enjoyment of life). This is confirmed by the absence of a general damages cap in the Florida Statutes for ordinary negligence claims. Key distinctions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Medical Malpractice:</strong> Under <strong>F.S. § 766.118</strong>, non-economic damages in medical negligence actions were previously capped but the Florida Supreme Court struck down caps in <em>North Broward Hospital District v. Kalitan</em>, 219 So. 3d 49 (Fla. 2017). No current cap.</li>
      <li><strong>Government Claims:</strong> Under <strong>F.S. § 768.28(5)</strong>, tort claims against the state or its subdivisions are capped at <strong>$200,000 per person / $300,000 per incident</strong>; no punitive damages allowed.</li>
      <li><strong>Punitive Damages:</strong> Under <strong>F.S. § 768.73</strong>, punitive damages are capped at <strong>3x compensatory or $500,000</strong> (whichever is greater), with exceptions for intentional misconduct, DUI, and certain statutory violations where no cap applies.</li>
      <li><strong>No Punitive Against Auto Insurer Over Limits:</strong> Under <strong>F.S. § 627.737(4)</strong>, no punitive damages may be awarded against an automobile liability insurer for damages in excess of its policy limits.</li>
    </ul>
    Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (stateName === "North Carolina") {
    return `For standard passenger vehicle car accident claims against private motorists, North Carolina law does <strong>not</strong> impose statutory dollar caps on general non-economic damages (pain and suffering, emotional distress, loss of consortium, loss of enjoyment of life). This is confirmed by the absence of a general damages cap in the North Carolina General Statutes for ordinary negligence claims. Key distinctions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Medical Malpractice:</strong> Under <strong>G.S. § 90-21.19</strong>, non-economic damages in medical malpractice actions are capped at <strong>$562,338 (2024)</strong>, adjusted annually for inflation. This cap <em>does not apply</em> to motor vehicle accident claims.</li>
      <li><strong>Government Claims (State):</strong> Under <strong>G.S. § 143-299.2</strong>, tort claims against the State are capped at <strong>$150,000 per claimant</strong> arising from a single occurrence; excess paid from State Excess Liability Fund (G.S. § 143-299.4). Contributory negligence is a complete defense (G.S. § 143-291).</li>
      <li><strong>Government Claims (Local):</strong> Local government liability is generally limited by statute and available insurance; no single statewide cap, but immunity defenses apply.</li>
      <li><strong>Punitive Damages:</strong> Under <strong>G.S. § 1D-25</strong>, punitive damages are capped at <strong>3x compensatory damages or $250,000</strong> (whichever is greater), with exceptions for DUI (G.S. § 1D-20) and certain intentional torts.</li>
    </ul>
    Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (stateName === "Virginia") {
    return `For standard passenger vehicle car accident claims against private motorists, Virginia law does <strong>not</strong> impose statutory dollar caps on general non-economic damages (pain and suffering, emotional distress, loss of consortium, loss of enjoyment of life). This is confirmed by the absence of a general damages cap in the Code of Virginia for ordinary negligence claims. Key distinctions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Medical Malpractice:</strong> Under <strong>Va. Code § 8.01-581.15</strong>, total damages (economic + non-economic) in medical malpractice actions are capped (e.g., <strong>$2.6 million in 2024</strong>, increasing annually). This cap <em>does not apply</em> to motor vehicle accident claims.</li>
      <li><strong>Government Claims (State):</strong> Under <strong>Va. Code § 8.01-195.3</strong>, tort claims against the Commonwealth are capped at <strong>$100,000 per claimant</strong> (or policy limits if greater); no punitive damages; no pre-judgment interest.</li>
      <li><strong>Government Claims (Local):</strong> Local government liability is generally limited by statute and available insurance; no single statewide cap, but sovereign immunity defenses apply.</li>
      <li><strong>Punitive Damages:</strong> Under <strong>Va. Code § 8.01-38.1</strong>, punitive damages are capped at <strong>$350,000</strong>.</li>
      <li><strong>No Comparative Fault — Pure Contributory Negligence:</strong> Virginia follows the <strong>pure contributory negligence doctrine</strong> (common law; <strong>Va. Code § 8.01-58</strong> applies only to railroad employee actions). Any fault by the plaintiff (even 1%) completely bars recovery. This is the most critical "cap" — a total bar to recovery.</li>
    </ul>
    Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (stateName === "Tennessee") {
    return `Tennessee imposes statutory caps on non-economic damages (pain and suffering, emotional distress, loss of consortium, loss of enjoyment of life) under the <strong>Tennessee Civil Justice Act of 2011 (T.C.A. § 29-39-101 et seq.)</strong>:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Standard Cap:</strong> <strong>$750,000 per injured plaintiff</strong> for non-economic damages in all civil actions (<strong>T.C.A. § 29-39-102(a)(2), (b)</strong>). This aggregate includes pain and suffering, loss of consortium, and derivative claims by spouse/children.</li>
      <li><strong>Catastrophic Injury Cap:</strong> <strong>$1,000,000 per injured plaintiff</strong> if the injury is "catastrophic in nature" (<strong>T.C.A. § 29-39-102(c)</strong>), defined as: (1) spinal cord injury resulting in paraplegia/quadriplegia; (2) amputation of two hands, two feet, or one of each; (3) third-degree burns over 40%+ of body or face; or (4) wrongful death of a parent leaving surviving minor children. Requires special verdict by trier of fact (<strong>T.C.A. § 29-39-103</strong>).</li>
      <li><strong>Medical Malpractice:</strong> Same caps apply (<strong>T.C.A. § 29-39-102(b)</strong>). Health care liability actions also subject to $750,000/$1M caps.</li>
      <li><strong>Government Claims (State):</strong> Under <strong>T.C.A. § 9-8-307</strong>, total damages (economic + non-economic) against the State capped at <strong>$300,000 per claimant / $1,000,000 per occurrence</strong>. No punitive damages.</li>
      <li><strong>Government Claims (Local):</strong> Under <strong>T.C.A. § 29-20-403</strong>, total damages against local governments capped at <strong>$300,000 per person / $1,000,000 per occurrence</strong>. No punitive damages.</li>
      <li><strong>Punitive Damages:</strong> Under <strong>T.C.A. § 29-39-104</strong>, punitive damages capped at <strong>2x compensatory damages or $500,000</strong> (whichever is greater), with exceptions for intentional fraud, DUI, and certain felonies where no cap applies.</li>
      <li><strong>50% Bar Rule:</strong> Under <strong>T.C.A. § 29-11-139</strong>, if plaintiff's fault is 50% or greater, <strong>recovery is completely barred ($0)</strong> — this acts as the most severe "cap" of all.</li>
    </ul>
    Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (stateName === "Colorado") {
    return `Colorado imposes statutory caps on non-economic damages (pain and suffering, emotional distress, loss of consortium, loss of enjoyment of life) under the <strong>Colorado Revised Statutes § 13-21-102.5</strong>:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Standard Cap (General Civil Actions):</strong> <strong>$642,180</strong> for claims accruing on or after January 1, 2024 (adjusted for inflation per C.R.S. § 13-21-102.5(3)(c)(III)). The court may increase this to a maximum of <strong>$1,284,370</strong> upon proof by <strong>clear and convincing evidence</strong> of justification.</li>
      <li><strong>Medical Malpractice:</strong> Separate cap under <strong>C.R.S. § 13-64-302</strong> (<strong>$1,000,000 total</strong>, with $300,000 max for non-economic).</li>
      <li><strong>Wrongful Death:</strong> Under <strong>C.R.S. § 13-21-203</strong>, non-economic damages capped at <strong>$598,350</strong> (adjusted for inflation), with solatium of <strong>$135,990</strong> for grief/loss of companionship (C.R.S. § 13-21-203.5). No clear-and-convincing increase for wrongful death.</li>
      <li><strong>Government Claims (State/Local):</strong> Under <strong>C.R.S. § 24-10-114</strong>, liability capped at <strong>$424,000 per person / $1,145,000 per occurrence</strong> (adjusted for inflation). No punitive damages against government.</li>
      <li><strong>Punitive (Exemplary) Damages:</strong> Under <strong>C.R.S. § 13-21-102</strong>, punitive damages capped at the amount of <strong>actual (compensatory) damages awarded</strong>; court may increase up to 3x actual damages for fraud, malice, or willful/wanton conduct. <strong>Not subject to reduction by comparative negligence</strong> (C.R.S. § 13-21-111.5).</li>
      <li><strong>50% Bar Rule:</strong> Under <strong>C.R.S. § 13-21-111</strong>, if plaintiff's fault is 50% or greater, <strong>recovery is completely barred ($0)</strong> — this acts as the most severe "cap" of all.</li>
    </ul>
    <em>Note: Caps are adjusted for inflation every two years (January 1) based on the Denver-Aurora-Lakewood CPI per C.R.S. § 13-21-102.5(3)(c)(III) and § 13-21-203.7.</em>
    Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (stateName === "Maryland") {
    return `Maryland imposes statutory caps on non-economic damages (pain and suffering, emotional distress, loss of consortium, loss of enjoyment of life) under <strong>Md. Courts & Judicial Proceedings § 11-108</strong>:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Standard Cap (Personal Injury):</strong> <strong>$935,000</strong> (as of October 1, 2024) for claims accruing on or after October 1, 1994. The cap increases by <strong>$15,000 each year on October 1</strong> (<strong>Md. Courts & Judicial Proceedings § 11-108(b)(2)(ii)</strong>). This is an aggregate cap per plaintiff for all non-economic damages.</li>
      <li><strong>Wrongful Death Cap:</strong> <strong>150% of the standard cap</strong> ($1,402,500 as of Oct 1, 2024) for two or more beneficiaries, shared among all beneficiaries (<strong>Md. Courts & Judicial Proceedings § 11-108(b)(3)(ii)</strong>). For a single beneficiary, the standard cap applies ($935,000).</li>
      <li><strong>Survival Action Cap:</strong> The standard cap ($935,000) applies separately to a survival action (estate claim), allowing combined recovery of up to <strong>$2,337,500</strong> in wrongful death + survival (<strong>Md. Courts & Judicial Proceedings § 11-108(b)(3)(iii)</strong>).</li>
      <li><strong>Medical Malpractice:</strong> Separate, lower cap under <strong>Md. Courts & Judicial Proceedings § 3-2A-09</strong> ($875,000 in 2024, increases $15,000/year).</li>
      <li><strong>Government Claims (State):</strong> Under <strong>Md. State Government § 12-104</strong>, total damages capped at <strong>$400,000 per claimant</strong> against the State.</li>
      <li><strong>Government Claims (Local):</strong> Under <strong>Md. Courts & Judicial Proceedings § 5-303</strong>, liability capped at <strong>$400,000 per individual claim / $800,000 per occurrence</strong>.</li>
      <li><strong>Punitive Damages:</strong> <strong>No statutory cap</strong> on punitive damages in Maryland; available for actual malice, fraud, or evil intent.</li>
      <li><strong>Pure Contributory Negligence — The Ultimate "Cap":</strong> Under Maryland common law (affirmed in <em>Coleman v. Soccer Association of Columbia</em>, 432 Md. 679 (2013)), if plaintiff is <strong>even 1% at fault, recovery is completely barred ($0)</strong> — this is the most severe limitation of all.</li>
    </ul>
    <em>Note: The § 11-108 cap was enacted in 1986 at $350,000, reset to $500,000 in 1994 with $15,000 annual escalator. As of Oct 1, 2024, the cap is $935,000; Oct 1, 2025 it will be $950,000.</em>
    Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (stateName === "Louisiana") {
    return `For standard passenger vehicle car accident claims against private motorists, Louisiana law does <strong>not</strong> impose statutory dollar caps on general non-economic damages (pain and suffering, emotional distress, loss of consortium, loss of enjoyment of life). This is confirmed by the absence of a general damages cap in the Louisiana Civil Code for ordinary negligence claims. Key distinctions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Medical Malpractice:</strong> Under <strong>La. R.S. 40:1231.2</strong>, total damages (economic + non-economic) in medical malpractice actions are capped at <strong>$500,000</strong> (excluding future medical expenses and related benefits). This cap <em>does not apply</em> to motor vehicle accident claims.</li>
      <li><strong>Government Claims:</strong> Under <strong>La. R.S. 13:5106</strong>, judgments against the state or political subdivisions are payable only from funds appropriated by the legislature; no single statewide statutory cap, but recovery is limited by legislative appropriation.</li>
      <li><strong>Punitive (Exemplary) Damages:</strong> Under <strong>La. Civ. Code Art. 2315.3</strong>, punitive damages are available only if authorized by statute (e.g., <strong>La. Civ. Code Art. 2315.4</strong> for DUI; <strong>La. R.S. 32:1471</strong> for intoxicated drivers; <strong>La. R.S. 51:1409</strong> for consumer fraud). No general statutory cap on punitive damages when authorized.</li>
      <li><strong>51% Bar Rule (Effective Jan 1, 2026):</strong> Under <strong>La. Civ. Code Art. 2323</strong> (as amended by <strong>Acts 2025, No. 15</strong> effective <strong>January 1, 2026</strong>), if plaintiff's fault is <strong>51% or greater, recovery is completely barred ($0)</strong>. If less than 51%, damages are reduced proportionally. <strong>Prior law (pre-2026) was pure comparative fault</strong> — plaintiff could recover even if 99% at fault. This 2025 Act changes Louisiana from pure to modified comparative fault with a 51% bar.</li>
    </ul>
    Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (stateName === "Arizona") {
    return `For standard passenger vehicle car accident claims against private motorists, Arizona law does <strong>not</strong> impose statutory dollar caps on general non-economic damages (pain and suffering, emotional distress, loss of consortium, loss of enjoyment of life). This is confirmed by the <strong>Arizona Constitution Article II, Section 31</strong>, which provides: <strong>"No law shall be enacted in this state limiting the amount of damages to be recovered for causing the death or injury of any person"</strong> (with a crime victim exception added by Proposition 114). Key distinctions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Constitutional Ban on Damage Caps:</strong> Arizona is one of the few states with a <strong>constitutional prohibition</strong> on legislative damage caps for personal injury and wrongful death. The Arizona Supreme Court has consistently struck down statutory caps as unconstitutional under this provision.</li>
      <li><strong>Medical Malpractice:</strong> The constitutional ban applies equally to medical malpractice — no caps on non-economic damages.</li>
      <li><strong>Government Claims:</strong> While the constitutional ban applies to state/local government claims, the <strong>180-day notice requirement (A.R.S. § 12-821.01)</strong> and <strong>1-year statute of limitations (A.R.S. § 12-821)</strong> are procedural prerequisites that must be strictly followed.</li>
      <li><strong>Punitive Damages:</strong> Under <strong>A.R.S. § 12-2501</strong>, punitive damages require <strong>clear and convincing evidence</strong> of an "evil mind" (actual malice, fraud, or willful/wanton conduct). No statutory cap on punitive damages when awarded.</li>
      <li><strong>Pure Comparative Negligence:</strong> Under <strong>A.R.S. § 12-2505</strong>, plaintiff's recovery is reduced by their fault percentage — even 99% fault allows recovery of 1% of damages. No contributory negligence bar.</li>
    </ul>
    Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (stateName === "Idaho") {
    return `Idaho imposes a statutory cap on non-economic damages (pain and suffering, emotional distress, loss of consortium, loss of enjoyment of life) under <strong>Idaho Code § 6-1603</strong> (Limitation on Noneconomic Damages):
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Base Cap ($250,000 — 2003):</strong> The cap was set at $250,000 by House Bill 92 (2003), effective July 1, 2004.</li>
      <li><strong>Annual Inflation Adjustment:</strong> Beginning July 1, 2004, and each July 1 thereafter, the cap increases or decreases by the <strong>percentage change in the average annual wage</strong> as computed by the <strong>Idaho Industrial Commission</strong> pursuant to <strong>Idaho Code § 72-409(2)</strong>.</li>
      <li><strong>Current Cap (July 1, 2025 – June 30, 2026):</strong> <strong>$509,013</strong> (per Idaho Industrial Commission calculation). As of July 1, 2026, the cap will be <strong>$538,425</strong>.</li>
      <li><strong>Aggregate Per Claimant:</strong> The cap applies to the <strong>sum of all non-economic damages</strong> sustained by a claimant, regardless of the number of defendants or actions filed (<strong>Idaho Code § 6-1603(2)</strong>).</li>
      <li><strong>Exceptions (No Cap):</strong> The cap does <strong>not apply</strong> to: (a) causes of action arising out of <strong>willful or reckless misconduct</strong>; (b) causes of action arising out of acts the trier of fact finds beyond a reasonable doubt would constitute a <strong>felony under state or federal law</strong> (<strong>Idaho Code § 6-1603(4)</strong>).</li>
      <li><strong>Jury Not Informed:</strong> If a case is tried to a jury, the jury <strong>shall not be informed</strong> of the limitation (<strong>Idaho Code § 6-1603(3)</strong>).</li>
      <li><strong>Medical Malpractice:</strong> Same cap applies (<strong>Idaho Code § 6-1603</strong>); no separate med mal cap.</li>
      <li><strong>Government Claims:</strong> Under <strong>Idaho Code § 6-918</strong>, total damages against a governmental entity are capped at <strong>$500,000 per claimant</strong> (no separate non-economic cap).</li>
      <li><strong>Punitive Damages:</strong> Not subject to the non-economic cap; require <strong>clear and convincing evidence</strong> of "oppression, fraud, wantonness, malice or reckless indifference" (<strong>Idaho Code § 6-1604</strong>). No statutory cap on punitive damages when awarded.</li>
      <li><strong>50% Bar Rule:</strong> Under <strong>Idaho Code § 6-801</strong>, if plaintiff's fault is 50% or greater (not less than defendant's), <strong>recovery is completely barred ($0)</strong> — this acts as the most severe "cap" of all.</li>
    </ul>
    <em>Note: The Idaho Industrial Commission publishes the adjusted cap annually. Effective July 1, 2025, the cap is $509,013; effective July 1, 2026, it will be $538,425.</em>
    Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (stateName === "Hawaii") {
    return `Hawaii imposes a statutory cap on pain and suffering damages under <strong>HRS § 663-8.7</strong> (Limitation on pain and suffering):
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>Pain and Suffering Cap:</strong> <strong>$375,000</strong> maximum award for pain and suffering damages as defined in <strong>HRS § 663-8.5</strong>. This cap has been in place since 1986 (Act 2) and was last affirmed in 1995 (Act 130).</li>
      <li><strong>Scope:</strong> The cap applies to <strong>pain and suffering</strong> as a subset of non-economic damages (HRS § 663-8.5). Other non-economic damages (mental anguish, disfigurement, loss of enjoyment of life, loss of consortium) are defined in HRS § 663-8.5 but the $375,000 cap is specifically for "pain and suffering."</li>
      <li><strong>Exceptions:</strong> The cap does <strong>not apply</strong> to tort actions enumerated in <strong>HRS § 663-10.9(2)</strong> (certain claims involving electric utilities and other specific actions).</li>
      <li><strong>Medical Malpractice:</strong> Separate provisions under <strong>HRS § 671-2</strong> govern medical tort claims; the $375,000 pain and suffering cap applies but additional procedural requirements exist.</li>
      <li><strong>Government Claims:</strong> Under <strong>HRS § 662-2</strong>, the State waives immunity but is not liable for pre-judgment interest or punitive damages. No separate damages cap for tort claims against the State under HRS § 662-4 (2-year SOL).</li>
      <li><strong>51% Bar Rule:</strong> Under <strong>HRS § 663-31</strong>, if plaintiff's negligence is <strong>greater than the defendant's (51% or higher)</strong>, <strong>recovery is completely barred ($0)</strong> — this acts as the most severe "cap" of all.</li>
    </ul>
    Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (stateName === "Washington") {
    return `For standard passenger vehicle car accident claims against private motorists, Washington law does <strong>not</strong> impose statutory dollar caps on general non-economic damages (pain and suffering, emotional distress, loss of consortium, loss of enjoyment of life). This is confirmed by the absence of a general damages cap in the Revised Code of Washington for ordinary negligence claims. Key distinctions:
    <ul class="list-disc pl-5 space-y-1 my-2">
      <li><strong>No Damage Caps:</strong> Washington has <strong>no statutory cap on non-economic damages</strong> for car accident claims. The Washington Supreme Court has struck down damage caps as unconstitutional under the state constitution's right to trial by jury (<strong>Sofie v. Fibreboard Corp.</strong>, 112 Wn.2d 636 (1989)).</li>
      <li><strong>Medical Malpractice:</strong> No statutory cap; the <strong>Sofie</strong> decision applies equally to medical malpractice.</li>
      <li><strong>Government Claims:</strong> No separate statutory damages cap for state or local government tort claims under RCW 4.92/4.96. Standard liability rules apply, subject to procedural requirements (claim presentment, 60-day waiting period).</li>
      <li><strong>Punitive Damages:</strong> <strong>Washington does not allow punitive damages</strong> in tort actions unless specifically authorized by statute (e.g., certain consumer protection claims under <strong>RCW 19.86</strong>). Common law punitive damages are not recognized.</li>
      <li><strong>Pure Comparative Negligence:</strong> Under <strong>RCW 4.22.005</strong>, plaintiff's recovery is reduced by their fault percentage — <strong>even 99% fault allows recovery of 1% of damages</strong>. No bar threshold.</li>
    </ul>
    Multipliers used in software calculators serve as educational modeling tools rather than statutory rules or legal guarantees.`;
  }

  if (cap !== null && damageCapExplanation) {
    return damageCapExplanation;
  }
  
  return `For standard passenger vehicle car accident claims, ${stateName} does not impose any statutory caps or legislative limits on general non-economic damages, which covers pain and suffering, emotional distress, loss of consortium, and reduced quality of life. The value of your pain and suffering compensation is evaluated based on the clinical severity of the injuries, the duration of your medical treatment, and the documented impact on your daily lifestyle. Juries and insurance adjusters use multipliers or daily rate estimations to value these subjective losses.`;
}

export function generateSummaryContent(
  stateName: string,
  explanation: string,
  majorCity: string,
  courtName: string
): string {
  return `${explanation} When negotiating an auto claim in ${stateName}, insurance adjusters will analyze police reports, scrutinize your treatment records, and calculate fault share. If you file a formal lawsuit in the ${courtName} (such as the court facility in ${majorCity}), having meticulous documentation (including diagnostic MRIs, doctor notes, and wage reports) is crucial to defend against adjusters trying to discount your claim value. An attorney can help compile this evidence to maximize your final payout.`;
}

export function generateSettlementExample(
  stateSlug: string,
  stateName: string,
  negligenceRule: string,
  damageCap: number | null,
  majorCity: string,
  courtName: string
): string {
  let explanation = "";
  
  if (stateSlug === "california") {
    explanation = `Let's look at an illustrative settlement calculation example in <strong>${majorCity}, California</strong> under state pure comparative fault rules:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses (Post-<em>Howell</em> Actual Costs):</strong> Medical treatment ($15,000 actual paid/accepted amount) and lost wages ($5,000) equal $20,000 in documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> Non-economic damages estimated at $37,500 using a 2.5x multiplier of actual medical expenses for severe <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Under Prop 213 (Cal. Civ. Code § 3333.4), this non-economic component requires the claimant to carry required insurance or be a qualified non-owner passenger.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = $57,500 gross total.</li>
      <li><strong>Pure Comparative Fault Adjustment (20% Fault):</strong> Under Cal. Civ. Code § 1714 and <em>Li v. Yellow Cab Co.</em>, if the claimant is found 20% responsible for the collision, the gross estimate is reduced by 20% (-$11,500), producing an Illustrative Calculated Estimate of <strong>$46,000</strong>.</li>
      <li><strong>Pure Comparative Fault Principle:</strong> Even if a driver is 80% responsible for a crash in California, state law permits recovering 20% of proven damages from another negligent driver.</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "georgia") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Georgia</strong> under state modified comparative fault and insurance rules:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses (Medical & Wages):</strong> Documented medical expenses ($15,000 past and reasonably expected treatment) and lost income ($5,000) equal $20,000 in total documented economic losses.</li>
      <li><strong>Property Damage Assumption:</strong> In this bodily injury illustration, property damage is assumed to be <strong>$0</strong> to isolate injury damages, whereas the calculator's detailed ledger form defaults to <strong>$6,500</strong> for vehicle repair or replacement.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Pain and suffering damages</a> are estimated at $37,500 using an illustrative 2.5x multiplier applied to medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Multipliers are educational modeling tools rather than statutory requirements.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = $57,500 gross total.</li>
      <li><strong>50% Modified Comparative Fault Adjustment (20% Fault):</strong> Under O.C.G.A. § 51-12-33, because the claimant's fault (20%) is strictly less than 50%, recovery is permitted. The gross estimate is reduced in direct proportion to the claimant's fault share by 20% (-$11,500), producing an Illustrative Calculated Estimate of <strong>$46,000</strong>.</li>
      <li><strong>50% Bar Rule:</strong> If the claimant were found 50% or more responsible for the collision (50% or higher), recovery would be completely barred under O.C.G.A. § 51-12-33(g) ($0).</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "michigan") {
    explanation = `Let's look at how a claim is evaluated in <strong>${majorCity}, Michigan</strong> under state No-Fault rules:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>First-Party PIP Recovery (Your Insurer):</strong> Pays 100% of allowable medical expenses up to your selected PIP choice level (e.g. $250,000 or Unlimited) plus 85% of lost wages for up to 3 years, regardless of fault.</li>
      <li><strong>Third-Party Tort Claim (At-Fault Driver):</strong> If medical bills exceed your PIP limit or if you suffer a qualifying <em>serious impairment of body function</em> under MCL § 500.3135, you may claim noneconomic pain and suffering from the at-fault driver's Bodily Injury policy ($250k/$500k default).</li>
      <li><strong>51% Modified Comparative Fault:</strong> If you are found 10% at fault for the crash, any third-party tort recovery is reduced by 10%. If you are 51% or more at fault, third-party noneconomic recovery is barred.</li>
      <li><strong>Michigan Mini-Tort ($3,000 Cap):</strong> Out-of-pocket damage to your motor vehicle (such as your collision deductible) can be claimed from the at-fault driver up to the statutory limit of <strong>$3,000</strong> under MCL § 500.3135(3)(e).</li>
    </ul>
    This illustrative framework demonstrates how First-Party PIP benefits operate alongside Third-Party tort claims in the ${courtName}.`;
    return explanation;
  }

  if (stateSlug === "missouri") {
    explanation = `Let's look at a localized settlement example in <strong>${majorCity}, Missouri</strong> under state comparative fault rules:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Medical treatment ($15,000) and lost income ($5,000) equal $20,000 in documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> General damages estimated at $37,500 based on injury severity and daily impact.</li>
      <li><strong>Gross Calculated Value:</strong> $20,000 + $37,500 = $57,500 gross total.</li>
      <li><strong>Pure Comparative Fault Adjustment (20% Fault):</strong> Under Missouri's pure comparative fault rule (<em>Gustafson v. Benda</em> & RSMo § 537.765), if the claimant is found 20% responsible, the payout is reduced by 20% (-$11,500), producing an estimated net settlement of <strong>$46,000</strong>.</li>
      <li><strong>Pure Comparative Fault Principle:</strong> Even if a driver is 80% responsible for a crash, Missouri law permits recovering 20% of their total proven damages from the other negligent party.</li>
    </ul>
    This illustrative framework models potential recovery when presenting a demand to an insurer or filing in the ${courtName}.`;
    return explanation;
  }

  if (stateSlug === "new-hampshire") {
    explanation = `Let's look at a localized settlement example in <strong>${majorCity}, New Hampshire</strong> under state comparative fault and financial responsibility rules:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Medical treatment ($15,000) and lost wages ($5,000) equal $20,000 in documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> General damages estimated at $37,500 (calculated at a 2.5x multiplier of medical bills).</li>
      <li><strong>Gross Calculated Value:</strong> $20,000 + $37,500 = $57,500 gross total.</li>
      <li><strong>51% Modified Comparative Fault Adjustment (20% Fault):</strong> Under NH RSA 507:7-d, because fault (20%) is 50% or less, the claimant can recover. The payout is reduced by 20% (-$11,500), resulting in an estimated net settlement of <strong>$46,000</strong>.</li>
      <li><strong>51% Bar Rule:</strong> If the claimant were found 51% or more at fault for the accident, recovery would be completely barred ($0).</li>
    </ul>
    This illustrative framework models potential recovery when presenting a claim to an insurer or filing in the ${courtName}.`;
    return explanation;
  }

  if (stateSlug === "oklahoma") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Oklahoma</strong> under state comparative fault rules:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Medical treatment ($15,000) and lost income ($5,000) equal $20,000 in documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Pain and suffering damages</a> estimated at $37,500 using a 2.5x multiplier of medical bills for severe <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>.</li>
      <li><strong>Gross Calculated Value:</strong> $20,000 + $37,500 = $57,500 gross total.</li>
      <li><strong>51% Modified Comparative Fault Adjustment (20% Fault):</strong> Under 23 O.S. § 13, because the claimant's fault (20%) is 50% or less, they remain eligible for recovery. The gross estimate is reduced by 20% (-$11,500), resulting in an Illustrative Calculated Estimate of <strong>$46,000</strong>.</li>
      <li><strong>51% Bar Rule:</strong> In a single-defendant crash, if the claimant's negligence is greater than the defendant's (51% or higher), recovery is completely barred ($0).</li>
    </ul>
    This illustrative framework models potential recovery when negotiating with an insurer or filing in the ${courtName}. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "pennsylvania") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Pennsylvania</strong> under state Choice No-Fault and comparative fault rules:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>First-Party Medical Benefits (75 Pa.C.S. § 1711):</strong> Your own insurer pays the first $5,000 in medical bills under mandatory PIP coverage regardless of who caused the crash.</li>
      <li><strong>Economic Losses:</strong> Documented medical treatment ($15,000) and lost wages ($5,000) equal $20,000 in total economic losses.</li>
      <li><strong>Pain and Suffering (Full Tort vs. Limited Tort):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Pain and suffering damages</a> are estimated at $37,500 using a 2.5x multiplier for severe <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Under Full Tort (or under Limited Tort if the injury meets the 75 Pa.C.S. § 1702 "serious injury" threshold or a § 1705 exception), non-economic damages are recoverable.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = $57,500 gross total.</li>
      <li><strong>51% Modified Comparative Fault Adjustment (20% Fault):</strong> Under 42 Pa.C.S. § 7102, because the claimant's fault (20%) is 50% or less, recovery is permitted. The gross estimate is reduced by 20% (-$11,500), producing an Illustrative Calculated Estimate of <strong>$46,000</strong>.</li>
      <li><strong>51% Bar Rule:</strong> If the claimant's negligence is 51% or greater, third-party recovery is completely barred ($0).</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "texas") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Texas</strong> under state proportionate responsibility rules:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses (Post-§ 41.0105 Paid Costs):</strong> Documented medical treatment ($15,000 actual paid/incurred amount) and lost income ($5,000) equal $20,000 in economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using an illustrative 2.5x multiplier of medical costs for severe <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = $57,500 gross total.</li>
      <li><strong>Proportionate Responsibility Adjustment (20% Fault):</strong> Under Tex. Civ. Prac. & Rem. Code § 33.001, because the claimant's fault (20%) is 50% or less, recovery is permitted. The gross estimate is reduced by 20% (-$11,500), producing an estimated amount after the hypothetical comparative-fault reduction of <strong>$46,000</strong>.</li>
      <li><strong>51% Bar Rule:</strong> If the claimant were found greater than 50% responsible (51% or higher), third-party recovery would be completely barred ($0).</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "nevada") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Nevada</strong> under state modified comparative fault rules:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Documented medical treatment ($15,000) and lost income ($5,000) equal $20,000 in total documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using an illustrative 2.5x multiplier of medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Multipliers are educational modeling tools rather than statutory requirements.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = $57,500 gross total.</li>
      <li><strong>51% Modified Comparative Fault Adjustment (20% Fault):</strong> Under NRS 41.141, because the claimant's fault (20%) is 50% or less (not greater than the defendant's negligence), recovery is permitted. The gross estimate is reduced by 20% (-$11,500), producing an Illustrative Calculated Estimate of <strong>$46,000</strong>.</li>
      <li><strong>51% Bar Rule:</strong> If the claimant's negligence is greater than the defendant's (51% or higher), recovery is completely barred ($0).</li>
      <li><strong>Several Liability (NRS 41.141(4)):</strong> In multi-defendant cases, each defendant is severally liable only for their percentage of negligence, except for strict liability, intentional torts, concerted acts, toxic spills, or product liability.</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "florida") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Florida</strong> under state no-fault and modified comparative fault rules:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>PIP Recovery (Your Insurer):</strong> Pays 80% of medical bills ($12,000 of $15,000) and 60% of lost wages ($3,000 of $5,000) = <strong>$15,000</strong> (subject to $10,000 PIP limit; assume $10,000 paid).</li>
      <li><strong>Economic Losses (Beyond PIP):</strong> Remaining 20% medical ($3,000) + 40% lost wages ($2,000) = <strong>$5,000</strong> out-of-pocket economic loss.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using a 2.5x multiplier of medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. <em>Requires meeting F.S. § 627.737 verbal threshold (permanent injury, significant scarring, or death).</em></li>
      <li><strong>Gross Calculated Target Value:</strong> $5,000 (out-of-pocket economic) + $37,500 (pain and suffering) = <strong>$42,500</strong> gross tort claim against at-fault driver.</li>
      <li><strong>51% Modified Comparative Fault Adjustment (20% Fault):</strong> Under F.S. § 768.81 (HB 837), because the claimant's fault (20%) is 50% or less, recovery is permitted. The tort claim is reduced by 20% (-$8,500), producing an Illustrative Calculated Estimate of <strong>$34,000</strong> from the at-fault driver.</li>
      <li><strong>Total Estimated Recovery:</strong> $10,000 (PIP) + $34,000 (tort) = <strong>$44,000</strong> combined.</li>
      <li><strong>51% Bar Rule:</strong> If the claimant's negligence exceeds the defendant's (51% or higher), tort recovery is completely barred ($0), though PIP benefits remain available.</li>
      <li><strong>Several Liability (F.S. § 768.81(3)):</strong> Each defendant is liable only for their percentage of fault; no joint and several liability for non-economic damages.</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "north-carolina") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, North Carolina</strong> under the state's strict pure contributory negligence rule:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Documented medical treatment ($15,000) and lost income ($5,000) equal <strong>$20,000</strong> in total documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using an illustrative 2.5x multiplier of medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Multipliers are educational modeling tools rather than statutory requirements.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = <strong>$57,500</strong> gross total.</li>
      <li><strong>Pure Contributory Negligence Adjustment (10% Fault):</strong> Under North Carolina's pure contributory negligence doctrine, <strong>any fault by the claimant (even 1%) completely bars recovery</strong>. Because the claimant bears 10% responsibility, the Illustrative Calculated Estimate is <strong>$0</strong> — no tort recovery permitted.</li>
      <li><strong>Zero-Fault Requirement:</strong> To recover <em>any</em> damages in North Carolina, the claimant must prove the at-fault driver was <strong>100% responsible</strong>. This makes exhaustive documentation (dashcam footage, witness statements, police reports) critically important.</li>
      <li><strong>UM/UIM Safety Net:</strong> If the at-fault driver is uninsured/underinsured, the claimant's own UM/UIM policy (mandatory under G.S. § 20-279.21) may provide coverage, but the <strong>same contributory negligence bar applies</strong> — the claimant must still prove 0% fault.</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "virginia") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Virginia</strong> under the state's strict pure contributory negligence rule:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Documented medical treatment ($15,000) and lost income ($5,000) equal <strong>$20,000</strong> in total documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using an illustrative 2.5x multiplier of medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Multipliers are educational modeling tools rather than statutory requirements.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = <strong>$57,500</strong> gross total.</li>
      <li><strong>Pure Contributory Negligence Adjustment (10% Fault):</strong> Under Virginia's pure contributory negligence doctrine, <strong>any fault by the claimant (even 1%) completely bars recovery</strong>. Because the claimant bears 10% responsibility, the Illustrative Calculated Estimate is <strong>$0</strong> — no tort recovery permitted.</li>
      <li><strong>Zero-Fault Requirement:</strong> To recover <em>any</em> damages in Virginia, the claimant must prove the at-fault driver was <strong>100% responsible</strong>. This makes exhaustive documentation (dashcam footage, witness statements, police reports) critically important.</li>
      <li><strong>Guest Statute Exception (Va. Code § 8.01-63):</strong> If the claimant was a <strong>guest passenger</strong> (no payment for the ride), they can only recover for <strong>gross negligence or intoxication</strong>, not simple negligence. Paying passengers are not subject to this limitation.</li>
      <li><strong>UM/UIM Safety Net:</strong> If the at-fault driver is uninsured/underinsured, the claimant's own UM/UIM policy (mandatory under Va. Code § 38.2-2206, matching liability limits) may provide coverage, but the <strong>same contributory negligence bar applies</strong> — the claimant must still prove 0% fault.</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "tennessee") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Tennessee</strong> under the state's 50% modified comparative negligence bar and statutory damage caps:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Documented medical treatment ($15,000) and lost income ($5,000) equal <strong>$20,000</strong> in total documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using an illustrative 2.5x multiplier of medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Multipliers are educational modeling tools rather than statutory requirements.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = <strong>$57,500</strong> gross total.</li>
      <li><strong>50% Modified Comparative Fault Adjustment (10% Fault):</strong> Under T.C.A. § 29-11-139, because the claimant's fault (10%) is less than 50%, recovery is permitted. The gross estimate is reduced by 10% (-$5,750), producing an Illustrative Calculated Estimate of <strong>$51,750</strong>.</li>
      <li><strong>Statutory Damage Cap Check:</strong> The non-economic portion ($37,500 × 0.9 = $33,750) is well below the <strong>$750,000 standard cap</strong> (T.C.A. § 29-39-102). If injuries were catastrophic (e.g., spinal cord injury), the cap would be <strong>$1,000,000</strong> (T.C.A. § 29-39-102(c)).</li>
      <li><strong>50% Bar Rule:</strong> If the claimant's negligence is 50% or greater, recovery is <strong>completely barred ($0)</strong> regardless of damages.</li>
      <li><strong>Ultra-Short Statute of Limitations:</strong> Personal injury claims must be filed within <strong>1 year</strong> (T.C.A. § 28-3-104) — the shortest in the U.S. Property damage: 3 years (T.C.A. § 28-3-105). If criminal charges are filed against the at-fault driver, PI SOL extends to 2 years (T.C.A. § 28-3-104(a)(2)).</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "colorado") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Colorado</strong> under the state's 50% modified comparative negligence bar and inflation-adjusted statutory damage caps:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Documented medical treatment ($15,000) and lost income ($5,000) equal <strong>$20,000</strong> in total documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using an illustrative 2.5x multiplier of medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Multipliers are educational modeling tools rather than statutory requirements.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = <strong>$57,500</strong> gross total.</li>
      <li><strong>50% Modified Comparative Fault Adjustment (10% Fault):</strong> Under C.R.S. § 13-21-111, because the claimant's fault (10%) is less than 50%, recovery is permitted. The gross estimate is reduced by 10% (-$5,750), producing an Illustrative Calculated Estimate of <strong>$51,750</strong>.</li>
      <li><strong>Statutory Damage Cap Check:</strong> The non-economic portion ($37,500 × 0.9 = $33,750) is well below the <strong>$642,180 standard cap</strong> (C.R.S. § 13-21-102.5, effective Jan 1, 2024). If the court finds clear and convincing justification, the cap can increase to <strong>$1,284,370</strong>.</li>
      <li><strong>50% Bar Rule:</strong> If the claimant's negligence is 50% or greater, recovery is <strong>completely barred ($0)</strong> regardless of damages.</li>
      <li><strong>Exemplary Damages Not Reduced:</strong> If exemplary damages are awarded (C.R.S. § 13-21-102), they are <strong>not subject to reduction</strong> by the claimant's comparative negligence (C.R.S. § 13-21-111.5).</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "maryland") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Maryland</strong> under the state's pure contributory negligence doctrine and inflation-adjusted statutory damage caps:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Documented medical treatment ($15,000) and lost income ($5,000) equal <strong>$20,000</strong> in total documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using an illustrative 2.5x multiplier of medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Multipliers are educational modeling tools rather than statutory requirements.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = <strong>$57,500</strong> gross total.</li>
      <li><strong>Pure Contributory Negligence Adjustment (10% Fault):</strong> Under Maryland's pure contributory negligence doctrine, <strong>any fault by the claimant (even 1%) completely bars recovery</strong>. Because the claimant bears 10% responsibility, the Illustrative Calculated Estimate is <strong>$0</strong> — no tort recovery permitted.</li>
      <li><strong>Zero-Fault Requirement:</strong> To recover <em>any</em> damages in Maryland, the claimant must prove the at-fault driver was <strong>100% responsible</strong>. This makes exhaustive documentation (dashcam footage, witness statements, police reports) critically important.</li>
      <li><strong>Statutory Damage Cap Check:</strong> Even if 0% fault, the non-economic portion ($37,500) is well below the <strong>$935,000 standard cap</strong> (Md. Courts & Judicial Proceedings § 11-108, effective Oct 1, 2024). For wrongful death with 2+ beneficiaries, the cap would be <strong>$1,402,500</strong> (150% of standard cap).</li>
      <li><strong>PIP Recovery (Your Insurer):</strong> Regardless of fault, <strong>$2,500 PIP</strong> (Md. Insurance § 19-505) pays medical expenses and 85% lost wages from your own policy. PIP is mandatory unless waived.</li>
      <li><strong>UM/UIM Safety Net:</strong> If the at-fault driver is uninsured/underinsured, the claimant's own UM/UIM policy (mandatory under Md. Insurance § 19-509, matching liability limits) may provide coverage, but the <strong>same contributory negligence bar applies</strong> — the claimant must still prove 0% fault.</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "louisiana") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Louisiana</strong> under the state's evolving comparative fault rules and new 2-year statute of limitations:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Documented medical treatment ($15,000) and lost income ($5,000) equal <strong>$20,000</strong> in total documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using an illustrative 2.5x multiplier of medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Multipliers are educational modeling tools rather than statutory requirements.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = <strong>$57,500</strong> gross total.</li>
      <li><strong>Comparative Fault Adjustment (10% Fault):</strong> Under Louisiana's comparative fault rules, the claimant's recovery is reduced by their fault percentage. <strong>Current law (pure comparative fault, until Dec 31, 2025):</strong> 10% fault reduces the estimate by 10% (-$5,750) to <strong>$51,750</strong>. <strong>Effective Jan 1, 2026 (Acts 2025, No. 15):</strong> Same result at 10% fault (51% bar not triggered), but if fault were 51%+, recovery would be $0.</li>
      <li><strong>No Statutory Damage Cap:</strong> Louisiana imposes no cap on non-economic damages for ordinary car accident claims.</li>
      <li><strong>Direct Action Option:</strong> Under <strong>La. R.S. 22:1269</strong>, if the at-fault driver is insolvent, bankrupt, or cannot be served, the claimant may sue the insurer <strong>directly</strong> (subject to policy limits).</li>
      <li><strong>Statute of Limitations (2 Years Effective July 1, 2024):</strong> Under <strong>La. Civ. Code Art. 3493.11</strong> (Acts 2024, No. 423), personal injury claims must be filed within <strong>2 years</strong> of the crash (for claims arising on/after July 1, 2024). <strong>Prior law provided only 1 year.</strong> Wrongful death: 1 year (Art. 2315.2).</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "arizona") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Arizona</strong> under the state's pure comparative negligence doctrine and constitutional ban on damage caps:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Documented medical treatment ($15,000) and lost income ($5,000) equal <strong>$20,000</strong> in total documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using an illustrative 2.5x multiplier of medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Multipliers are educational modeling tools rather than statutory requirements.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = <strong>$57,500</strong> gross total.</li>
      <li><strong>Pure Comparative Fault Adjustment (10% Fault):</strong> Under <strong>A.R.S. § 12-2505</strong>, because Arizona follows pure comparative negligence, the claimant's fault (10%) reduces the gross estimate proportionally by 10% (-$5,750), producing an Illustrative Calculated Estimate of <strong>$51,750</strong>.</li>
      <li><strong>No Damage Cap:</strong> Under <strong>Arizona Constitution Article II, Section 31</strong>, <strong>no statutory cap exists on non-economic damages</strong> for car accident claims. The full $33,750 in non-economic damages (after 10% fault reduction) is recoverable.</li>
      <li><strong>99% Fault Recovery:</strong> Even if the claimant were <strong>99% at fault</strong>, they would still recover <strong>1% of damages ($575)</strong> — pure comparative negligence has no bar threshold.</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "idaho") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Idaho</strong> under the state's 50% modified comparative negligence bar and inflation-adjusted statutory damage cap:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Documented medical treatment ($15,000) and lost income ($5,000) equal <strong>$20,000</strong> in total documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using an illustrative 2.5x multiplier of medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Multipliers are educational modeling tools rather than statutory requirements.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = <strong>$57,500</strong> gross total.</li>
      <li><strong>50% Modified Comparative Fault Adjustment (10% Fault):</strong> Under Idaho Code § 6-801, because the claimant's fault (10%) is less than 50% (i.e., "not as great as" the defendant's negligence), recovery is permitted. The gross estimate is reduced by 10% (-$5,750), producing an Illustrative Calculated Estimate of <strong>$51,750</strong>.</li>
      <li><strong>Statutory Damage Cap Check:</strong> The non-economic portion ($37,500 × 0.9 = $33,750) is well below the <strong>$509,013 cap</strong> (Idaho Code § 6-1603, effective July 1, 2025). If the non-economic estimate exceeded the cap, it would be reduced to the cap amount.</li>
      <li><strong>50% Bar Rule:</strong> If the claimant's negligence is "not less than" the defendant's (50% or greater), recovery is <strong>completely barred ($0)</strong> regardless of damages.</li>
      <li><strong>Several Liability (Idaho Code § 6-803):</strong> In multi-defendant cases, each defendant is liable only for their proportionate share of negligence, except for concert of action or agency relationships where joint and several liability may apply.</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "hawaii") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Hawaii</strong> under the state's no-fault PIP system, 51% modified comparative negligence, and $375,000 pain and suffering cap:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>PIP Recovery (Your Insurer):</strong> Pays medical expenses up to <strong>$10,000</strong> (HRS § 431:10C-103.5) regardless of fault. Assume $10,000 paid toward $15,000 in medical bills.</li>
      <li><strong>Economic Losses (Beyond PIP):</strong> Remaining medical bills ($5,000) + lost income ($5,000) = <strong>$10,000</strong> out-of-pocket economic loss.</li>
      <li><strong>Tort Threshold Check:</strong> PIP benefits ($10,000) exceed the <strong>$5,000 monetary threshold</strong> (HRS § 431:10C-306), so the claimant <strong>may sue the at-fault driver</strong> for non-economic damages and remaining economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using an illustrative 2.5x multiplier of medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Multipliers are educational modeling tools rather than statutory requirements.</li>
      <li><strong>Gross Calculated Target Value:</strong> $10,000 (out-of-pocket economic) + $37,500 (pain and suffering) = <strong>$47,500</strong> gross tort claim against at-fault driver.</li>
      <li><strong>51% Modified Comparative Fault Adjustment (10% Fault):</strong> Under HRS § 663-31, because the claimant's fault (10%) is not greater than the defendant's (i.e., less than 51%), recovery is permitted. The gross estimate is reduced by 10% (-$4,750), producing an Illustrative Calculated Estimate of <strong>$42,750</strong>.</li>
      <li><strong>Statutory Damage Cap Check:</strong> The non-economic portion ($37,500 × 0.9 = $33,750) is well below the <strong>$375,000 pain and suffering cap</strong> (HRS § 663-8.7). If the estimate exceeded $375,000, it would be reduced to the cap.</li>
      <li><strong>51% Bar Rule:</strong> If the claimant's negligence is <strong>greater than the defendant's (51% or higher)</strong>, recovery is <strong>completely barred ($0)</strong>.</li>
      <li><strong>Total Estimated Recovery:</strong> $10,000 (PIP) + $42,750 (tort) = <strong>$52,750</strong> combined.</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  if (stateSlug === "washington") {
    explanation = `Let's look at an <a href="/blog/how-car-accident-settlements-are-calculated/" class="text-link hover:underline font-semibold">illustrative settlement calculation example</a> in <strong>${majorCity}, Washington</strong> under the state's pure comparative negligence doctrine and no damage caps:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li><strong>Economic Losses:</strong> Documented medical treatment ($15,000) and lost income ($5,000) equal <strong>$20,000</strong> in total documented economic losses.</li>
      <li><strong>Pain and Suffering (Illustrative Estimate):</strong> <a href="/pain-and-suffering-calculator/" class="text-link hover:underline font-semibold">Non-economic damages</a> estimated at $37,500 using an illustrative 2.5x multiplier of medical expenses for moderate injuries such as <a href="/back-injury-settlement-calculator/" class="text-link hover:underline font-semibold">back injuries</a>. Multipliers are educational modeling tools rather than statutory requirements.</li>
      <li><strong>Gross Calculated Target Value:</strong> $20,000 (economic) + $37,500 (pain and suffering) = <strong>$57,500</strong> gross total.</li>
      <li><strong>Pure Comparative Fault Adjustment (10% Fault):</strong> Under <strong>RCW 4.22.005</strong>, because Washington follows pure comparative negligence, the claimant's fault (10%) reduces the gross estimate proportionally by 10% (-$5,750), producing an Illustrative Calculated Estimate of <strong>$51,750</strong>.</li>
      <li><strong>No Damage Cap:</strong> Washington imposes <strong>no statutory cap on non-economic damages</strong>. The full $33,750 in non-economic damages (after 10% fault reduction) is recoverable.</li>
      <li><strong>99% Fault Recovery:</strong> Even if the claimant were <strong>99% at fault</strong>, they would still recover <strong>1% of damages ($575)</strong> — pure comparative negligence has no bar threshold.</li>
      <li><strong>No Punitive Damages:</strong> Washington does not allow punitive damages in tort actions unless specifically authorized by statute.</li>
    </ul>
    This illustrative framework is an educational mathematical estimate, not a prediction of an insurer's offer or a legal determination of recoverable damages. Learn more about our <a href="/" class="text-link hover:underline font-semibold">national injury calculator</a>.`;
    return explanation;
  }

  // Custom math for the state page to show localized calculation
  let medicalBills = 15000;
  let lostWages = 5000;
  let multiplier = 2.5;
  let grossEconomic = medicalBills + lostWages;
  let painSuffering = medicalBills * multiplier;

  // Kansas's non-economic cap was held facially unconstitutional in
  // Hilburn v. Enerpipe Ltd., 309 Kan. 1127 (2019). Oregon's ORS 31.710
  // cap applies only to wrongful-death claims, not standard car accidents.
  const capNotEnforceable = stateSlug === "kansas" || stateSlug === "oregon";
  const enforceableDamageCap = capNotEnforceable ? null : damageCap;
  if (enforceableDamageCap !== null && painSuffering > enforceableDamageCap) {
    painSuffering = enforceableDamageCap;
  }
  
  let grossSettlement = grossEconomic + painSuffering;
  
  let faultPct = 10;
  let faultDeduction = grossSettlement * (faultPct / 100);
  let netSettlement = grossSettlement - faultDeduction;
  
  if (negligenceRule === "contributory") {
    // Under contributory negligence, 10% fault means $0
    explanation = `Let's look at a localized settlement example. A driver is involved in a rear-end collision in <strong>${majorCity}, ${stateName}</strong>. They incur $15,000 in past medical treatments and $5,000 in lost income, resulting in $20,000 in economic losses. 
    Using a standard 2.5x multiplier for pain and suffering, the general damages would be valued at $37,500. 
    However, under ${stateName}'s strict pure contributory negligence standard:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li>Economic Losses (Medical + Wages): <strong>${formatUSD(grossEconomic)}</strong></li>
      <li>Pain and Suffering Valuation (2.5x Medical): <strong>${formatUSD(painSuffering)}</strong></li>
      <li>Gross Target Payout: <strong>${formatUSD(grossSettlement)}</strong></li>
      <li>Shared Fault Assessment (e.g. for a minor delay in braking): <strong>10% fault</strong></li>
      <li><strong>Final Net Settlement: $0 (Barred due to 1% contributory negligence threshold)</strong></li>
    </ul>
    Because a minor 10% share of responsibility bars recovery entirely, injury victims in ${stateName} must present clear police reports and witness testimony to prove they carry 0% fault.`;
  } else if (stateSlug === "british-columbia") {
    explanation = `Under British Columbia's Enhanced Care model, lawsuits for general damages are barred. Let's look at how benefits are structured for a crash in <strong>${majorCity}, B.C.</strong>:
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li>Medical treatments (Physiotherapy, Chiropractic care, orthopedic consults): <strong>Covered 100% directly by ICBC (no caps)</strong></li>
      <li>Lost Wages: <strong>90% of net income replacement up to the statutory cap</strong></li>
      <li>Pain & Suffering / General Damage Lawsuit: <strong>$0 (Eliminated under no-fault)</strong></li>
      <li>Permanent Impairment Lump-sum Award: <strong>Calculated based on percentage of permanent physical functional loss</strong></li>
    </ul>
    Disputes in British Columbia are filed with the Civil Resolution Tribunal (CRT) rather than traditional courtrooms.`;
  } else {
    explanation = `Let's look at a localized settlement example. A driver is involved in an auto accident in <strong>${majorCity}, ${stateName}</strong>. They incur $15,000 in medical treatments and $5,000 in lost income, resulting in $20,000 in economic losses. 
    Applying a standard 2.5x multiplier, general pain and suffering damages are estimated at $37,500. 
    Under ${stateName}'s negligence rules (assuming the driver is found 10% responsible due to a minor driving reaction delay):
    <ul class="list-disc pl-5 space-y-1 my-3">
      <li>Economic Losses (Medical + Wages): <strong>${formatUSD(grossEconomic)}</strong></li>
      <li>Pain and Suffering Valuation (2.5x Medical): <strong>${formatUSD(painSuffering)}</strong></li>
      <li>Gross Settlement Payout Target: <strong>${formatUSD(grossSettlement)}</strong></li>
      <li>Fault Reduction (10% shared blame): <strong>-${formatUSD(faultDeduction)}</strong></li>
      <li><strong>Final Estimated Net Settlement: ${formatUSD(netSettlement)}</strong></li>
    </ul>
    This calculation forms the basis of the demand letter sent to the insurance company and would be filed in the ${courtName} if formal litigation is initiated.`;
  }
  
  return explanation;
}

export function generateFAQs(
  stateName: string,
  negligenceRule: string,
  statuteOfLimitations: number,
  damageCap: number | null,
  noFault: boolean,
  pipLimit: number,
  verbalThreshold: boolean,
  monetaryThreshold: number | null,
  statuteRef: string,
  courtName: string
): Array<{ question: string; answer: string }> {
  if (stateName === "California") {
    return [
      {
        question: "How does pure comparative negligence work in California car accidents?",
        answer: "Under California Civil Code § 1714 and <em>Li v. Yellow Cab Co.</em>, California follows a pure comparative negligence standard. You can seek compensation even if you were mostly responsible for the collision (up to 99% at fault). Your final monetary recovery is reduced in direct proportion to your share of fault (for example, if your damages total $50,000 and you are 20% at fault, your net recovery is $40,000)."
      },
      {
        question: "What are California's minimum mandatory auto insurance limits?",
        answer: "Under California Insurance Code § 11580.1b (updated under SB 1107 effective January 1, 2025), California drivers must carry minimum liability coverage of <strong>30/60/15</strong> ($30,000 per person for bodily injury, $60,000 per accident for total bodily injury, and $15,000 for property damage). These policy limits represent maximum insurer contract obligations for a specific policy, rather than guaranteed settlement amounts."
      },
      {
        question: "What is Proposition 213 and how does it affect California settlement values?",
        answer: "Under California Civil Code § 3333.4 (Proposition 213), drivers who operate a vehicle without mandatory liability insurance at the time of an accident are statutorily barred from recovering non-economic pain and suffering damages, even if the other driver was 100% at fault. However, Prop 213 does not bar recovery for out-of-pocket economic losses (medical bills and lost wages), nor does it restrict non-economic recovery for injured passengers who do not own the uninsured vehicle."
      },
      {
        question: "How are medical bills evaluated in California after the Howell decision?",
        answer: "Under the California Supreme Court decision in <em>Howell v. Hamilton Meats & Provisions, Inc.</em> (2011) 52 Cal.4th 541, an injured plaintiff's recoverable medical economic damages are limited to the amounts actually paid by health insurance or accepted by healthcare providers as payment in full, rather than gross itemized billings. Educational calculators that model non-economic multipliers typically apply factors to actual medical costs."
      },
      {
        question: "What are the deadlines to file a car accident claim in California?",
        answer: "Under California Code of Civil Procedure <strong>§ 335.1</strong>, you generally have <strong>2 years</strong> from the date of the collision to file a personal injury civil lawsuit in the Superior Court of California. Property damage claims have a 3-year deadline under Cal. CCP § 338(b). However, under California Government Code <strong>§ 911.2</strong>, claims for money or damages against a state, county, or municipal government entity require a formal written claim presentation within <strong>6 months</strong> of the incident."
      },
      {
        question: "Does an auto insurance policy limit determine my total possible recovery?",
        answer: "No. An insurance policy limit represents the contractual cap on that specific insurer's liability. It does not limit total proven damages legally owed by an at-fault driver, nor does it prevent seeking recovery through additional applicable policies, underinsured motorist (UIM) coverage, or multiple liable defendants."
      }
    ];
  }

  if (stateName === "Georgia") {
    return [
      {
        question: "How are car accident settlements evaluated in Georgia?",
        answer: "Georgia car accident claims combine documented economic losses (medical bills, lost income, property damage) with non-economic damages (pain and suffering), adjusted for comparative fault. Pain and suffering multipliers in educational calculators are modeling tools rather than statutory rules. Under Georgia's 50% modified comparative fault rule (O.C.G.A. § 51-12-33), your settlement is reduced by your exact percentage of responsibility, provided your fault is under 50%."
      },
      {
        question: "How does Georgia's 50% modified comparative negligence rule work?",
        answer: "Under <strong>O.C.G.A. § 51-12-33(g)</strong>, you can recover financial compensation only if your fault is <strong>strictly less than 50%</strong> (49% or less). If you are found <strong>50% or more at fault</strong>, you are completely barred from recovering any damages. If eligible, your award is reduced in direct proportion to your share of fault under subsection (a) (for example, a 20% fault share reduces a $50,000 award to $40,000)."
      },
      {
        question: "How does non-party fault work under O.C.G.A. § 51-12-33?",
        answer: "Under O.C.G.A. § 51-12-33(c) and (d), the trier of fact can consider and allocate fault to non-parties who contributed to the incident, but only if: (1) the plaintiff entered into a settlement agreement with the non-party, or (2) a defending party filed a formal notice designating the non-party at least <strong>120 days prior to trial</strong>. Under subsection (b), liability among liable persons is several, not joint, with no right of contribution."
      },
      {
        question: "What are Georgia's minimum mandatory auto insurance requirements?",
        answer: "Under Georgia financial responsibility laws and O.C.G.A. § 33-7-11(a)(1), drivers must carry minimum liability coverage of <strong>25/50/25</strong> ($25,000 per person for bodily injury, $50,000 per accident total bodily injury, and $25,000 for property damage). These policy limits represent the maximum contractual obligation of the insurer under that policy, not a guaranteed settlement payout or a ceiling on the at-fault driver's legal liability."
      },
      {
        question: "Is Medical Payments (MedPay) or PIP mandatory in Georgia?",
        answer: "No. Georgia is a traditional at-fault state and does not have mandatory no-fault Personal Injury Protection (PIP). Medical Payments (MedPay) coverage, defined under <strong>O.C.G.A. § 33-34-2(1)</strong>, is optional first-party coverage that reimburses reasonable and necessary medical and funeral expenses incurred in a collision regardless of fault. Policyholders are not legally required to purchase MedPay."
      },
      {
        question: "What is the difference between 'Add-On' and 'Reduced' Uninsured Motorist (UM) coverage in Georgia?",
        answer: "Under <strong>O.C.G.A. § 33-7-11</strong>, auto insurers must offer UM/UIM coverage up to liability limits unless rejected in writing. Crucially, under subsection (b)(1)(D)(ii), <strong>'add-on' coverage is the statutory default</strong> in Georgia. Add-on UM stacks on top of whatever liability coverage the at-fault driver carries. An insurer may apply 'reduced-by' (offset) coverage—where the tortfeasor's payment is deducted from your UM limit—only if the named insured affirmatively selected that reduced option in writing."
      },
      {
        question: "What are the statutes of limitations for car accident claims in Georgia?",
        answer: "Under <strong>O.C.G.A. § 9-3-33</strong>, the statute of limitations for personal injury lawsuits is <strong>2 years</strong> from the date the cause of action accrues (typically the crash date). Actions for loss of consortium have a 4-year limit. For personal property damage (vehicle repair or replacement), <strong>O.C.G.A. § 9-3-32</strong> provides a <strong>4-year</strong> limitation period. Additionally, under <strong>O.C.G.A. § 9-3-99</strong>, if the incident arose from an alleged crime (such as DUI or reckless driving), the civil statute of limitations may be tolled while the criminal prosecution is pending, up to a maximum of <strong>6 years</strong>."
      },
      {
        question: "What are Georgia's ante litem notice requirements for claims against government entities?",
        answer: "Before filing a lawsuit against a governmental entity in Georgia, you must provide written ante litem notice within specific deadlines: (1) <strong>Municipalities (Cities):</strong> 6 months under O.C.G.A. § 36-33-5, specifying the exact monetary amount claimed and served on the mayor or council chair; (2) <strong>Counties:</strong> 12 months under O.C.G.A. § 36-11-1; and (3) <strong>State of Georgia:</strong> 12 months from discovery under the Georgia Tort Claims Act (O.C.G.A. § 50-21-26), delivered to DOAS and the involved agency. Failure to satisfy ante litem notice bars subsequent litigation."
      },
      {
        question: "Does Georgia place statutory caps on pain and suffering damages?",
        answer: "No. For standard car accident claims against private motorists, Georgia law does not impose statutory dollar caps on general non-economic damages (pain and suffering). In <em>Atlanta Oculoplastic Surgery, P.C. v. Nestlehutt</em> (2010), the Georgia Supreme Court affirmed that legislative caps on non-economic damages in medical malpractice cases violated the constitutional right to a jury trial; standard car accident claims against private drivers have never been subject to statutory non-economic damages caps."
      },
      {
        question: "What are the requirements for a pre-suit settlement offer under O.C.G.A. § 9-11-67.1?",
        answer: "Under <strong>O.C.G.A. § 9-11-67.1</strong>, pre-suit settlement offers for motor vehicle injuries must be in writing, provide a response window of not less than <strong>30 days</strong> from receipt, include only the mandatory material terms specified in the statute (amount, parties released, scope of release), and provide sufficient medical records to allow the recipient to evaluate the claim."
      },
      {
        question: "How does a personal injury lawyer assist with a Georgia car accident claim?",
        answer: "A personal injury attorney in Georgia can help investigate crash facts, obtain police and witness reports, calculate economic and non-economic damages, verify whether add-on UM or other insurance policies apply, ensure compliance with strict ante litem notice deadlines or O.C.G.A. § 9-11-67.1 settlement demand rules, and file formal pleadings in the Georgia Superior Court if an insurer refuses a fair settlement."
      }
    ];
  }

  if (stateName === "Michigan") {
    return [
      {
        question: "How are auto accident claims evaluated in Michigan?",
        answer: "Michigan auto accident recovery operates under a two-part system. First-party Personal Injury Protection (PIP) pays your allowable medical expenses (up to your chosen PIP choice level: $50k, $250k, $500k, or Unlimited) and 85% of lost wages for up to 3 years, regardless of fault. A third-party tort claim against the at-fault driver for noneconomic pain and suffering is permitted only if your injury satisfies the statutory 'serious impairment of body function' threshold under MCL § 500.3135. Pain and suffering multipliers are not fixed by law and apply only after meeting this threshold."
      },
      {
        question: "What are the 6 PIP medical coverage options in Michigan?",
        answer: "Under the 2019 Michigan Auto Insurance Reform (PA 21), policyholders can choose from 6 PIP medical coverage levels: (1) Unlimited PIP medical coverage (statutory default), (2) $500,000 limit, (3) $250,000 limit, (4) $250,000 limit with PIP medical exclusion for qualified health coverage, (5) $50,000 limit (available to Medicaid enrollees only), or (6) PIP medical opt-out (available to eligible Medicare Parts A & B beneficiaries)."
      },
      {
        question: "What is Michigan's 'serious impairment of body function' threshold?",
        answer: "Under MCL § 500.3135(5), to sue an at-fault driver for noneconomic pain and suffering, your injury must satisfy a 3-part test: (1) it must be <strong>objectively manifested</strong> (perceivable by medical symptoms verified via medical testing or physician evaluation), (2) it must impair an <strong>important body function</strong>, and (3) it must <strong>affect your general ability to lead your normal life</strong>."
      },
      {
        question: "What is the Michigan Mini-Tort limit for vehicle property damage?",
        answer: "Under MCL § 500.3135(3)(e), you can recover up to <strong>$3,000</strong> from an at-fault driver for out-of-pocket vehicle property damage (such as your collision deductible), provided you are 50% or less at fault. Mini-Tort covers vehicle damage not otherwise reimbursed by insurance, but does not cover medical bills or general personal items."
      },
      {
        question: "What is the difference between Michigan's 3-year and 1-year deadlines?",
        answer: "Under MCL § 600.5805(2), you have <strong>3 years</strong> from the date of the collision to file a third-party tort lawsuit against an at-fault driver. However, under MCL § 500.3145, first-party PIP claims for medical and wage benefits from your own insurer require written notice within <strong>1 year</strong> of the crash, and the 'one-year-back rule' restricts legal recovery to expenses incurred within 1 year prior to filing a lawsuit."
      },
      {
        question: "What bodily injury liability limits apply if I sue an at-fault driver in Michigan?",
        answer: "Under MCL § 500.3009, Michigan auto policies carry a default Bodily Injury (BI) liability limit of <strong>$250,000 per person / $500,000 per accident</strong>. Drivers may opt down to lower limits by signing a DIFS waiver, but the absolute statutory minimum limit permitted is <strong>$50,000 / $100,000</strong>."
      }
    ];
  }
  if (stateName === "Missouri") {
    return [
      {
        question: "How are car accident settlements evaluated in Missouri?",
        answer: "Missouri auto accident claims combine documented economic losses (medical expenses and lost income) with non-economic damages (pain and suffering), adjusted for pure comparative fault. Pain and suffering multipliers are illustrative calculation estimates rather than statutory rules. Under Missouri's pure comparative fault doctrine (RSMo § 537.765), your settlement is reduced by your exact percentage of responsibility."
      },
      {
        question: "How does Missouri's pure comparative fault rule work?",
        answer: "Under Missouri's pure comparative fault doctrine established in Gustafson v. Benda and codified in RSMo § 537.765, you can recover damages even if you were mostly responsible for the collision (up to 99% at fault). Your final recovery is reduced in direct proportion to your share of fault. For example, if your total damages are $100,000 and you are 20% at fault, you collect $80,000."
      },
      {
        question: "What are Missouri's mandatory auto insurance requirements?",
        answer: "Under RSMo § 303.026 and RSMo § 379.203, Missouri drivers must carry minimum liability coverage of <strong>25/50/25</strong> ($25,000 per person / $50,000 per accident for Bodily Injury Liability, and $25,000 for Property Damage Liability) plus mandatory <strong>Uninsured Motorist (UM) coverage</strong> of $25,000 per person / $50,000 per accident. Underinsured Motorist (UIM) coverage is optional."
      },
      {
        question: "How long do I have to file a car accident lawsuit in Missouri?",
        answer: "Under RSMo § 516.120(4), Missouri provides a <strong>5-year statute of limitations</strong> for personal injury car accident lawsuits—one of the longest deadlines in the nation. However, wrongful death lawsuits must be filed within <strong>3 years</strong> under RSMo § 537.100, and claims against municipal government entities require formal written notice within 90 days under RSMo § 82.210."
      },
      {
        question: "Does Missouri place statutory caps on pain and suffering damages?",
        answer: "No. Missouri does not impose statutory caps on pain and suffering or general non-economic damages for standard passenger vehicle auto accident claims. Determining non-economic damages is a core fact-finding function protected under the right to trial by jury in Article I, Section 22 of the Missouri Constitution."
      },
      {
        question: "What is the difference between Uninsured (UM) and Underinsured (UIM) coverage in Missouri?",
        answer: "Uninsured Motorist (UM) coverage ($25k/$50k) is mandatory under RSMo § 379.203 and covers your injuries if you are struck by a driver with no auto insurance or a hit-and-run vehicle. Underinsured Motorist (UIM) coverage is optional in Missouri and pays excess damages if the at-fault driver has insurance but their liability policy limit is too low to cover your full damages."
      }
    ];
  }

  if (stateName === "New Hampshire") {
    return [
      {
        question: "How are car accident settlements calculated in New Hampshire?",
        answer: "New Hampshire auto accident settlements combine documented economic losses (medical bills, lost income, vehicle damage) with non-economic damages (pain and suffering), adjusted for shared fault. Pain and suffering multipliers are illustrative estimation tools rather than legal formulas. Under New Hampshire's 51% modified comparative fault rule (RSA 507:7-d), your final recovery is reduced by your exact percentage of fault."
      },
      {
        question: "How does New Hampshire's 51% modified comparative fault rule work?",
        answer: "Under NH RSA 507:7-d, you can recover financial compensation as long as your fault is <strong>50% or less</strong>. Your total recovery is reduced proportionally by your percentage of blame (for example, a 20% fault share reduces a $50,000 award to $40,000). However, if you are found <strong>51% or more at fault</strong>, you are legally barred from recovering any damages."
      },
      {
        question: "Is auto insurance mandatory in New Hampshire?",
        answer: "No. New Hampshire is the only state in the U.S. that does not generally mandate auto insurance for all drivers. Instead, drivers operate under the state's <strong>Financial Responsibility Law (RSA 264:3)</strong>. However, if a driver chooses to purchase an auto liability policy, RSA 264:25 requires minimum policy limits of <strong>25/50/25</strong>, RSA 264:16 mandates at least <strong>$1,000 in Medical Payments (MedPay)</strong>, and RSA 264:15 mandates <strong>Uninsured/Underinsured Motorist (UM/UIM) coverage</strong> matching the liability limits."
      },
      {
        question: "How long do I have to file a car accident lawsuit in New Hampshire?",
        answer: "Under <strong>RSA 508:4</strong>, New Hampshire provides a <strong>3-year statute of limitations</strong> from the date of the crash for personal injury, property damage, and wrongful death lawsuits. However, if your claim involves a town, city, or municipal government entity, a formal written notice of claim must be delivered by registered mail within <strong>60 days</strong> under <strong>RSA 507-B:7</strong>."
      },
      {
        question: "Does New Hampshire place caps on pain and suffering damages?",
        answer: "No. New Hampshire does not impose statutory caps or legislative limits on general non-economic damages (pain and suffering) for standard passenger vehicle car accident claims. The New Hampshire Supreme Court has struck down statutory personal injury damage caps as unconstitutional."
      },
      {
        question: "What is the importance of Uninsured Motorist (UM) coverage in New Hampshire?",
        answer: "Because auto insurance is optional for drivers in New Hampshire, Uninsured Motorist (UM/UIM) coverage on your own policy is vital. Under RSA 264:15, if you purchase auto insurance in New Hampshire, UM/UIM coverage is mandatory and matches your liability limits, protecting you if you are struck by an uninsured driver."
      }
    ];
  }

  if (stateName === "Oklahoma") {
    return [
      {
        question: "How does comparative fault work in Oklahoma car accidents?",
        answer: "Under 23 O.S. § 13, Oklahoma enforces a 51% modified comparative fault rule. In a standard single-defendant case, you can recover financial compensation as long as your responsibility is 50% or less (not greater than the defendant's negligence). Your final recovery is reduced in proportion to your fault share. If your fault is 51% or higher, recovery is barred."
      },
      {
        question: "What are Oklahoma's minimum auto insurance limits?",
        answer: "Under 47 O.S. § 7-601, Oklahoma drivers must carry minimum liability coverage of <strong>25/50/25</strong> ($25,000 per person for bodily injury, $50,000 per accident for total bodily injury, and $25,000 for property damage). These limits represent maximum carrier liability obligations, not guaranteed settlement amounts."
      },
      {
        question: "What is UM/UIM coverage in Oklahoma?",
        answer: "Under 36 O.S. § 3636, Oklahoma law requires insurance carriers to offer Uninsured/Underinsured Motorist (UM/UIM) coverage matching your bodily injury liability limits. UM/UIM coverage pays for your damages if struck by a driver who lacks insurance or carries insufficient liability limits. Coverage can only be excluded if you execute a signed <strong>written rejection</strong>."
      },
      {
        question: "How long do I have to file a car accident injury claim in Oklahoma?",
        answer: "Under 12 O.S. § 95(A)(3), Oklahoma provides a <strong>2-year statute of limitations</strong> for personal injury and property damage car accident lawsuits. Wrongful death claims must also be filed within 2 years under 12 O.S. § 1053. Claims against state, county, or municipal government entities require a formal written claim notice within <strong>1 year</strong> under the Governmental Tort Claims Act (51 O.S. § 156)."
      },
      {
        question: "Does Oklahoma have a cap on pain and suffering damages?",
        answer: "No. In Beason v. I.E. Miller Services, Inc. (2019 OK 28), the Oklahoma Supreme Court declared the statutory non-economic damages cap (23 O.S. § 61.2) unconstitutional. There are no statutory dollar caps on general non-economic damages for ordinary passenger vehicle personal injury claims."
      },
      {
        question: "Does an insurance policy limit determine my settlement value?",
        answer: "No. An insurance policy limit represents the maximum amount the insurer is contractually obligated to pay under that policy. It does not guarantee a settlement payout of that amount, nor does it limit the total proven damages you may be legally owed by an at-fault driver."
      }
    ];
  }

  if (stateName === "Pennsylvania") {
    return [
      {
        question: "What is the difference between Full Tort and Limited Tort in Pennsylvania?",
        answer: "Under Pennsylvania's Motor Vehicle Financial Responsibility Law (75 Pa.C.S. § 1705), Full Tort coverage allows you to seek compensation for both economic losses (medical bills, lost wages) and non-economic damages (pain and suffering) without restriction after an accident. Limited Tort limits your ability to recover non-economic pain and suffering damages unless your injury satisfies the statutory 'serious injury' standard under 75 Pa.C.S. § 1702 or a statutory exception applies. Limited Tort does not restrict your right to recover out-of-pocket economic losses."
      },
      {
        question: "What qualifies as a 'serious injury' under Pennsylvania law?",
        answer: "Under 75 Pa.C.S. § 1702, a 'serious injury' is defined as a personal injury resulting in death, permanent serious disfigurement, or serious impairment of body function. If you selected Limited Tort, meeting this threshold or qualifying for a statutory exception under § 1705 (such as an at-fault driver convicted of DUI under § 3802, an out-of-state registered vehicle, or being an occupant of a non-owned commercial vehicle) allows you to seek pain and suffering compensation. Software calculators do not make legal determinations as to whether an injury is serious."
      },
      {
        question: "How does 51% modified comparative fault work in Pennsylvania?",
        answer: "Under 42 Pa.C.S. § 7102, Pennsylvania follows a 51% modified comparative fault rule. You can recover compensation from an at-fault driver as long as your share of fault is <strong>50% or less</strong>. Your total award is reduced in direct proportion to your percentage of fault (for example, if damages total $50,000 and you are 20% at fault, your payout is $40,000). If you are found <strong>51% or more at fault</strong>, recovery is completely barred."
      },
      {
        question: "What does Pennsylvania's mandatory $5,000 First-Party Medical Benefit cover?",
        answer: "Under 75 Pa.C.S. § 1711, all auto insurance policies issued in Pennsylvania must include a minimum of <strong>$5,000 in First-Party Medical Benefits</strong> (PIP). This coverage pays your initial medical bills after a crash regardless of who was at fault. It is separate and distinct from a third-party liability claim against an at-fault driver."
      },
      {
        question: "What are Pennsylvania's minimum mandatory auto liability limits?",
        answer: "Under 75 Pa.C.S. § 1702 and § 1786, Pennsylvania requires minimum bodily injury and property damage liability limits of <strong>15/30/5</strong> ($15,000 bodily injury per person, $30,000 bodily injury total per accident, and $5,000 property damage). These liability limits represent maximum policy coverage limits rather than guaranteed settlement amounts."
      },
      {
        question: "Is Uninsured/Underinsured Motorist (UM/UIM) coverage mandatory in Pennsylvania?",
        answer: "Under 75 Pa.C.S. § 1731, insurance companies are required to offer Uninsured and Underinsured Motorist (UM/UIM) coverage matching your bodily injury liability limits. UM/UIM coverage protects you if you are struck by a driver who lacks insurance or carries insufficient policy limits. Coverage can only be excluded if the policyholder executes specific signed statutory <strong>written rejection forms</strong>."
      },
      {
        question: "What are the deadlines to file a car accident claim in Pennsylvania?",
        answer: "Under <strong>42 Pa.C.S. § 5524</strong>, Pennsylvania provides a <strong>2-year statute of limitations</strong> for filing personal injury, property damage, and wrongful death civil lawsuits. However, under <strong>42 Pa.C.S. § 5522(a)</strong>, claims involving a Commonwealth or local municipal government entity require formal written notice of claim within <strong>6 months</strong> of the injury. Deadlines depend on specific facts, and individuals should consult qualified legal counsel."
      },
      {
        question: "Does an auto insurance policy limit determine my total settlement value?",
        answer: "No. An insurance policy limit represents the contractual cap on the insurer's liability for that policy. It does not guarantee a settlement payout equal to that limit, nor does it restrict the total value of proven damages legally owed by an at-fault driver."
      }
    ];
  }

  if (stateName === "Texas") {
    return [
      {
        question: "How does proportionate responsibility work in Texas car accidents?",
        answer: "Under Texas Civil Practice and Remedies Code <strong>§ 33.001</strong>, Texas enforces a 51% modified comparative responsibility rule. You can recover compensation as long as your percentage of responsibility is <strong>50% or less</strong>. Your total award is reduced in direct proportion to your share of fault (for example, a 20% fault rating reduces a $50,000 claim to $40,000). If your share of responsibility is greater than 50% (51% or higher), you are legally barred from recovery. Under <strong>§ 33.013</strong>, a defendant is jointly and severally liable for all damages only if their percentage of responsibility exceeds 50% or specific statutory exceptions apply."
      },
      {
        question: "What are Texas's minimum mandatory auto insurance requirements?",
        answer: "Under Texas Transportation Code <strong>§ 601.072</strong>, drivers must carry minimum liability coverage of <strong>30/60/25</strong> ($30,000 per person for bodily injury, $60,000 per accident for total bodily injury, and $25,000 for property damage). Additionally, under Texas Insurance Code § 1952.101, insurance companies must offer Uninsured/Underinsured Motorist (UM/UIM) coverage matching your bodily injury limits unless rejected in writing."
      },
      {
        question: "What is Personal Injury Protection (PIP) in Texas and can insurers subrogate it?",
        answer: "Under Texas Insurance Code <strong>§ 1952.152</strong>, automobile liability policies must include Personal Injury Protection (PIP) of at least $2,500 unless rejected in writing. PIP covers 100% of reasonable medical expenses and <strong>80% of lost income</strong> incurred within 3 years (Tex. Ins. Code § 1952.153). Crucially, under <strong>Tex. Ins. Code § 1952.155</strong>, an insurer paying PIP benefits has <strong>no right of subrogation</strong> against a third-party liability recovery."
      },
      {
        question: "What are the deadlines for filing a car accident lawsuit and government notice in Texas?",
        answer: "Under Texas Civil Practice and Remedies Code <strong>§ 16.003</strong>, the standard statute of limitations for personal injury, property damage, and wrongful death lawsuits is <strong>2 years</strong>. For claims against state or county government entities, written notice must be submitted within <strong>6 months (180 days)</strong> under Tex. Civ. Prac. & Rem. Code § 101.101(a). However, municipal charter deadlines (§ 101.101(b)) can be much shorter (such as 45 days in Austin or 90 days in Houston)."
      },
      {
        question: "Does Texas place statutory caps on pain and suffering damages?",
        answer: "For standard personal injury claims against private motorists, Texas law imposes no statutory caps on general non-economic damages (pain and suffering). However, under the Texas Tort Claims Act (<strong>Tex. Civ. Prac. & Rem. Code § 101.023</strong>), claims against governmental entities are subject to strict statutory liability caps: state government ($250,000 per person and $500,000 per occurrence for bodily injury or death; $100,000 per occurrence for property damage), unit of local government ($100,000 per person and $300,000 per occurrence for bodily injury or death; $100,000 per occurrence for property damage, except as provided by subsection (c)), municipality ($250,000 per person and $500,000 per occurrence for bodily injury or death; $100,000 per occurrence for property damage), and emergency service organization ($100,000 per person and $300,000 per occurrence for bodily injury or death; $100,000 per occurrence for property damage, subject to the statutory exception). Additionally, court-recoverable medical expenses are limited to amounts paid or incurred under Tex. Civ. Prac. & Rem. Code § 41.0105."
      },
      {
        question: "What is a Stowers demand in Texas auto insurance negotiations?",
        answer: "Originating from <em>G.A. Stowers Furniture Co. v. American Indemnity Co.</em> (1929), the <em>Stowers</em> doctrine is a fact-specific Texas common-law doctrine governing an insurance company's duty to its insured driver. When an injured party makes a settlement demand within policy limits where liability is reasonably clear and offers a full release, the insurer must act as an ordinarily prudent insurer in considering the offer. <em>Stowers</em> is an insurer duty owed to its policyholder—it is not a statutory guarantee allowing a claimant to automatically collect beyond policy limits."
      }
    ];
  }

  if (stateName === "Nevada") {
    return [
      {
        question: "How does Nevada's 51% modified comparative negligence rule work?",
        answer: "Under <strong>NRS 41.141</strong>, you can recover financial compensation as long as your share of fault is <strong>not greater than the negligence of the defendant(s)</strong>. In a single-defendant case, this means you must be <strong>50% or less at fault</strong> (a 50/50 split allows recovery). Your award is reduced in direct proportion to your fault percentage. If you are <strong>51% or more at fault</strong> (your negligence exceeds the defendant's), you are completely barred from recovery. This is a modified comparative negligence standard with a 51% bar."
      },
      {
        question: "What is several liability under NRS 41.141(4)?",
        answer: "Under <strong>NRS 41.141(4)</strong>, when recovery is allowed against multiple defendants, each defendant is <strong>severally liable</strong> only for the portion of the judgment representing their percentage of negligence. This means defendants are not jointly and severally liable for the full amount (with exceptions for strict liability, intentional torts, concerted acts, toxic/hazardous substance spills, and product liability under NRS 41.141(5)). A defendant who settles before judgment has their comparative negligence and settlement amount excluded from evidence."
      },
      {
        question: "What are Nevada's minimum mandatory auto insurance limits?",
        answer: "Under <strong>NRS 485.185</strong> (updated by Senate Bill 308, 2017, effective July 1, 2018), Nevada drivers must carry minimum liability coverage of <strong>25/50/20</strong> ($25,000 per person for bodily injury, $50,000 per accident for total bodily injury, and $20,000 for property damage). Prior to July 1, 2018, the limits were 15/30/10. These policy limits represent maximum contractual obligations, not guaranteed settlement amounts."
      },
      {
        question: "Is Uninsured/Underinsured Motorist (UM/UIM) coverage required in Nevada?",
        answer: "Under <strong>NRS 687B.145</strong> and <strong>NRS 690B.020</strong>, Nevada insurers <strong>must offer</strong> UM/UIM coverage at limits not less than the bodily injury liability limits purchased. The named insured may reject or select lower limits in writing. UM/UIM coverage protects you if the at-fault driver has no insurance or insufficient coverage. It is not mandatory to purchase, but the offer is mandatory."
      },
      {
        question: "Does Nevada require Personal Injury Protection (PIP) or MedPay?",
        answer: "No. Nevada is an <strong>at-fault (tort) state</strong> and does not have mandatory no-fault PIP. <strong>Medical Payments (MedPay)</strong> coverage is optional first-party coverage that many Nevada policies include, but there is no statutory requirement to carry it. You can sue the at-fault driver immediately for both economic and non-economic damages without meeting any injury threshold."
      },
      {
        question: "What are the statutes of limitations for car accident claims in Nevada?",
        answer: "Under <strong>NRS 11.190(4)(e)</strong>, personal injury lawsuits must be filed within <strong>2 years</strong> of the crash. Under <strong>NRS 11.190(3)(c)</strong>, property damage claims have a <strong>3-year</strong> deadline. Under <strong>NRS 41.085(4)</strong>, wrongful death actions must be filed within <strong>2 years</strong> of the date of death. Claims against government entities require administrative notice within <strong>2 years</strong> under <strong>NRS 41.036</strong> (filed with the Attorney General for state claims, or the governing body for political subdivisions)."
      },
      {
        question: "What is the police accident report threshold in Nevada?",
        answer: "Under <strong>NRS 484E.070</strong>, drivers must immediately report any crash to police if it results in <strong>bodily injury, death, or property damage exceeding $750</strong>. This is the specific statutory threshold—earlier sources citing $500–$1,000 ranges are outdated or imprecise. A police report serves as critical neutral evidence for insurance claims."
      },
      {
        question: "Does Nevada cap pain and suffering damages in car accident cases?",
        answer: "No. For standard passenger vehicle car accident claims against private motorists, <strong>Nevada imposes no statutory cap on non-economic damages</strong> (pain and suffering, emotional distress, loss of consortium, loss of enjoyment of life). The only damage caps in Nevada apply to: (1) <strong>Medical malpractice</strong> under NRS 41A.035 ($590,000 in 2026, rising annually); (2) <strong>Government tort claims</strong> under NRS 41.035 ($200,000 cap); and (3) <strong>Punitive damages</strong> under NRS 42.005 (3x compensatory or $300,000, with exceptions for DUI, defective products, toxic exposure)."
      },
      {
        question: "What are the government claim notice requirements in Nevada?",
        answer: "Under <strong>NRS 41.036</strong>, a tort claim against the State of Nevada or its agencies must be filed with the <strong>Attorney General</strong> within <strong>2 years</strong> of accrual. A claim against a political subdivision (city, county, school district) must be filed with the <strong>governing body of that subdivision</strong> within <strong>2 years</strong>. This administrative filing is a prerequisite to suit under NRS 41.031. The 2-year deadline is absolute—there is no 'typically' or variable window."
      },
      {
        question: "How does hiring a personal injury lawyer affect my Nevada settlement?",
        answer: "Studies by the Insurance Research Council show that injury claimants represented by an attorney receive payouts 3 to 4 times higher on average than unrepresented claimants, even after paying attorney fees. A Nevada personal injury attorney can investigate crash facts, obtain police and witness reports, calculate economic and non-economic damages, verify UM/UIM and other applicable coverage, ensure compliance with NRS 41.036 government notice deadlines, and file formal pleadings in the Nevada District Court if an insurer refuses a fair settlement."
      }
    ];
  }

  if (stateName === "Florida") {
    return [
      {
        question: "How does Florida's 51% modified comparative negligence rule work?",
        answer: "Under <strong>F.S. § 768.81</strong> (as amended by <strong>HB 837, Ch. 2023-15</strong> effective March 24, 2023), you can recover tort damages only if your fault is <strong>50% or less</strong>. Your award is reduced proportionally by your fault percentage. If you are <strong>51% or more at fault</strong>, you are barred from tort recovery. <em>Note:</em> This applies to claims accruing on or after March 24, 2023; earlier claims follow the prior pure comparative negligence standard."
      },
      {
        question: "What is Florida's no-fault PIP coverage and what does it pay?",
        answer: "Under <strong>F.S. § 627.736</strong>, every Florida motor vehicle owner must carry <strong>$10,000 in Personal Injury Protection (PIP)</strong>. PIP pays <strong>80% of reasonable medical expenses</strong> and <strong>60% of lost wages</strong> (plus a <strong>$5,000 death benefit</strong>) up to the $10,000 limit, regardless of fault. You must seek initial treatment within <strong>14 days</strong> of the accident. Non-emergency medical conditions are limited to <strong>$2,500</strong> in benefits."
      },
      {
        question: "What is the 'verbal threshold' to sue for pain and suffering in Florida?",
        answer: "Under <strong>F.S. § 627.737(2)</strong>, you cannot recover non-economic damages (pain, suffering, mental anguish, inconvenience) unless the injury consists of: (a) <strong>significant and permanent loss of an important bodily function</strong>; (b) <strong>permanent injury within a reasonable degree of medical probability</strong> (other than scarring/disfigurement); (c) <strong>significant and permanent scarring or disfigurement</strong>; or (d) <strong>death</strong>. This threshold applies to the at-fault driver's tort exemption."
      },
      {
        question: "Does Florida require Bodily Injury (BI) Liability insurance?",
        answer: "<strong>No.</strong> Florida is one of the few states that does <strong>not</strong> require drivers to carry Bodily Injury Liability coverage. The mandatory minimums are <strong>$10,000 PIP</strong> and <strong>$10,000 Property Damage Liability (PDL)</strong> — often shown as <strong>10/20/10</strong> (the middle '20' is the PIP per-accident limit). However, carrying BI is strongly recommended; without it, you are personally liable for injuries you cause."
      },
      {
        question: "What is the statute of limitations for a Florida car accident?",
        answer: "Under <strong>F.S. § 95.11(4)(a)</strong>, negligence actions (including car accidents) must be filed within <strong>2 years</strong> of the crash. This was reduced from 4 years by <strong>HB 837 (Ch. 2023-15)</strong> effective <strong>March 24, 2023</strong>. Claims accruing before that date may still have 4 years. Property damage claims have a <strong>4-year</strong> SOL (<strong>F.S. § 95.11(3)(h)</strong>). Wrongful death: <strong>2 years</strong> from date of death (<strong>F.S. § 95.11(4)(d)</strong>)."
      },
      {
        question: "What are the government claim notice requirements in Florida?",
        answer: "Under <strong>F.S. § 768.28(6)(a)</strong>, a written claim must be presented to the appropriate agency (and the Department of Financial Services for state claims) within <strong>3 years</strong> of accrual. Suit cannot be filed until 180 days after notice or denial. Government liability is capped at <strong>$200,000 per person / $300,000 per incident</strong> (<strong>F.S. § 768.28(5)</strong>); no punitive damages against government entities."
      },
      {
        question: "What is the police accident report threshold in Florida?",
        answer: "Under <strong>F.S. § 316.066</strong>, a crash must be reported to law enforcement if it results in <strong>bodily injury, death, or property damage of $500 or more</strong>. The $500 threshold is specific—earlier sources citing higher ranges are imprecise. A police report is critical evidence for PIP and tort claims."
      },
      {
        question: "Does Florida cap pain and suffering damages in car accident cases?",
        answer: "No. For standard car accident claims against private motorists, <strong>Florida imposes no statutory cap on non-economic damages</strong>. The only damage caps apply to: (1) <strong>Government claims</strong> under F.S. § 768.28 ($200k per person / $300k per incident); (2) <strong>Punitive damages</strong> under F.S. § 768.73 (3x compensatory or $500k, with exceptions for DUI/intentional misconduct); (3) <strong>No punitive against auto insurer over policy limits</strong> per F.S. § 627.737(4)."
      },
      {
        question: "How does UM/UIM coverage work in Florida?",
        answer: "Under <strong>F.S. § 627.727</strong>, insurers must offer Uninsured/Underinsured Motorist (UM/UIM) coverage matching Bodily Injury (BI) liability limits if BI is purchased. Rejection must be in writing. Given Florida's low BI compliance, UM/UIM is often the only meaningful recovery source when the at-fault driver lacks BI coverage."
      },
      {
        question: "What is Florida's bad faith statute for insurance claims?",
        answer: "Under <strong>F.S. § 624.155</strong>, a first-party insured may bring a bad faith action against their insurer for failing to act in good faith to settle a claim when, under all the circumstances, it could and should have done so. <strong>HB 837</strong> added a 90-day safe harbor: if the insurer tenders policy limits (or the amount demanded) within 90 days of notice, no bad faith action lies. The statute also governs third-party bad faith with specific procedural requirements."
      }
    ];
  }

  if (stateName === "North Carolina") {
    return [
      {
        question: "How does North Carolina's pure contributory negligence rule work?",
        answer: "North Carolina is one of only a few states (with Alabama, Maryland, Virginia, and D.C.) that follows the <strong>pure contributory negligence doctrine</strong>. Under this rule, if you are found to have contributed to the accident <strong>in any way whatsoever — even 1% — you are completely barred from recovering any damages</strong> from the other party. This is not a statutory rule but a common-law doctrine; <strong>G.S. § 1-139</strong> merely places the burden of proof on the defendant to establish contributory negligence. You must prove the at-fault driver was 100% responsible to recover anything."
      },
      {
        question: "What are North Carolina's minimum auto insurance limits?",
        answer: "Under <strong>G.S. § 20-279.21</strong>, the current minimums are <strong>30/60/25</strong> ($30,000 per person bodily injury, $60,000 per accident bodily injury, $25,000 property damage). <strong>Effective July 1, 2025, limits increase to 50/100/50</strong> per NCDMV rulemaking. These are minimum liability limits — policy limits represent maximum contractual obligations, not guaranteed settlement amounts."
      },
      {
        question: "Is Uninsured/Underinsured Motorist (UM/UIM) coverage required in North Carolina?",
        answer: "Yes. Under <strong>G.S. § 20-279.21(b)(3)</strong>, <strong>UM coverage is mandatory</strong> at limits equal to the highest bodily injury liability limits in the policy (minimum 30/60). Under <strong>G.S. § 20-279.21(b)(4)</strong>, <strong>UIM coverage is mandatory</strong> on policies with BI limits exceeding the minimum. Rejection or selection of different limits must be in writing on a Rate Bureau form. Given the contributory negligence bar, UM/UIM is a critical safety net."
      },
      {
        question: "What is the statute of limitations for a North Carolina car accident?",
        answer: "Under <strong>G.S. § 1-52(5)</strong>, personal injury lawsuits must be filed within <strong>3 years</strong> of the crash. Property damage claims also have a <strong>3-year</strong> deadline (<strong>G.S. § 1-52(4)</strong>). Wrongful death actions have a <strong>2-year</strong> deadline (<strong>G.S. § 1-53(4)</strong>). Claims against state agencies under the State Tort Claims Act (G.S. § 143-291 et seq.) must be filed with the Industrial Commission within the 3-year SOL; there is no separate notice statute."
      },
      {
        question: "What is the police accident report threshold in North Carolina?",
        answer: "Under <strong>G.S. § 20-4.01(33b)</strong>, a 'reportable accident' is one resulting in <strong>injury, death, or property damage of $1,000 or more</strong> (increased from $500 in 1996). Under <strong>G.S. § 20-166.1</strong>, the driver must <strong>immediately notify law enforcement</strong> of a reportable accident. The threshold for police investigation is the same $1,000 property damage or any injury/death."
      },
      {
        question: "Does North Carolina cap pain and suffering damages in car accident cases?",
        answer: "No. For standard car accident claims against private motorists, <strong>North Carolina imposes no statutory cap on non-economic damages</strong>. The only damage caps apply to: (1) <strong>Medical malpractice</strong> under G.S. § 90-21.19 ($562,338 in 2024, adjusted annually); (2) <strong>State government claims</strong> under G.S. § 143-299.2 ($150,000 per claimant); (3) <strong>Punitive damages</strong> under G.S. § 1D-25 (3x compensatory or $250,000, with DUI/intentional tort exceptions)."
      },
      {
        question: "What are the government claim requirements in North Carolina?",
        answer: "<strong>State claims:</strong> Under the <strong>State Tort Claims Act (G.S. § 143-291 et seq.)</strong>, claims against state agencies are heard exclusively by the <strong>North Carolina Industrial Commission</strong>. There is <strong>no mandatory pre-suit notice statute</strong>, but the claim must be filed within the <strong>3-year statute of limitations (G.S. § 1-52)</strong>. Contributory negligence is a complete defense (G.S. § 143-291). Damages capped at <strong>$150,000 per claimant</strong> (G.S. § 143-299.2). <strong>Local government claims:</strong> May have specific notice requirements under G.S. § 153A-445 (counties) and G.S. § 160A-485 (municipalities); consult counsel."
      },
      {
        question: "How does MedPay work in North Carolina?",
        answer: "Medical Payments (MedPay) coverage is <strong>optional</strong> in North Carolina. It provides first-party reimbursement for reasonable medical and funeral expenses regardless of fault, up to the policy limit (typically $1,000–$10,000). Unlike PIP in no-fault states, there is no requirement to carry MedPay, no loss-of-wage component, and no threshold to sue. It simply supplements health insurance or covers out-of-pocket costs while the liability claim is pending."
      },
      {
        question: "Can a passenger recover if the driver they were with was partially at fault?",
        answer: "Yes. <strong>Passengers are almost never at fault</strong> for a car accident. In North Carolina, a passenger can file a claim against the insurance policy of the driver of the car they were in, or the policy of the other driver who caused the collision. The passenger's recovery is not barred by the driver's negligence — the passenger must only prove <em>they personally</em> did not contribute to the crash (e.g., by distracting the driver)."
      },
      {
        question: "How does hiring a personal injury lawyer affect my North Carolina settlement?",
        answer: "Studies by the Insurance Research Council show that injury claimants represented by an attorney receive payouts 3 to 4 times higher on average than unrepresented claimants, even after paying attorney fees. In North Carolina's <strong>pure contributory negligence</strong> system, a lawyer is especially critical: insurance adjusters aggressively search for any evidence of claimant fault (even 1%) to deny the claim entirely. A North Carolina personal injury attorney can investigate crash facts, obtain police/witness reports, rebut contributory negligence defenses, calculate damages, and file formal complaints in <strong>North Carolina Superior Court</strong> if an insurer refuses a fair settlement."
      }
    ];
  }

  if (stateName === "Virginia") {
    return [
      {
        question: "How does Virginia's pure contributory negligence rule work?",
        answer: "Virginia is one of only a few states (with Alabama, Maryland, North Carolina, and D.C.) that follows the <strong>pure contributory negligence doctrine</strong>. Under this rule, if you are found to have contributed to the accident <strong>in any way whatsoever — even 1% — you are completely barred from recovering any damages</strong> from the other party. This is a common-law doctrine; <strong>Va. Code § 8.01-58</strong> applies only to railroad employee actions (FELA) and does not modify the general rule. You must prove the at-fault driver was 100% responsible to recover anything."
      },
      {
        question: "What are Virginia's minimum auto insurance limits?",
        answer: "Under <strong>Va. Code § 46.2-472</strong>, for policies effective January 1, 2022 through December 31, 2024, minimums are <strong>30/60/20</strong> ($30,000 per person bodily injury, $60,000 per accident bodily injury, $20,000 property damage). <strong>Effective January 1, 2025, limits increase to 50/100/25</strong> per 2021 Sp. Sess. I, c. 273. These are minimum liability limits — policy limits represent maximum contractual obligations, not guaranteed settlement amounts."
      },
      {
        question: "Is Uninsured/Underinsured Motorist (UM/UIM) coverage required in Virginia?",
        answer: "Yes. Under <strong>Va. Code § 38.2-2206</strong>, <strong>UM/UIM coverage is mandatory</strong> at limits <strong>equal to the bodily injury liability limits</strong> in the policy. The named insured may reject higher UM/UIM limits in writing, but the default is matching liability limits. UIM coverage equals UM limits. Given the contributory negligence bar, UM/UIM is a critical safety net."
      },
      {
        question: "What is the statute of limitations for a Virginia car accident?",
        answer: "Under <strong>Va. Code § 8.01-243(A)</strong>, personal injury lawsuits must be filed within <strong>2 years</strong> of the crash. Property damage claims have a <strong>5-year</strong> deadline (<strong>Va. Code § 8.01-243(B)</strong>). Wrongful death actions have a <strong>2-year</strong> deadline from date of death (<strong>Va. Code § 8.01-244</strong>). Claims against the Commonwealth under the Virginia Tort Claims Act (Va. Code § 8.01-195.1 et seq.) require 1-year notice (Va. Code § 8.01-195.6) and must be commenced within 18 months of notice or 2 years of accrual (Va. Code § 8.01-195.7)."
      },
      {
        question: "What is the police accident report threshold in Virginia?",
        answer: "Under <strong>Va. Code § 46.2-894</strong>, the driver must immediately stop and report to law enforcement if the accident involves <strong>injury, death, or damage to attended property</strong>. The criminal penalty threshold is <strong>$1,000 property damage</strong> (Class 5 felony if >$1,000; Class 1 misdemeanor if ≤$1,000). Under <strong>Va. Code § 46.2-373</strong>, law enforcement must file a written report for accidents involving injury/death or <strong>$3,000+ total property damage</strong>. The $1,000/$3,000 distinction is critical — drivers must report any attended property damage; police must file reports at $3,000+."
      },
      {
        question: "Does Virginia cap pain and suffering damages in car accident cases?",
        answer: "No. For standard car accident claims against private motorists, <strong>Virginia imposes no statutory cap on non-economic damages</strong>. The only damage caps apply to: (1) <strong>Medical malpractice</strong> under Va. Code § 8.01-581.15 ($2.6M in 2024, increasing annually); (2) <strong>State government claims</strong> under Va. Code § 8.01-195.3 ($100,000 per claimant); (3) <strong>Punitive damages</strong> under Va. Code § 8.01-38.1 ($350,000). <strong>The most severe 'cap' is pure contributory negligence:</strong> any fault (even 1%) = $0 recovery."
      },
      {
        question: "What are the government claim requirements in Virginia?",
        answer: "Under the <strong>Virginia Tort Claims Act (Va. Code § 8.01-195.1 et seq.)</strong>, a written notice of claim must be filed with the <strong>Director of the Division of Risk Management or the Attorney General</strong> within <strong>1 year</strong> of accrual (<strong>Va. Code § 8.01-195.6</strong>). Suit may be filed upon denial or after 6 months; all claims are forever barred unless commenced within <strong>18 months of filing notice</strong> or <strong>2 years after accrual</strong> (<strong>Va. Code § 8.01-195.7</strong>). Contributory negligence is a complete defense (<strong>Va. Code § 8.01-195.3</strong>). Damages capped at <strong>$100,000 per claimant</strong> (<strong>Va. Code § 8.01-195.3</strong>). Local governments may have separate notice requirements under Va. Code § 15.2-209."
      },
      {
        question: "What is Virginia's Guest Statute?",
        answer: "Under <strong>Va. Code § 8.01-63</strong>, a <strong>guest passenger</strong> (someone riding without payment for the ride) <strong>cannot recover for simple negligence</strong> — only for <strong>gross negligence or intoxication</strong> of the driver. This does not apply to paying passengers, business passengers, or passengers who confer a tangible benefit on the driver. It is a critical limitation for social passengers."
      },
      {
        question: "How does MedPay work in Virginia?",
        answer: "Medical Payments (MedPay) coverage is <strong>optional</strong> in Virginia. It provides first-party reimbursement for reasonable medical and funeral expenses regardless of fault, up to the policy limit (typically $1,000–$10,000). Unlike PIP in no-fault states, there is no requirement to carry MedPay, no loss-of-wage component, and no threshold to sue. It simply supplements health insurance or covers out-of-pocket costs while the liability claim is pending."
      },
      {
        question: "How does hiring a personal injury lawyer affect my Virginia settlement?",
        answer: "Studies by the Insurance Research Council show that injury claimants represented by an attorney receive payouts 3 to 4 times higher on average than unrepresented claimants, even after paying attorney fees. In Virginia's <strong>pure contributory negligence</strong> system, a lawyer is especially critical: insurance adjusters aggressively search for any evidence of claimant fault (even 1%) to deny the claim entirely. A Virginia personal injury attorney can investigate crash facts, obtain police/witness reports, rebut contributory negligence defenses, navigate the Guest Statute (Va. Code § 8.01-63), calculate damages, and file formal complaints in <strong>Virginia Circuit Court</strong> if an insurer refuses a fair settlement."
      }
    ];
  }

  if (stateName === "Tennessee") {
    return [
      {
        question: "How does Tennessee's 50% modified comparative negligence rule work?",
        answer: "Under <strong>T.C.A. § 29-11-139</strong> (the Tennessee Comparative Fault Act), you can recover damages only if your fault is <strong>less than 50%</strong> (49% or lower). If you are <strong>50% or more at fault</strong>, you are <strong>completely barred from recovery ($0)</strong>. If you qualify for recovery, your award is reduced proportionally by your fault percentage. This is a 50% bar rule — distinct from the 51% bar used in many other states."
      },
      {
        question: "What is Tennessee's statute of limitations for car accidents?",
        answer: "Under <strong>T.C.A. § 28-3-104(a)(1)</strong>, personal injury lawsuits must be filed within <strong>1 year</strong> of the crash — the shortest SOL in the U.S. for car accidents. Property damage claims have a <strong>3-year</strong> deadline (<strong>T.C.A. § 28-3-105(a)(2)</strong>). <strong>Critical exception:</strong> If criminal charges are brought against the at-fault driver within 1 year, the personal injury SOL extends to <strong>2 years</strong> (<strong>T.C.A. § 28-3-104(a)(2)</strong>). Wrongful death: 1 year from date of death."
      },
      {
        question: "Does Tennessee cap pain and suffering damages?",
        answer: "Yes. Under the <strong>Tennessee Civil Justice Act of 2011 (T.C.A. § 29-39-102)</strong>, non-economic damages are capped at <strong>$750,000 per injured plaintiff</strong> for standard injuries. For <strong>catastrophic injuries</strong> (spinal cord injury causing paraplegia/quadriplegia, amputation of two limbs, third-degree burns over 40%+ of body/face, or wrongful death of a parent leaving minor children), the cap rises to <strong>$1,000,000</strong> (<strong>T.C.A. § 29-39-102(c)</strong>). A special verdict by the trier of fact is required for the catastrophic cap (<strong>T.C.A. § 29-39-103</strong>). These caps apply to all civil actions, including medical malpractice."
      },
      {
        question: "What are Tennessee's minimum auto insurance limits?",
        answer: "Under <strong>T.C.A. § 55-12-102</strong>, the minimums are <strong>25/50/15</strong> ($25,000 per person bodily injury, $50,000 per accident bodily injury, $15,000 property damage). These are minimum liability limits — policy limits represent maximum contractual obligations, not guaranteed settlement amounts."
      },
      {
        question: "Is Uninsured/Underinsured Motorist (UM/UIM) coverage required in Tennessee?",
        answer: "Under <strong>T.C.A. § 56-7-1201</strong>, insurers <strong>must offer</strong> UM/UIM coverage at limits equal to the liability limits. The named insured may reject in writing. UM/UIM applies when the at-fault driver lacks sufficient coverage. Given the 50% bar and damage caps, UM/UIM is an important safety net."
      },
      {
        question: "What is the police accident report threshold in Tennessee?",
        answer: "Under <strong>T.C.A. § 55-10-106</strong>, the driver must immediately notify law enforcement if the accident involves <strong>injury, death, or property damage of $50 or more</strong>. This is one of the lowest reporting thresholds in the country — police involvement is required in nearly every collision. A written report to the Department of Safety may also be required within 20 days (<strong>T.C.A. § 55-10-107</strong>)."
      },
      {
        question: "What are the government claim requirements in Tennessee?",
        answer: "<strong>State claims:</strong> Under the <strong>Tennessee Claims Commission Act (T.C.A. § 9-8-402)</strong>, a written notice of claim must be given to the <strong>Division of Claims and Risk Management</strong> as a condition precedent to recovery. The claim must be filed within the applicable statute of limitations (1 year for PI). The Claims Commission has exclusive jurisdiction. State liability capped at <strong>$300,000 per claimant / $1,000,000 per occurrence</strong> (<strong>T.C.A. § 9-8-307</strong>). <strong>Local government claims:</strong> Under the <strong>Governmental Tort Liability Act (T.C.A. § 29-20-101 et seq.)</strong>, immunity is removed for certain acts. Liability capped at <strong>$300,000 per person / $1,000,000 per occurrence</strong> (<strong>T.C.A. § 29-20-403</strong>). No punitive damages against government."
      },
      {
        question: "How does MedPay work in Tennessee?",
        answer: "Medical Payments (MedPay) coverage is <strong>optional</strong> in Tennessee. It provides first-party reimbursement for reasonable medical and funeral expenses regardless of fault, up to the policy limit (typically $1,000–$10,000). Unlike PIP in no-fault states, there is no requirement to carry MedPay, no loss-of-wage component, and no threshold to sue. It simply supplements health insurance or covers out-of-pocket costs while the liability claim is pending."
      },
      {
        question: "What happens if I share fault for an accident in Tennessee?",
        answer: "Under <strong>T.C.A. § 29-11-139</strong>, if your fault is <strong>49% or less</strong>, you can recover damages reduced by your fault percentage. If your fault is <strong>50% or more</strong>, you are <strong>completely barred from recovery ($0)</strong>. This is a strict 50% bar — even a 50/50 split means no recovery. Comparative fault applies to UM/UIM claims as well."
      },
      {
        question: "How does hiring a personal injury lawyer affect my Tennessee settlement?",
        answer: "Studies by the Insurance Research Council show that injury claimants represented by an attorney receive payouts 3 to 4 times higher on average than unrepresented claimants, even after paying attorney fees. In Tennessee's <strong>1-year statute of limitations</strong> and <strong>50% bar</strong> system, a lawyer is especially critical: the filing deadline is extremely short, and insurers aggressively argue for 50%+ fault to deny claims entirely. A Tennessee personal injury attorney can preserve evidence immediately, calculate damages under the statutory caps, navigate government claim notice requirements, and file formal complaints in <strong>Tennessee Circuit Court</strong> if an insurer refuses a fair settlement."
      }
    ];
  }

  if (stateName === "Colorado") {
    return [
      {
        question: "How does Colorado's 50% modified comparative negligence rule work?",
        answer: "Under <strong>C.R.S. § 13-21-111</strong>, you can recover damages only if your fault is <strong>less than 50%</strong> (49% or lower). If you are <strong>50% or more at fault</strong>, you are <strong>completely barred from recovery ($0)</strong>. If you qualify for recovery, your award is reduced proportionally by your fault percentage. This is a 50% bar rule — distinct from the 51% bar used in many other states. The jury returns a special verdict stating total damages and each party's negligence percentage."
      },
      {
        question: "What are Colorado's non-economic damage caps?",
        answer: "Under <strong>C.R.S. § 13-21-102.5</strong>, non-economic damages in general civil actions are capped at <strong>$642,180</strong> for claims accruing on or after January 1, 2024 (adjusted for inflation every two years per C.R.S. § 13-21-203.7). The court may increase this to <strong>$1,284,370</strong> upon proof by <strong>clear and convincing evidence</strong>. Separate caps apply for: medical malpractice (C.R.S. § 13-64-302: $1M total/$300k non-economic); wrongful death (C.R.S. § 13-21-203: $598,350); government claims (C.R.S. § 24-10-114: $424k/$1.145M)."
      },
      {
        question: "What is Colorado's statute of limitations for car accidents?",
        answer: "Under <strong>C.R.S. § 13-80-101(1)(n)</strong>, tort actions for bodily injury or property damage arising from motor vehicle use must be filed within <strong>3 years</strong> of the crash. Wrongful death: <strong>2 years</strong> from date of death (C.R.S. § 13-80-102). UM/UIM claims: 3 years from accident or 2 years from discovery of uninsured status, whichever is later (C.R.S. § 13-80-107.5). Government claims: 182-day notice under Colorado Governmental Immunity Act (C.R.S. § 24-10-109)."
      },
      {
        question: "What are Colorado's minimum auto insurance limits?",
        answer: "Under <strong>C.R.S. § 42-7-103</strong>, the minimums are <strong>25/50/15</strong> ($25,000 per person bodily injury, $50,000 per accident bodily injury, $15,000 property damage). These are minimum liability limits — policy limits represent maximum contractual obligations, not guaranteed settlement amounts."
      },
      {
        question: "Is Uninsured/Underinsured Motorist (UM/UIM) coverage required in Colorado?",
        answer: "Under <strong>C.R.S. § 10-4-609</strong>, insurers <strong>must offer</strong> UM/UIM coverage at limits equal to the bodily injury liability limits. The named insured may reject in writing. UM/UIM applies when the at-fault driver lacks sufficient coverage. Given the 50% bar and damage caps, UM/UIM is an important safety net."
      },
      {
        question: "What is the police accident report threshold in Colorado?",
        answer: "Under <strong>C.R.S. § 42-4-1606</strong>, the driver must immediately notify law enforcement if the accident involves <strong>injury, serious bodily injury, death, or any property damage</strong>. There is <strong>no minimum dollar threshold</strong> for property damage — any property damage triggers the reporting duty. Law enforcement must submit reports to the Department of Revenue within 5 days (C.R.S. § 42-4-1606(4))."
      },
      {
        question: "What are the government claim requirements in Colorado?",
        answer: "Under the <strong>Colorado Governmental Immunity Act (C.R.S. § 24-10-109)</strong>, a written notice of claim must be filed within <strong>182 days</strong> after discovery of the injury. For state claims, file with the <strong>Attorney General</strong>; for local entities, file with the <strong>governing body</strong>. This is a jurisdictional prerequisite — failure to comply forever bars the action. State/local liability capped at <strong>$424,000 per person / $1,145,000 per occurrence</strong> (C.R.S. § 24-10-114, inflation-adjusted). No punitive damages against government."
      },
      {
        question: "Does Colorado have a MedPay requirement?",
        answer: "Under <strong>C.R.S. § 10-4-601</strong>, insurers <strong>must offer</strong> at least <strong>$5,000 in Medical Payments (MedPay) coverage</strong>. The named insured may reject in writing. MedPay provides first-party reimbursement for reasonable medical expenses regardless of fault. Unlike PIP in no-fault states, there is no requirement to carry MedPay, no loss-of-wage component, and no threshold to sue."
      },
      {
        question: "What happens if I share fault for an accident in Colorado?",
        answer: "Under <strong>C.R.S. § 13-21-111</strong>, if your fault is <strong>49% or less</strong>, you can recover damages reduced by your fault percentage. If your fault is <strong>50% or more</strong>, you are <strong>completely barred from recovery ($0)</strong>. This is a strict 50% bar — even a 50/50 split means no recovery. <strong>Exemplary (punitive) damages are NOT reduced by comparative fault</strong> (C.R.S. § 13-21-111.5)."
      },
      {
        question: "How does hiring a personal injury lawyer affect my Colorado settlement?",
        answer: "Studies by the Insurance Research Council show that injury claimants represented by an attorney receive payouts 3 to 4 times higher on average than unrepresented claimants, even after paying attorney fees. In Colorado's <strong>50% bar</strong> system and with <strong>inflation-adjusted damage caps</strong>, a lawyer is especially critical: insurers aggressively argue for 50%+ fault to deny claims, and caps require careful calculation. A Colorado personal injury attorney can preserve evidence immediately, calculate damages under the statutory caps, navigate the 182-day government notice deadline, and file formal complaints in <strong>Colorado District Court</strong> if an insurer refuses a fair settlement."
      }
    ];
  }

  if (stateName === "Maryland") {
    return [
      {
        question: "How does Maryland's pure contributory negligence rule work?",
        answer: "Maryland is one of only five U.S. jurisdictions (with Alabama, North Carolina, Virginia, and D.C.) that follows the <strong>pure contributory negligence doctrine</strong>. Under this rule, if you are found to have contributed to the accident <strong>in any way whatsoever — even 1% — you are completely barred from recovering any damages</strong> from the other party. This is a common-law doctrine affirmed by the Maryland Court of Appeals in <em>Coleman v. Soccer Association of Columbia</em>, 432 Md. 679 (2013). You must prove the at-fault driver was 100% responsible to recover anything."
      },
      {
        question: "What are Maryland's non-economic damage caps?",
        answer: "Under <strong>Md. Courts & Judicial Proceedings § 11-108</strong>, non-economic damages are capped at <strong>$935,000</strong> (as of October 1, 2024) for personal injury. The cap increases by <strong>$15,000 each year on October 1</strong>. For <strong>wrongful death with 2+ beneficiaries</strong>, the cap is <strong>150% ($1,402,500)</strong>, shared among all beneficiaries. A <strong>survival action</strong> has a separate $935,000 cap, allowing combined recovery up to <strong>$2,337,500</strong>. Medical malpractice has a separate, lower cap under § 3-2A-09 ($875,000 in 2024)."
      },
      {
        question: "What is Maryland's statute of limitations for car accidents?",
        answer: "Under <strong>Md. Courts & Judicial Proceedings § 5-101</strong>, personal injury, property damage, and wrongful death lawsuits must be filed within <strong>3 years</strong> of the crash (or date of death for wrongful death). <strong>Government claims:</strong> State (Md. State Government § 12-106) — 1-year notice to Treasurer, $400k cap; Local (Md. Courts & Judicial Proceedings § 5-304) — 1-year notice (extended from 180 days in 2015), $400k/$800k caps."
      },
      {
        question: "What are Maryland's minimum auto insurance limits?",
        answer: "Under <strong>Md. Transportation § 17-103</strong>, the minimums are <strong>30/60/15</strong> ($30,000 per person bodily injury, $60,000 per accident bodily injury, $15,000 property damage). These are minimum liability limits — policy limits represent maximum contractual obligations, not guaranteed settlement amounts."
      },
      {
        question: "Is PIP coverage required in Maryland?",
        answer: "Yes. Under <strong>Md. Insurance § 19-505</strong>, <strong>$2,500 in Personal Injury Protection (PIP) is mandatory</strong> (full PIP) unless waived in writing for limited PIP. PIP covers medical expenses, 85% of lost wages, and essential services. It pays regardless of fault and is primary before health insurance."
      },
      {
        question: "Is Uninsured/Underinsured Motorist (UM/UIM) coverage required in Maryland?",
        answer: "Yes. Under <strong>Md. Insurance § 19-509</strong>, UM/UIM coverage is <strong>mandatory and must equal the liability limits</strong> (minimum 30/60/15) unless waived in writing. <strong>Enhanced Underinsured Motorist (EUIM) coverage</strong> under <strong>Md. Insurance § 19-509.1</strong> is the default (stacks on top of at-fault driver's limits) unless affirmatively waived in writing. Given the contributory negligence bar, UM/UIM/EUIM is a critical safety net."
      },
      {
        question: "What is the police accident report threshold in Maryland?",
        answer: "Under <strong>Md. Transportation § 20-107</strong>, the driver must file a written report with the Administration within <strong>15 days</strong> if the accident involves <strong>bodily injury or death</strong>. A written report is <strong>not required</strong> if the accident was investigated by a police officer and a report was filed with the Department of State Police. For property-damage-only accidents, no written report to the Administration is required."
      },
      {
        question: "What are the government claim requirements in Maryland?",
        answer: "<strong>State claims:</strong> Under the <strong>Maryland Tort Claims Act (Md. State Government § 12-106)</strong>, a written claim must be submitted to the <strong>State Treasurer or designee</strong> within <strong>1 year</strong> of injury. Suit must be filed within 3 years. Liability capped at <strong>$400,000 per claimant</strong> (Md. State Government § 12-104). <strong>Local government claims:</strong> Under the <strong>Local Government Tort Claims Act (Md. Courts & Judicial Proceedings § 5-304)</strong>, notice must be given within <strong>1 year</strong> (extended from 180 days in 2015). Notice to county commissioners/council or county attorney. Liability capped at <strong>$400,000 per claim / $800,000 per occurrence</strong> (Md. Courts & Judicial Proceedings § 5-303)."
      },
      {
        question: "Does Maryland cap punitive damages?",
        answer: "No. <strong>Maryland has no statutory cap on punitive damages</strong>. They are available for actual malice, fraud, or evil intent, and must be proven by clear and convincing evidence. Punitive damages are not considered 'non-economic damages' under § 11-108 and are not subject to that cap."
      },
      {
        question: "What happens if I share fault for an accident in Maryland?",
        answer: "Under Maryland's <strong>pure contributory negligence</strong> doctrine, if your fault is <strong>even 1%</strong>, you are <strong>completely barred from recovery ($0)</strong>. This is not a statutory rule but a common-law doctrine affirmed by the Court of Appeals. You must prove the at-fault driver was 100% responsible to recover anything. The <strong>last clear chance</strong> doctrine may provide an exception if the defendant had the last opportunity to avoid the accident."
      },
      {
        question: "How does hiring a personal injury lawyer affect my Maryland settlement?",
        answer: "Studies by the Insurance Research Council show that injury claimants represented by an attorney receive payouts 3 to 4 times higher on average than unrepresented claimants, even after paying attorney fees. In Maryland's <strong>pure contributory negligence</strong> system with <strong>inflation-adjusted damage caps</strong>, a lawyer is especially critical: insurers aggressively search for any evidence of claimant fault (even 1%) to deny the claim entirely, and the cap requires careful calculation. A Maryland personal injury attorney can preserve evidence immediately, calculate damages under the statutory caps, navigate the 1-year government notice deadlines, and file formal complaints in <strong>Maryland Circuit Court</strong> if an insurer refuses a fair settlement."
      }
    ];
  }

  if (stateName === "Louisiana") {
    return [
      {
        question: "How does Louisiana's comparative negligence rule work?",
        answer: "<strong>Until December 31, 2025 (Pure Comparative Fault):</strong> Under the pre-2026 version of <strong>La. Civ. Code Art. 2323</strong>, you can recover damages <strong>even if you are 99% at fault</strong> — your award is simply reduced by your fault percentage. <strong>Effective January 1, 2026 (Modified Comparative Fault with 51% Bar):</strong> Under <strong>Acts 2025, No. 15</strong> amending <strong>La. Civ. Code Art. 2323</strong>, if your fault is <strong>51% or greater, you are completely barred from recovery ($0)</strong>. If your fault is <strong>less than 51%</strong>, your award is reduced proportionally. This is a major shift from pure to modified comparative fault. The law applies prospectively to claims arising on or after January 1, 2026."
      },
      {
        question: "What is Louisiana's statute of limitations for car accidents?",
        answer: "<strong>Effective July 1, 2024 (2 Years):</strong> Under <strong>La. Civ. Code Art. 3493.11</strong> (enacted by <strong>Acts 2024, No. 423</strong>), personal injury (delictual) actions must be filed within <strong>2 years</strong> of the crash. This applies prospectively to claims arising on or after July 1, 2024. <strong>Prior law (old Art. 3492) provided only 1 year</strong> — the shortest in the U.S. <strong>Wrongful death:</strong> 1 year from date of death (<strong>La. Civ. Code Art. 2315.2</strong>). <strong>Crime of violence:</strong> 2 years (<strong>Art. 3493.10</strong>); sexual assault: 3 years."
      },
      {
        question: "Does Louisiana cap pain and suffering damages?",
        answer: "No. For standard car accident claims against private motorists, <strong>Louisiana imposes no statutory cap on non-economic damages</strong>. The only damage caps apply to: (1) <strong>Medical malpractice</strong> under <strong>La. R.S. 40:1231.2</strong> ($500,000 total, excluding future medical); (2) <strong>Government claims</strong> — recovery limited by legislative appropriation (<strong>La. R.S. 13:5106</strong>). Punitive damages are available only when authorized by statute (e.g., DUI under La. Civ. Code Art. 2315.4, intoxicated drivers under La. R.S. 32:1471)."
      },
      {
        question: "What are Louisiana's minimum auto insurance limits?",
        answer: "Under <strong>La. R.S. 32:861</strong>, the minimums are <strong>15/30/25</strong> ($15,000 per person bodily injury, $30,000 per accident bodily injury, $25,000 property damage). These are minimum liability limits — policy limits represent maximum contractual obligations, not guaranteed settlement amounts."
      },
      {
        question: "What is Louisiana's Direct Action Statute?",
        answer: "Under <strong>La. R.S. 22:1269</strong> (formerly R.S. 22:443), an injured party may bring a <strong>direct action against the insurer</strong> without first suing the insured, but <strong>only in specific circumstances</strong>: (1) insured's bankruptcy/insolvency, (2) service of citation attempted without success or insured refuses to defend within 180 days, (3) intra-family immunity (children/parents, married persons), (4) UM carrier, (5) insured's death, (6) insurer defending under reservation of rights or denying coverage. This right exists regardless of policy language forbidding direct action, provided the accident occurred in Louisiana."
      },
      {
        question: "Is Uninsured/Underinsured Motorist (UM/UIM) coverage required in Louisiana?",
        answer: "Under <strong>La. R.S. 22:1295</strong> (formerly 22:680), insurers <strong>must offer</strong> UM/UIM coverage at limits equal to the bodily injury liability limits. The named insured may reject in writing. UM/UIM applies when the at-fault driver lacks sufficient coverage."
      },
      {
        question: "What is the police accident report threshold in Louisiana?",
        answer: "Under <strong>La. R.S. 32:398</strong>, the driver must immediately notify law enforcement if the accident involves <strong>injury, death, or property damage of $500 or more</strong>. Written reports may also be required to the Department of Public Safety within 24 hours (<strong>La. R.S. 32:399</strong>). The $500 threshold is specific — any injury/death or $500+ property damage triggers the duty."
      },
      {
        question: "How does the 2025 comparative fault change (Acts 2025, No. 15) affect my claim?",
        answer: "<strong>Effective January 1, 2026</strong>, Louisiana switches from <strong>pure comparative fault</strong> (recover even at 99% fault) to <strong>modified comparative fault with a 51% bar</strong> under <strong>Acts 2025, No. 15</strong> amending <strong>La. Civ. Code Art. 2323</strong>. If you are <strong>51% or more at fault</strong>, you recover <strong>$0</strong>. If <strong>less than 51%</strong>, your damages are reduced proportionally. Claims arising before Jan 1, 2026 remain under pure comparative fault. The intentional tortfeasor exception (Art. 2323(C)) preserves full recovery if the other party acted intentionally."
      },
      {
        question: "Can I sue the insurance company directly in Louisiana?",
        answer: "Yes, under <strong>La. R.S. 22:1269</strong> (Louisiana's unique <strong>Direct Action Statute</strong>), you may sue the insurer directly in limited circumstances: insured's bankruptcy/insolvency, inability to serve the insured, intra-family immunity, UM carrier, insured's death, or insurer denying coverage/defending under reservation of rights. This is a powerful tool when the at-fault driver cannot be located or is judgment-proof."
      },
      {
        question: "How does hiring a personal injury lawyer affect my Louisiana settlement?",
        answer: "Studies by the Insurance Research Council show that injury claimants represented by an attorney receive payouts 3 to 4 times higher on average than unrepresented claimants, even after paying attorney fees. In Louisiana's <strong>evolving legal landscape</strong> (new 2-year SOL effective July 2024, modified comparative fault effective Jan 2026, direct action statute), a lawyer is especially critical: the filing deadline doubled but is still short, the comparative fault regime is changing, and the direct action statute provides unique leverage. A Louisiana personal injury attorney can preserve evidence immediately, navigate the direct action statute (La. R.S. 22:1269), calculate damages under the correct fault regime, and file formal petitions in <strong>Louisiana District Court</strong> if an insurer refuses a fair settlement."
      }
    ];
  }

  if (stateName === "Arizona") {
    return [
      {
        question: "How does Arizona's pure comparative negligence rule work?",
        answer: "Under <strong>A.R.S. § 12-2505</strong>, Arizona follows a <strong>pure comparative negligence</strong> system. You can recover damages <strong>even if you are 99% at fault</strong> — your award is simply reduced by your fault percentage. The defense of contributory negligence or assumption of risk is <strong>always a question of fact for the jury</strong>. There is <strong>no bar threshold</strong> — unlike modified comparative fault states (50% or 51% bars), Arizona allows recovery at any fault level below 100%. Exception: no comparative negligence for claimants who intentionally, willfully, or wantonly caused the injury (<strong>A.R.S. § 12-2505</strong>)."
      },
      {
        question: "Does Arizona cap pain and suffering damages?",
        answer: "<strong>No.</strong> Under <strong>Arizona Constitution Article II, Section 31</strong>, <strong>no law shall be enacted limiting the amount of damages to be recovered for causing the death or injury of any person</strong>. This constitutional provision makes legislative damage caps on non-economic damages (pain and suffering, emotional distress, loss of consortium) <strong>unconstitutional in Arizona</strong>. The Arizona Supreme Court has consistently struck down statutory caps under this provision. A crime victim exception was added by Proposition 114 (2012)."
      },
      {
        question: "What is Arizona's statute of limitations for car accidents?",
        answer: "Under <strong>A.R.S. § 12-542</strong>, personal injury, property damage, and wrongful death lawsuits must be filed within <strong>2 years</strong> of the crash (or date of death for wrongful death). <strong>Government claims:</strong> Under <strong>A.R.S. § 12-821.01</strong>, a notice of claim must be filed within <strong>180 days</strong> of accrual; claims are deemed denied after 60 days. The statute of limitations for suits against public entities is <strong>1 year</strong> (<strong>A.R.S. § 12-821</strong>). Minors/incompetent persons have 180 days after disability ceases to file notice (<strong>A.R.S. § 12-821.01(D)</strong>)."
      },
      {
        question: "What are Arizona's minimum auto insurance limits?",
        answer: "Under <strong>A.R.S. § 28-4009</strong> (effective July 1, 2020), the minimums are <strong>25/50/15</strong> ($25,000 per person bodily injury, $50,000 per accident bodily injury, $15,000 property damage). Prior limits were 15/30/10. These are minimum liability limits — policy limits represent maximum contractual obligations, not guaranteed settlement amounts."
      },
      {
        question: "Is Uninsured/Underinsured Motorist (UM/UIM) coverage required in Arizona?",
        answer: "Under <strong>A.R.S. § 20-259.01</strong>, insurers <strong>must offer</strong> UM/UIM coverage at limits equal to the bodily injury liability limits. The named insured may reject in writing. If UM/UIM is purchased, the minimum limits are 25/50 (matching the liability minimums). UM/UIM applies when the at-fault driver lacks sufficient coverage."
      },
      {
        question: "What is the police accident report threshold in Arizona?",
        answer: "Under <strong>A.R.S. § 28-667</strong>, a law enforcement officer must complete a written accident report if the accident results in <strong>bodily injury, death, or property damage in excess of $2,000</strong> (or issuance of a citation). For damage of $2,000 or less without injury/death/citation, a shortened report is completed. Drivers must immediately report accidents involving injury/death (<strong>A.R.S. § 28-663</strong>) and exchange information; failure to do so is a Class 3 misdemeanor."
      },
      {
        question: "What are the government claim requirements in Arizona?",
        answer: "Under <strong>A.R.S. § 12-821.01</strong>, a claim against a public entity or employee must be filed with the person authorized to accept service within <strong>180 days</strong> of accrual. Claims are deemed denied 60 days after filing unless expressly denied (<strong>A.R.S. § 12-821.01(E)</strong>). Suit must be filed within <strong>1 year</strong> (<strong>A.R.S. § 12-821</strong>). Notice to the State: Attorney General; local entities: authorized person per Az. R. Civ. P. 4.1. Minors/incompetent persons: 180 days after disability ceases (<strong>A.R.S. § 12-821.01(D)</strong>)."
      },
      {
        question: "What is Arizona's constitutional ban on damage caps?",
        answer: "<strong>Arizona Constitution Article II, Section 31</strong> provides: <strong>'No law shall be enacted in this state limiting the amount of damages to be recovered for causing the death or injury of any person'</strong> (with a crime victim exception added by Proposition 114, 2012). This constitutional provision makes <strong>legislative caps on non-economic damages unconstitutional</strong> for personal injury and wrongful death claims, including medical malpractice. It is one of the strongest anti-cap protections in the nation."
      },
      {
        question: "What happens if I share fault for an accident in Arizona?",
        answer: "Under <strong>A.R.S. § 12-2505</strong>, Arizona's <strong>pure comparative negligence</strong> means you can recover damages <strong>even if you are 99% at fault</strong>. Your recovery is reduced proportionally by your fault percentage. There is <strong>no 50% or 51% bar</strong> — you only lose recovery if you are 100% at fault. The jury determines fault percentages as a question of fact. Exception: intentional/willful/wanton conduct by claimant bars comparative negligence (<strong>A.R.S. § 12-2505</strong>)."
      },
      {
        question: "How does hiring a personal injury lawyer affect my Arizona settlement?",
        answer: "Studies by the Insurance Research Council show that injury claimants represented by an attorney receive payouts 3 to 4 times higher on average than unrepresented claimants, even after paying attorney fees. In Arizona's <strong>pure comparative negligence</strong> system with <strong>constitutional ban on damage caps</strong>, a lawyer is especially valuable: insurers aggressively argue for higher fault percentages to reduce payouts, and the absence of caps means full non-economic damages are recoverable. An Arizona personal injury attorney can preserve evidence, rebut comparative fault arguments, navigate the 180-day government notice deadline, and file formal complaints in <strong>Arizona Superior Court</strong> if an insurer refuses a fair settlement."
      }
    ];
  }

  if (stateName === "Idaho") {
    return [
      {
        question: "How does Idaho's 50% modified comparative negligence rule work?",
        answer: "Under <strong>Idaho Code § 6-801</strong>, you can recover damages only if your negligence was <strong>not as great as the defendant's</strong> — i.e., your fault is <strong>less than 50%</strong> (49% or lower). If you are <strong>50% or more at fault</strong> (your negligence is equal to or greater than the defendant's), you are <strong>completely barred from recovery ($0)</strong>. If you qualify for recovery, your award is reduced proportionally by your fault percentage. The jury returns special verdicts with total damages and each party's negligence percentage (<strong>Idaho Code § 6-802</strong>)."
      },
      {
        question: "What is Idaho's non-economic damage cap?",
        answer: "Under <strong>Idaho Code § 6-1603</strong>, non-economic damages are capped at a base of <strong>$250,000 (2003)</strong>, adjusted annually for inflation by the <strong>Idaho Industrial Commission</strong> based on the average annual wage (<strong>Idaho Code § 72-409(2)</strong>). As of <strong>July 1, 2025</strong>, the cap is <strong>$509,013</strong>; effective <strong>July 1, 2026</strong>, it will be <strong>$538,425</strong>. The cap is aggregate per claimant. Exceptions: no cap for willful/reckless misconduct or felony conduct (<strong>Idaho Code § 6-1603(4)</strong>). Jury is not informed of the cap (<strong>Idaho Code § 6-1603(3)</strong>)."
      },
      {
        question: "What is Idaho's statute of limitations for car accidents?",
        answer: "Under <strong>Idaho Code § 5-219(4)</strong>, personal injury lawsuits must be filed within <strong>2 years</strong> of the crash. Property damage claims have a <strong>3-year</strong> deadline (<strong>Idaho Code § 5-218</strong>). Wrongful death: <strong>2 years</strong> from date of death (<strong>Idaho Code § 5-311</strong>). <strong>Government claims:</strong> 180-day notice to State (Idaho Code § 6-905) or political subdivision (Idaho Code § 6-906); 2-year suit deadline (Idaho Code § 6-911). <strong>Tolling for minors:</strong> Tolled until earlier of 6 years post-injury or 18th birthday (Idaho Code § 5-230)."
      },
      {
        question: "What are Idaho's minimum auto insurance limits?",
        answer: "Under <strong>Idaho Code § 49-117</strong>, the minimums are <strong>25/50/15</strong> ($25,000 per person bodily injury, $50,000 per accident bodily injury, $15,000 property damage). These are minimum liability limits — policy limits represent maximum contractual obligations, not guaranteed settlement amounts."
      },
      {
        question: "Is Uninsured/Underinsured Motorist (UM/UIM) coverage required in Idaho?",
        answer: "Under <strong>Idaho Code § 41-2502</strong>, insurers <strong>must offer</strong> UM and UIM bodily injury coverage at limits <strong>equal to the liability limits</strong> (minimum 25/50). The named insured may reject either or both coverages in writing or electronic record; rejection applies to all renewals/replacements. A standard disclosure form approved by the Director of Insurance must be provided at new policy issuance (effective Jan 1, 2009). UM/UIM applies when the at-fault driver lacks sufficient coverage."
      },
      {
        question: "What is the police accident report threshold in Idaho?",
        answer: "Under <strong>Idaho Code § 49-1305</strong>, the driver must immediately notify law enforcement if the accident involves <strong>injury, death, or property damage in excess of $1,500</strong> (increased from $500 in 2005). Notice to local police (if in a city) or county sheriff/state police (if outside city). Failure to report is a misdemeanor."
      },
      {
        question: "What are the government claim requirements in Idaho?",
        answer: "Under the <strong>Idaho Tort Claims Act (Idaho Code § 6-901 et seq.)</strong>: <strong>State claims</strong> (Idaho Code § 6-905) — 180-day notice to Secretary of State; <strong>Local government claims</strong> (Idaho Code § 6-906) — 180-day notice to clerk/secretary of political subdivision. Both have <strong>2-year suit deadline</strong> (Idaho Code § 6-911). Total damages capped at <strong>$500,000 per claimant</strong> (Idaho Code § 6-918). <strong>Minors:</strong> 180 days after 18th birthday to file notice (Idaho Code § 6-906A)."
      },
      {
        question: "Does Idaho cap pain and suffering damages in car accident cases?",
        answer: "Yes. Under <strong>Idaho Code § 6-1603</strong>, non-economic damages are capped at an inflation-adjusted amount (<strong>$509,013 as of July 1, 2025</strong>; <strong>$538,425 as of July 1, 2026</strong>). The base $250,000 cap (2003) is adjusted annually by the Idaho Industrial Commission per Idaho Code § 72-409(2). <strong>Exceptions:</strong> No cap for willful/reckless misconduct or felony conduct (Idaho Code § 6-1603(4)). The 50% comparative fault bar (Idaho Code § 6-801) acts as a total recovery bar at 50%+ fault."
      },
      {
        question: "What happens if I share fault for an accident in Idaho?",
        answer: "Under <strong>Idaho Code § 6-801</strong>, if your fault is <strong>49% or less</strong> (your negligence is 'not as great as' the defendant's), you can recover damages reduced by your fault percentage. If your fault is <strong>50% or more</strong>, you are <strong>completely barred from recovery ($0)</strong>. This is a strict 50% bar — even a 50/50 split means no recovery. <strong>Several liability (Idaho Code § 6-803):</strong> Each defendant liable only for their proportionate share, except for concert of action/agency."
      },
      {
        question: "How does hiring a personal injury lawyer affect my Idaho settlement?",
        answer: "Studies by the Insurance Research Council show that injury claimants represented by an attorney receive payouts 3 to 4 times higher on average than unrepresented claimants, even after paying attorney fees. In Idaho's <strong>50% bar</strong> system with <strong>inflation-adjusted damage caps</strong>, a lawyer is especially critical: insurers aggressively argue for 50%+ fault to deny claims entirely, and the cap requires careful calculation. An Idaho personal injury attorney can preserve evidence immediately, calculate damages under the statutory cap, navigate the 180-day government notice deadline, and file formal complaints in <strong>Idaho District Court</strong> if an insurer refuses a fair settlement."
      }
    ];
  }

  if (stateName === "Hawaii") {
    return [
      {
        question: "How does Hawaii's 51% modified comparative negligence rule work?",
        answer: "Under <strong>HRS § 663-31</strong>, you can recover damages as long as your negligence is <strong>not greater than the negligence of the defendant(s)</strong> — i.e., your fault is <strong>50% or less</strong>. If your negligence is <strong>51% or greater</strong> (greater than the defendant's), you are <strong>completely barred from recovery ($0)</strong>. If you qualify for recovery, your award is reduced proportionally by your fault percentage. The court/jury returns special verdicts with total damages and each party's negligence percentage (<strong>HRS § 663-31(b)</strong>). The 'known or obvious danger' defense is no longer viable in Hawaii."
      },
      {
        question: "What is Hawaii's no-fault PIP coverage and what does it pay?",
        answer: "Under <strong>HRS § 431:10C-103.5</strong>, every motor vehicle insurance policy must include at least <strong>$10,000 in Personal Injury Protection (PIP)</strong> per person. PIP pays medical and rehabilitation costs regardless of fault. Proof of PIP coverage must be carried when driving. Optional additional PIP coverage can be purchased for higher limits."
      },
      {
        question: "What is the threshold to sue for pain and suffering in Hawaii?",
        answer: "Under <strong>HRS § 431:10C-306</strong>, you cannot sue the at-fault driver for non-economic damages unless your injuries meet <strong>one of these thresholds</strong>: (a) PIP benefits exceed <strong>$5,000</strong>; (b) <strong>significant and permanent loss of the use of a body part or body function</strong>; (c) <strong>serious permanent disfigurement</strong> causing mental or emotional suffering; or (d) <strong>death</strong>. This is a monetary/verbal threshold hybrid."
      },
      {
        question: "What are Hawaii's minimum auto insurance limits?",
        answer: "Under <strong>HRS § 431:10C-104</strong>, current minimums are <strong>20/40/10</strong> ($20,000 per person bodily injury, $40,000 per accident bodily injury, $10,000 property damage). <strong>Effective January 1, 2026, limits increase to 40/80/20</strong> ($40,000 per person / $80,000 per accident bodily injury, $20,000 property damage) per CCA Hawaii FAQ. These are minimum liability limits — policy limits represent maximum contractual obligations, not guaranteed settlement amounts."
      },
      {
        question: "Is Uninsured/Underinsured Motorist (UM/UIM) coverage required in Hawaii?",
        answer: "Under <strong>HRS § 431:10C-301(b)(3)-(4)</strong>, UM and UIM coverage <strong>must be offered</strong> at limits equal to the bodily injury liability limits (minimum 20/40, becoming 40/80 in 2026). The named insured may reject in writing. UM/UIM applies when the at-fault driver lacks sufficient coverage."
      },
      {
        question: "What is the statute of limitations for a Hawaii car accident?",
        answer: "Under <strong>HRS § 657-7</strong>, personal injury and property damage lawsuits must be filed within <strong>2 years</strong> of the crash. Wrongful death: <strong>2 years</strong> from date of death (<strong>HRS § 663-3</strong>). <strong>Government claims:</strong> State (HRS § 662-4) — 2 years; County (HRS § 46-72) — 2 years notice (2006 six-month limit held unconstitutional). Insurance contract claims: 2 years (<strong>HRS § 431:10C-315</strong>). Tolled for minors/insanity/imprisonment (<strong>HRS § 657-13</strong>)."
      },
      {
        question: "Does Hawaii cap pain and suffering damages?",
        answer: "Yes. Under <strong>HRS § 663-8.7</strong>, damages recoverable for <strong>pain and suffering</strong> (as defined in HRS § 663-8.5) are capped at <strong>$375,000</strong>. This cap has been in place since 1986 (Act 2) and last affirmed in 1995 (Act 130). <strong>Exceptions:</strong> The cap does not apply to tort actions enumerated in <strong>HRS § 663-10.9(2)</strong> (certain electric utility actions). The 51% bar (HRS § 663-31) acts as a total recovery bar at 51%+ fault."
      },
      {
        question: "What are the government claim requirements in Hawaii?",
        answer: "<strong>State claims:</strong> Under the <strong>State Tort Liability Act (HRS § 662-4)</strong>, a tort claim against the State must be filed within <strong>2 years</strong> after the claim accrues. No pre-judgment interest or punitive damages against the State (<strong>HRS § 662-2</strong>). <strong>County claims:</strong> Under <strong>HRS § 46-72</strong>, written notice must be given to the county clerk/council chair within <strong>2 years</strong> (the 2006 six-month limit was held unconstitutional in <em>Cox v. City & County of Honolulu</em>, 115 H. 1 (2007)). Same 2-year SOL applies."
      },
      {
        question: "What is the police accident report threshold in Hawaii?",
        answer: "Under <strong>HRS § 291C-12</strong>, the driver must immediately report any accident resulting in <strong>bodily injury, death, or property damage exceeding $3,000</strong> (or any amount if a government vehicle is involved). Police may also require a written report within 24 hours (<strong>HRS § 291C-13</strong>). The $3,000 threshold is specific — earlier sources citing $500–$1,000 are outdated."
      },
      {
        question: "How does hiring a personal injury lawyer affect my Hawaii settlement?",
        answer: "Studies by the Insurance Research Council show that injury claimants represented by an attorney receive payouts 3 to 4 times higher on average than unrepresented claimants, even after paying attorney fees. In Hawaii's <strong>no-fault PIP system</strong> with <strong>$5,000 tort threshold</strong> and <strong>$375,000 pain and suffering cap</strong>, a lawyer is especially critical: insurers aggressively argue the threshold isn't met or the cap applies, and comparative fault arguments can trigger the 51% bar. A Hawaii personal injury attorney can document injuries to meet the HRS § 431:10C-306 threshold, calculate damages under the statutory cap, navigate government claim deadlines, and file formal complaints in <strong>Hawaii Circuit Court</strong> if an insurer refuses a fair settlement."
      }
    ];
  }

  if (stateName === "Washington") {
    return [
      {
        question: "How does Washington's pure comparative negligence rule work?",
        answer: "Under <strong>RCW 4.22.005</strong>, Washington follows a <strong>pure comparative negligence</strong> system. You can recover damages <strong>even if you are 99% at fault</strong> — your award is simply reduced by your fault percentage. The defense of contributory negligence does not bar recovery; it only reduces damages proportionally. There is <strong>no bar threshold</strong> — unlike modified comparative fault states (50% or 51% bars), Washington allows recovery at any fault level below 100%. The jury returns special verdicts with total damages and each party's negligence percentage (<strong>RCW 4.22.070</strong>)."
      },
      {
        question: "Does Washington cap pain and suffering damages?",
        answer: "<strong>No.</strong> Washington has <strong>no statutory cap on non-economic damages</strong> for car accident claims. The Washington Supreme Court struck down damage caps as unconstitutional under the state constitution's right to trial by jury (<strong>Sofie v. Fibreboard Corp.</strong>, 112 Wn.2d 636 (1989)). This applies to all personal injury claims, including medical malpractice. Punitive damages are generally not allowed in Washington tort actions unless specifically authorized by statute."
      },
      {
        question: "What is Washington's statute of limitations for car accidents?",
        answer: "Under <strong>RCW 4.16.080(2)</strong>, personal injury, property damage, and wrongful death lawsuits must be filed within <strong>3 years</strong> of the crash (or date of death for wrongful death). <strong>Government claims:</strong> State claims (RCW 4.92.100) — present to Office of Risk Management, 60-day waiting period before suit, 3-year SOL; Local claims (RCW 4.96.020) — 60-day waiting period, 3-year SOL. <strong>Tolling:</strong> Tolled for minors/disability (RCW 4.16.190) and defendant absence (RCW 4.16.180)."
      },
      {
        question: "What are Washington's minimum auto insurance limits?",
        answer: "Under <strong>RCW 46.29.090</strong>, the minimums are <strong>25/50/10</strong> ($25,000 per person bodily injury, $50,000 per accident bodily injury, $10,000 property damage). These are minimum liability limits — policy limits represent maximum contractual obligations, not guaranteed settlement amounts."
      },
      {
        question: "Is Uninsured/Underinsured Motorist (UM/UIM) coverage required in Washington?",
        answer: "Under <strong>RCW 48.22.030</strong>, insurers <strong>must offer</strong> UM/UIM coverage at limits <strong>equal to the bodily injury liability limits</strong>. The named insured may reject in writing. The offer must be made on new policies (not renewals). UIM coverage applies when the at-fault driver lacks sufficient coverage."
      },
      {
        question: "Is PIP coverage required in Washington?",
        answer: "No. Under <strong>RCW 48.22.085</strong>, insurers <strong>must offer</strong> PIP coverage (minimum $10,000), but it is <strong>optional</strong>. Rejection must be in writing. PIP covers medical expenses, 85% of lost wages (up to $200/week), and essential services. It is not mandatory to carry, but the offer is mandatory."
      },
      {
        question: "What is the police accident report threshold in Washington?",
        answer: "Under <strong>RCW 46.52.030</strong>, the driver must report any accident involving <strong>injury, death, or property damage of $500 or more</strong> (the threshold is set by rule of the Chief of the Washington State Patrol, currently $500). Reports must be made within 4 days. Law enforcement officers who investigate must also submit reports. Failure to report is a traffic infraction."
      },
      {
        question: "What are the government claim requirements in Washington?",
        answer: "<strong>State claims:</strong> Under <strong>RCW 4.92.100</strong>, a tort claim against the State must be presented to the <strong>Office of Risk Management</strong> on the standard tort claim form. No suit until <strong>60 days</strong> after presentment (RCW 4.92.110); 3-year SOL applies. <strong>Local government claims:</strong> Under <strong>RCW 4.96.020</strong>, present claim to the appropriate local authority; 60-day waiting period before suit; 3-year SOL. Both State and local claims follow the standard 3-year SOL (RCW 4.16.080)."
      },
      {
        question: "What happens if I share fault for an accident in Washington?",
        answer: "Under <strong>RCW 4.22.005</strong>, Washington's <strong>pure comparative negligence</strong> means you can recover damages <strong>even if you are 99% at fault</strong>. Your recovery is reduced proportionally by your fault percentage. There is <strong>no 50% or 51% bar</strong> — you only lose recovery if you are 100% at fault. The jury determines fault percentages as a question of fact (<strong>RCW 4.22.070</strong>)."
      },
      {
        question: "How does hiring a personal injury lawyer affect my Washington settlement?",
        answer: "Studies by the Insurance Research Council show that injury claimants represented by an attorney receive payouts 3 to 4 times higher on average than unrepresented claimants, even after paying attorney fees. In Washington's <strong>pure comparative negligence</strong> system with <strong>no damage caps</strong>, a lawyer is especially valuable: insurers aggressively argue for higher fault percentages to reduce payouts, and the absence of caps means full non-economic damages are recoverable. A Washington personal injury attorney can preserve evidence, rebut comparative fault arguments, navigate the 60-day government notice waiting period, and file formal complaints in <strong>Washington Superior Court</strong> if an insurer refuses a fair settlement."
      }
    ];
  }

  const faqs = [
    {
      question: `How is a car accident settlement calculated in ${stateName}?`,
      answer: `Settlements in ${stateName} may be evaluated by considering documented economic losses (including medical treatments and lost income), injury impact, evidence, applicable state fault laws, and available insurance coverage. The formula used in this calculator provides an illustrative educational estimate and does not represent a universal insurance company formula or statutory guarantee.`
    }
  ];

  // Negligence FAQ
  let negligenceAnswer = "";
  if (negligenceRule === "contributory") {
    negligenceAnswer = `Under ${stateName}'s strict pure contributory negligence rule, sharing even 1% of the fault for the crash completely bars you from recovering any compensation. You must prove the other motorist was 100% responsible to receive a payout.`;
  } else if (negligenceRule === "pure") {
    negligenceAnswer = `Under ${stateName}'s pure comparative negligence system, you can recover damages even if you are 99% responsible. However, your final payout is reduced in proportion to your fault. For example, if you are found 20% responsible for a collision, your settlement check will be docked by 20%.`;
  } else {
    const limitPct = negligenceRule === "modified_50" ? "50%" : "51%";
    const cutoffText = negligenceRule === "modified_50" ? "50% or more" : "51% or more";
    negligenceAnswer = `Under the ${limitPct} modified comparative negligence rule enforced by ${statuteRef}, you can recover compensation only if your fault is less than ${limitPct} (49% or less for the 50% bar, 50% or less for the 51% bar). If your share of responsibility meets or exceeds the threshold, you recover nothing. If you qualify for recovery, your award is reduced by your fault share.`;
  }

  faqs.push({
    question: `What happens if I share fault for an accident in ${stateName}?`,
    answer: negligenceAnswer
  });

  // Deadline FAQ
  faqs.push({
    question: `How long do I have to file a personal injury claim in ${stateName}?`,
    answer: `The standard statute of limitations to file a car accident lawsuit in the ${courtName} is <strong>${statuteOfLimitations} years</strong> from the date of the collision. If your claim is against a municipal or state government entity (e.g., a city transit bus), a notice of claim must be filed much earlier, in accordance with ${stateName} administrative deadlines.`
  });

  // Dynamic Q4: What damages can I recover?
  faqs.push({
    question: `What types of damages can I recover in a ${stateName} car accident claim?`,
    answer: `You can recover two categories of compensatory damages. <strong>Economic damages</strong> include concrete financial losses like ambulance fees, surgeries, physical therapy, prescription medication, lost wages, and vehicle repair costs. <strong>Non-economic damages</strong> cover subjective losses like physical pain, emotional distress, loss of life enjoyment, and loss of consortium.`
  });

  // Dynamic Q5: Passenger claims
  faqs.push({
    question: `Can I recover compensation if I was an injured passenger in ${stateName}?`,
    answer: `Yes. Passengers are almost never at fault for a car accident. In ${stateName}, you can file a claim against the insurance policy of the driver of the car you were in, or the policy of the other driver who caused the collision. If you have your own auto insurance policy, you may also access medical payments or PIP benefits.`
  });

  // Dynamic Q6: DMV/Police reporting
  faqs.push({
    question: `Do I need to file a police report or report the crash to the state in ${stateName}?`,
    answer: `Under ${stateName} law, you are generally required to report any motor vehicle accident to local police immediately if it results in bodily injury, death, or property damage exceeding statutory limits (typically $500 to $1,000). A formal police report serves as critical neutral evidence for your insurance settlement.`
  });

  // Dynamic Q7: Damage Caps
  let damageCapText = "";
  if (damageCap !== null) {
    if (stateName === "Kansas") {
      damageCapText = `Kansas enacted a statutory cap on non-economic damages (pain and suffering) under K.S.A. § 60-19a02, currently set at $350,000 for causes of action accruing on or after July 1, 2022. However, the Kansas Supreme Court held this cap <strong>facially unconstitutional</strong> under Section 5 of the Kansas Constitution Bill of Rights in <em>Hilburn v. Enerpipe Ltd.</em>, 309 Kan. 1127, 442 P.3d 509 (2019). The Court ruled the cap intrudes upon the jury's determination of compensation owed to personal injury plaintiffs. As a result, the statutory cap is unenforceable for ordinary personal injury claims, including motor vehicle accidents. The statute remains published but has no operative effect. Medical malpractice and wrongful death actions are governed by separate statutory frameworks (K.S.A. § 60-3407 and § 60-1903).`;
    } else if (stateName === "Oregon") {
      damageCapText = `No. For standard personal injury and car accident claims against private motorists, Oregon does not impose a statutory cap on non-economic damages (pain and suffering). The $500,000 limit in <strong>ORS 31.710(1)</strong> applies only to <strong>wrongful-death</strong> actions. The statute was narrowed to wrongful-death claims by the 2021 Legislature (2021 c. 478 § 1) after the Oregon Supreme Court held in <em>Busch v. McInnis Waste Systems, Inc.</em>, 366 Or. 628, 468 P.3d 419 (2020), that applying the former cap to a severely injured personal-injury plaintiff violated the remedy clause of Article I, Section 10 of the Oregon Constitution. Even in wrongful-death cases, the cap remains subject to as-applied constitutional challenges.`;
    } else {
      damageCapText = `Yes. ${stateName} imposes statutory caps on certain non-economic damages, particularly under specific categories such as medical malpractice or against municipal government agencies. Under the code, these limits restrict general damages.`;
    }
  } else {
    damageCapText = `No. ${stateName} does not impose legislative limits or caps on pain and suffering or general damages resulting from standard passenger vehicle car accidents. You can pursue the full value of your non-economic damages.`;
  }
  faqs.push({
    question: `Does ${stateName} place caps on pain and suffering damages?`,
    answer: damageCapText
  });

  // Dynamic Q8: Hiring a lawyer
  faqs.push({
    question: `How does hiring a personal injury lawyer affect my settlement in ${stateName}?`,
    answer: `Studies by the Insurance Research Council show that injury claimants represented by an attorney receive payouts 3 to 4 times higher on average than unrepresented claimants, even after paying attorney fees. A lawyer handles negotiations, gathers evidence, and files formal complaints in the ${courtName} to protect your rights.`
  });

  return faqs;
}
