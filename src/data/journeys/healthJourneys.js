export const HEALTH_JOURNEYS = {
  'health-cxo-1': [
    {
      step: 1,
      stage: 'SLA Radar',
      shortLabel: 'IRDAI 1h/3h Mandate Breaches',
      friction: 'Hospital TPA desks email chaotic 80-page scanned bills at peak discharge hours, causing 6–12 hour delays that violate IRDAI 1-hour pre-auth and 3-hour final discharge mandates.',
      howSolved: 'Gemini Multimodal parses every incoming NHCX discharge packet in under 45 seconds—reading handwritten doctor notes, lab sheets, and itemized pharmacy bills automatically so clean claims approve in minutes and SLA compliance is tracked live on the COO dashboard.',
      agentId: '#12',
      agentLabel: '<60m Cashless Discharge',
      valueHighlight: '100% IRDAI 1h/3h SLA hit',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Bill Leakage',
      shortLabel: 'Inflated & Forged Hospital Bills',
      friction: 'Over-billed consumables, unbundled surgical packages, and subtly altered diagnostic invoices leak 5–8% of paid claims while manual audit teams can only inspect a tiny sample post-payout.',
      howSolved: 'Before money leaves the bank, the trust engine cross-checks every billed line item against negotiated PPN hospital tariffs, clinical necessity guidelines, and pixel-forensic authenticity—clearing 95% of genuine hospital claims instantly while flagging anomalous patterns silently to SIU.',
      agentId: '#04',
      agentLabel: 'Trust & Forensic SIU',
      valueHighlight: '−5% inflated bill leakage',
      autonomy: 'L3'
    },
    {
      step: 3,
      stage: 'TPA Seams',
      shortLabel: 'Manual Hospital Query Ping-Pong',
      friction: 'Fragmented TPA portals, email threads, and missing attachments create 3–4 rounds of back-and-forth queries per hospitalization, frustrating both patients and hospital CFOs.',
      howSolved: 'An action-ready NHCX and PAS integration layer validates required clinical documents at the moment of hospital upload and writes clean reserve/approval transactions directly into legacy cores without brittle RPA scripts.',
      agentId: 'E1',
      agentLabel: 'Action-Ready Product Core',
      valueHighlight: '−65% TPA query loops',
      autonomy: 'L4'
    },
    {
      step: 4,
      stage: 'Call Surge',
      shortLabel: 'Anxious Discharge Status Calls',
      friction: 'Families call contact centers five times during a single discharge waiting for updates, overwhelming BPO queues and driving down CSAT even when the claim is approved.',
      howSolved: 'The omnichannel journey fabric pushes live stage-by-stage WhatsApp discharge updates automatically and hands distressed callers directly to senior human Controllers pre-briefed with the exact bill status.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: '−58% status-check calls',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Board Audit',
      shortLabel: 'Fragmented Claims Data Silos',
      friction: 'Claims, TPA, and grievance logs sit across disconnected databases, forcing ops leaders to wait weeks for monthly Excel reconciliations on hospital turnaround and deduction disputes.',
      howSolved: 'The Policy Intelligence Layer streams unified claim-level lineage, deduction clauses, and grievance root causes into BigQuery in real time so leadership spots bottleneck hospitals within hours.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: 'Real-time TPA & SLA KPIs',
      autonomy: 'L2–L3'
    }
  ],

  'health-cxo-2': [
    {
      step: 1,
      stage: 'Buy Clarity',
      shortLabel: 'Cheapest-Plan Regret & Churn',
      friction: 'Retail buyers choose the lowest headline premium on comparison sites without understanding room-rent caps or waiting periods, triggering hostile disputes and renewal churn after their first claim.',
      howSolved: 'Hick’s Law conversational guidance simplifies 40-row rate tables into 3 transparent GenUI trade-off cards in plain Hindi or English—matching families to zero-regret coverage upfront so early claim disputes collapse.',
      agentId: 'E5',
      agentLabel: 'AI Decision & Compare',
      valueHighlight: '+18 pts first-claim trust',
      autonomy: 'L2–L3'
    },
    {
      step: 2,
      stage: 'Prevent MLR',
      shortLabel: 'Reactive Sick-Care Hospitalizations',
      friction: 'With zero member engagement between renewals, silent chronic conditions like diabetes, hypertension, and cardiac risk escalate into avoidable high-cost ICU admissions that inflate Medical Loss Ratio.',
      howSolved: 'A daily vernacular Health Care Navigator interprets uploaded lab reports, sends timely refill and screening nudges, and steers high-risk cohorts to preventive network care before an emergency occurs.',
      agentId: '#11',
      agentLabel: 'Health Care Navigator',
      valueHighlight: '−18% avoidable ER / MLR',
      autonomy: 'L3'
    },
    {
      step: 3,
      stage: 'High-Cost Care',
      shortLabel: 'Unplanned Oncology & Maternity Drift',
      friction: 'Complex multi-month specialty episodes suffer fragmented clinic handoffs and uncoordinated billing, driving both severe patient anxiety and unpredictable medical inflation.',
      howSolved: 'The Specialty Journey OS enrolls diagnosed members into a single bundled care plan with pre-negotiated outcome-based network centers and a dedicated human nurse concierge overseeing every cycle.',
      agentId: '#13',
      agentLabel: 'Specialty Journey OS',
      valueHighlight: '+22 pts renewal loyalty',
      autonomy: 'L3'
    },
    {
      step: 4,
      stage: 'Pre-Care Steer',
      shortLabel: 'Out-of-Network Tariff Shock',
      friction: 'Patients check into high-markup non-PPN hospitals blindly because they have no easy way to compare covered cashless hospital quality and out-of-pocket costs beforehand.',
      howSolved: 'Before planned procedures, the Cost Transparency OS shows exact insurer-vs-patient cost splits across nearby network hospitals, steering members organically to higher-quality, preferred-tariff centers.',
      agentId: '#10',
      agentLabel: 'Health Cost Transparency',
      valueHighlight: '+31% PPN network steering',
      autonomy: 'L2–L3'
    },
    {
      step: 5,
      stage: 'Group Growth',
      shortLabel: 'Silent Corporate Benefit Churn',
      friction: 'Employers switch group health carriers over a 3% price cut because employees rarely use or appreciate the wellness and OPD benefits already funded in their policy.',
      howSolved: 'The Benefits Intelligence OS proactively activates unused employee checkups and OPD credits inside Slack/WhatsApp, proving measurable workforce health ROI to corporate CFOs at renewal.',
      agentId: '#09',
      agentLabel: 'Benefits Intelligence OS',
      valueHighlight: '+24% Group Health NRR',
      autonomy: 'L3'
    }
  ],

  'health-cx-1': [
    {
      step: 1,
      stage: 'Pre-Admit',
      shortLabel: 'Hidden Room-Rent & Co-Pay Traps',
      friction: 'Before a planned surgery, a family has no idea whether choosing a single private room will trigger a 30% proportionate deduction across the entire hospital bill.',
      howSolved: 'The family types the surgery and hospital name on WhatsApp; Gemini reads their exact policy wording and renders a plain-language rupee breakdown comparing ward vs. private room out-of-pocket costs before admission.',
      agentId: '#10',
      agentLabel: 'Health Cost Transparency',
      valueHighlight: 'Zero surprise shortfall',
      autonomy: 'L2–L3'
    },
    {
      step: 2,
      stage: 'Admit Auth',
      shortLabel: 'Anxious Cashless Pre-Auth Wait',
      friction: 'Sitting at an admission counter with a sick parent, families face hours of uncertainty waiting for initial cashless approval and are pressured to pay large cash deposits.',
      howSolved: 'Gemini reads the doctor’s admission note and policy waiting-period clauses in seconds, issuing a grounded cashless pre-authorization directly to the hospital NHCX desk so admission proceeds smoothly without cash deposit panic.',
      agentId: '#12',
      agentLabel: '<60m Cashless Discharge',
      valueHighlight: '<15 min admission pre-auth',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Live Care',
      shortLabel: 'Black-Box Treatment Updates',
      friction: 'During a 4-day inpatient stay, families have zero visibility into interim bill limits, enhancement requests, or what daily consumables are covered.',
      howSolved: 'The omnichannel companion sends calm, reassuring WhatsApp milestone cards whenever the hospital submits an interim enhancement, keeping the family informed without ever calling a helpline.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: 'Live WhatsApp care feed',
      autonomy: 'L3–L4'
    },
    {
      step: 4,
      stage: 'Discharge',
      shortLabel: '6–12 Hour Discharge Lobby Wait',
      friction: 'Even after the doctor signs discharge at 11 AM, recovered patients sit exhausted in hospital beds until 7 PM waiting for manual itemized bill scrutiny.',
      howSolved: 'Clinical Document AI audits the entire 80-page final bill against negotiated tariffs in under a minute, clearing clean claims automatically and presenting any exact non-payable item transparently so the patient goes home within the hour.',
      agentId: '#12',
      agentLabel: '<60m Cashless Discharge',
      valueHighlight: 'Home in <60 minutes',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Recovery',
      shortLabel: 'Post-Hospitalization Follow-Up Lost',
      friction: 'Families forget to claim covered 60-day post-hospitalization pharmacy bills and follow-up diagnostics, and struggle to manage recovery instructions at home.',
      howSolved: 'The Specialty Journey OS automatically reminds the family to snap post-discharge pharmacy receipts for instant reimbursement and schedules a warm nurse concierge recovery check-in.',
      agentId: '#13',
      agentLabel: 'Specialty Journey OS',
      valueHighlight: '1-snap post-care claims',
      autonomy: 'L3'
    }
  ],

  'health-cx-2': [
    {
      step: 1,
      stage: 'Onboard',
      shortLabel: 'Unused Employer GMC Benefits',
      friction: 'New corporate joiners never log into clunky TPA web portals, leaving paid annual health checkups, dental caps, and parent top-ups completely unused.',
      howSolved: 'Inside Slack or WhatsApp, the Benefits Intelligence OS greets the employee in plain language, displays their exact family floater balance, and lets them add a spouse or newborn via a 30-second guided chat.',
      agentId: '#09',
      agentLabel: 'Benefits Intelligence OS',
      valueHighlight: '+35% benefit activation',
      autonomy: 'L3'
    },
    {
      step: 2,
      stage: 'Lab Decode',
      shortLabel: 'Confusing Blood & Diagnostic PDFs',
      friction: 'An employee receives a 12-page blood-test PDF showing borderline HbA1c and cholesterol values but ignores it because medical jargon feels intimidating.',
      howSolved: 'Uploading the lab PDF to the Health Care Navigator generates a friendly, easy-to-read visual trend summary in plain English/Hindi and highlights exactly which markers warrant a covered tele-consult.',
      agentId: '#11',
      agentLabel: 'Health Care Navigator',
      valueHighlight: 'Plain-language lab coach',
      autonomy: 'L3'
    },
    {
      step: 3,
      stage: 'OPD Claim',
      shortLabel: 'Painful Pharmacy Receipt Forms',
      friction: 'Claiming a ₹1,800 consultation and pharmacy bill requires scanning 5 forms, entering manual line items, and waiting 21 days for reimbursement.',
      howSolved: 'The employee simply snaps a photo of the doctor’s prescription and pharmacy receipt in chat; Gemini extracts the items, checks employer OPD wallet rules, and triggers instant UPI reimbursement within minutes.',
      agentId: '#09',
      agentLabel: 'Benefits Intelligence OS',
      valueHighlight: 'Instant OPD UPI payout',
      autonomy: 'L3'
    },
    {
      step: 4,
      stage: 'Chronic Loop',
      shortLabel: 'Missed Refills & Specialist Drift',
      friction: 'Busy work weeks cause missed diabetes medications and postponed quarterly checkups until blood sugar spikes require emergency care.',
      howSolved: 'The Health Care Navigator schedules doorstep lab phlebotomy, sends timely refill nudges, and warm-transfers any clinical red flags directly to an in-network endocrinologist.',
      agentId: '#11',
      agentLabel: 'Health Care Navigator',
      valueHighlight: '−28% chronic flare-ups',
      autonomy: 'L3'
    },
    {
      step: 5,
      stage: 'Top-Up Plan',
      shortLabel: 'Confusing Voluntary Parent Top-Up',
      friction: 'During annual open enrollment, employees struggle to decide whether to buy a super top-up for aging parents amidst dense policy brochures.',
      howSolved: 'The Decision & Compare Engine models the employee’s exact base GMC deductible against 3 clear parent top-up scenarios so they enroll with total confidence in two minutes.',
      agentId: 'E5',
      agentLabel: 'AI Decision & Compare',
      valueHighlight: '2× voluntary top-up attach',
      autonomy: 'L2–L3'
    }
  ],

  'health-ex-1': [
    {
      step: 1,
      stage: 'Packet Triage',
      shortLabel: '80-Page Handwritten Bill Piles',
      friction: 'Medical adjudicators spend 40 minutes per claim scrolling through rotated scans, illegible doctor notes, and hundreds of unindexed pharmacy lines before making a single clinical decision.',
      howSolved: 'Clinical Document AI automatically reads, rotates, structures, and summarizes the entire hospitalization packet into a 1-page clinical timeline with direct click-to-highlight source citations.',
      agentId: '#12',
      agentLabel: '<60m Cashless Discharge',
      valueHighlight: '40 min → 3 min prep',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Clause Match',
      shortLabel: 'Manual Exclusion Cross-Checking',
      friction: 'Checking bespoke corporate GMC endorsements, waiting-period waivers, and hospital PPN package inclusions across 4 PDFs causes human errors and rework.',
      howSolved: 'The Policy Intelligence Layer retrieves the exact active group or retail policy clauses automatically and flags any sub-limit or consumable variance next to the billed line item.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: '100% cited clause match',
      autonomy: 'L2–L3'
    },
    {
      step: 3,
      stage: 'Fraud Screen',
      shortLabel: 'Altered Labs & Phantom Admissions',
      friction: 'Adjudicators lack time to verify whether a suspicious pathology report was recycled from another patient or if a hospital repeatedly pads ICU days.',
      howSolved: 'The Trust & Forensic Engine runs silent pixel-tamper, duplicate-report, and provider-benchmark checks in the background—surfacing a clean risk score so the nurse focuses only on genuine clinical anomalies.',
      agentId: '#04',
      agentLabel: 'Trust & Forensic SIU',
      valueHighlight: '3× faster anomaly catch',
      autonomy: 'L3'
    },
    {
      step: 4,
      stage: 'Adjudicate',
      shortLabel: 'Repetitive Deduction Letter Drafting',
      friction: 'Explaining a partial non-payable deduction clearly to both the hospital and anxious family takes manual typing and often escalates into ombudsman complaints.',
      howSolved: 'Gemini drafts an empathetic, plain-language explanation citing the exact policy schedule and IRDAI consumable list, letting the UM nurse approve and release the NHCX decision in one click.',
      agentId: '#12',
      agentLabel: '<60m Cashless Discharge',
      valueHighlight: '1-click cited approval',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Nurse Care',
      shortLabel: 'Zero Handoff to Clinical Concierge',
      friction: 'When a nurse adjudicates a newly diagnosed oncology or high-risk maternity claim, the patient is left alone once the bill closes.',
      howSolved: 'One click enrolls the member into the Specialty Journey OS, automatically assigning a dedicated care concierge and pre-authorizing upcoming treatment cycles.',
      agentId: '#13',
      agentLabel: 'Specialty Journey OS',
      valueHighlight: 'Seamless clinical handoff',
      autonomy: 'L3'
    }
  ],

  'health-ex-2': [
    {
      step: 1,
      stage: 'RFP & Design',
      shortLabel: 'Slow Custom GMC Benefit Structuring',
      friction: 'Designing customized corporate benefits for a 5,000-employee enterprise takes weeks of actuarial back-and-forth across historic claims spreadsheets.',
      howSolved: 'The Policy Intelligence Layer analyzes 3 years of anonymized employer claims and demographic curves in minutes, recommending optimal maternity, OPD, and deductible structures.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: '5× faster GMC quoting',
      autonomy: 'L2–L3'
    },
    {
      step: 2,
      stage: 'HR Sync',
      shortLabel: 'Monthly Excel Endorsement Chaos',
      friction: 'Corporate HR teams email messy joiner/leaver Excel sheets every month, causing coverage gaps for newborns and delayed e-cards for new hires.',
      howSolved: 'The Action-Ready Core ingests Workday/Darwinbox HRMS webhooks directly, validating KYC and issuing instant digital health e-cards to employees without manual ops entry.',
      agentId: 'E1',
      agentLabel: 'Action-Ready Product Core',
      valueHighlight: 'Zero-touch HR endorsements',
      autonomy: 'L4'
    },
    {
      step: 3,
      stage: 'Engagement',
      shortLabel: 'Low Employee Wellness Adoption',
      friction: 'Corporate clients complain during QBRs that employees only notice insurance when a claim gets deducted, ignoring paid wellness and preventive perks.',
      howSolved: 'The Benefits Intelligence OS runs targeted, opt-in wellness and preventive checkup campaigns inside corporate collaboration tools, lifting active employee utilization by over 30%.',
      agentId: '#09',
      agentLabel: 'Benefits Intelligence OS',
      valueHighlight: '+30% employee utilization',
      autonomy: 'L3'
    },
    {
      step: 4,
      stage: 'Cost Control',
      shortLabel: 'Runaway High-Cost Specialty Claims',
      friction: 'Just 3% of complex maternity, cardiac, and oncology cases drive 45% of a corporate client’s annual claim burn, threatening renewal rate hikes.',
      howSolved: 'The Specialty Journey OS proactively steers complex cases to outcome-proven network centers of excellence and coordinates step-down home care to protect both patient health and employer loss ratio.',
      agentId: '#13',
      agentLabel: 'Specialty Journey OS',
      valueHighlight: '−14% specialty burn',
      autonomy: 'L3'
    },
    {
      step: 5,
      stage: 'Renewal QBR',
      shortLabel: 'Price-Only Renewal Negotiations',
      friction: 'Without hard proof of care outcomes and employee satisfaction, annual GMC renewals degrade into pure discount wars with rival insurers.',
      howSolved: 'Account leads walk into QBRs with live BigQuery dashboards proving sub-hour discharge TATs, prevented hospitalizations, and high employee satisfaction—defending margins and expanding multi-year retention.',
      agentId: '#11',
      agentLabel: 'Health Care Navigator',
      valueHighlight: '+22 pts Group NRR',
      autonomy: 'L3'
    }
  ],

  'health-px-1': [
    {
      step: 1,
      stage: 'Eligibility',
      shortLabel: 'Manual Policy & Sub-Limit Lookups',
      friction: 'Hospital admission desks spend 25 minutes calling TPA helplines just to confirm whether a patient’s policy covers a specific room tier or waiting period.',
      howSolved: 'Via the NHCX and Cost Transparency API, the hospital desk verifies active cover, exact room-rent ceiling, and co-pay split in 5 seconds before assigning a bed.',
      agentId: '#10',
      agentLabel: 'Health Cost Transparency',
      valueHighlight: '5-sec room & cover check',
      autonomy: 'L2–L3'
    },
    {
      step: 2,
      stage: 'Pre-Auth Lint',
      shortLabel: 'Rejected Pre-Auths Over Missing Docs',
      friction: 'Half of hospital pre-auth delays happen because a junior billing clerk forgot to attach a diagnostic report or ICD-10 justification, triggering hours of query loops.',
      howSolved: 'Before submission, Gemini pre-checks the hospital’s NHCX packet in real time and prompts the desk immediately for any missing lab slip or doctor signature so packets pass on the first try.',
      agentId: '#12',
      agentLabel: '<60m Cashless Discharge',
      valueHighlight: '−72% query bounce-backs',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Enhancement',
      shortLabel: 'Mid-Stay Cost Escalation Delays',
      friction: 'When a patient’s clinical condition requires an extra ICU day or implant, waiting 8 hours for mid-stay enhancement approval creates cash-flow friction at the ward.',
      howSolved: 'Structured clinical progress notes flow directly over the Action-Ready Core API, auto-approving protocol-aligned enhancements inside negotiated package limits within minutes.',
      agentId: 'E1',
      agentLabel: 'Action-Ready Product Core',
      valueHighlight: 'Instant in-stay approvals',
      autonomy: 'L4'
    },
    {
      step: 4,
      stage: 'Bed Turnover',
      shortLabel: 'Beds Blocked 6 Hours Waiting on TPA',
      friction: 'Recovered patients occupy revenue-generating hospital beds for half a day solely because final cashless settlement letters haven’t arrived.',
      howSolved: 'Automated itemized-bill reconciliation against negotiated hospital tariffs clears routine final discharges in under 60 minutes, freeing hospital beds faster and eliminating lobby confrontations.',
      agentId: '#12',
      agentLabel: '<60m Cashless Discharge',
      valueHighlight: '4× faster bed turnover',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Reconcile',
      shortLabel: 'Opaque Deduction & Payment Tracking',
      friction: 'Hospital finance teams spend weeks manually reconciling partial insurer NEFT transfers against hundreds of closed patient invoices.',
      howSolved: 'Every adjudicated claim posts a clean, line-item settlement remittance and clause breakdown directly into the hospital billing ledger, slashing days-sales-outstanding (DSO).',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: '−40% hospital DSO lag',
      autonomy: 'L2–L3'
    }
  ]
};
