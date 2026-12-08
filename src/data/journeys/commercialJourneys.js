export const COMMERCIAL_JOURNEYS = {
  'commercial-cxo-1': [
    {
      step: 1,
      stage: 'Speed-to-Quote',
      shortLabel: '3-Week Broker Submission Backlog',
      friction: 'Underwriters take 2–3 weeks to manually ingest 100-page broker ACORD packets and Excel loss runs, losing first-to-quote bind share on the most profitable commercial accounts.',
      howSolved: 'The Commercial Submission & Loss-Run Workspace extracts every property schedule, 5-year loss trend, and appetite score in minutes—multiplying underwriter capacity 3–5× so quotes go out the same day.',
      agentId: '#17',
      agentLabel: 'Submission & Loss-Run UW',
      valueHighlight: '3–5× UW capacity · Hours',
      autonomy: 'L2–L3'
    },
    {
      step: 2,
      stage: 'Pricing Hygiene',
      shortLabel: 'Silent Wording Drift & Clause Leakage',
      friction: 'Manual renewal policy-checking misses subtle broker-requested exclusion deletions or sub-limit expansions that expose the carrier to multi-crore unintended liabilities.',
      howSolved: 'Gemini Long-Context runs automated side-by-side clause diffs between expiring wordings, broker slips, and standard endorsements—flagging every material variance before binding.',
      agentId: '#17',
      agentLabel: 'Submission & Loss-Run UW',
      valueHighlight: '100% wording diff audit',
      autonomy: 'L2–L3'
    },
    {
      step: 3,
      stage: 'Portfolio View',
      shortLabel: 'Blind Industrial CAT & Cyber Accumulation',
      friction: 'Exposure across industrial parks, warehouses, and shared cloud vendors sits fragmented across underwriting spreadsheets, risking hidden aggregate loss spikes.',
      howSolved: 'The Policy Intelligence Layer maintains real-time BigQuery accumulation modeling across geographic zones and systemic cyber dependencies before new quotes bind.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: 'Live accumulation guard',
      autonomy: 'L2–L3'
    },
    {
      step: 4,
      stage: 'Cyber & AI',
      shortLabel: 'Unquantified Enterprise Tech & AI Liability',
      friction: 'Commercial clients are deploying enterprise AI and cloud workloads faster than traditional static questionnaires can price cyber or E&O risk.',
      howSolved: 'AI Assurance monitors consented enterprise security posture continuously, giving the CUO live risk telemetry and proactive breach prevention across the commercial book.',
      agentId: '#20',
      agentLabel: 'AI Assurance & Claims Ops',
      valueHighlight: 'Live cyber/AI risk pricing',
      autonomy: 'L3'
    },
    {
      step: 5,
      stage: 'Broker Share',
      shortLabel: 'Frustrated Brokers Shifting to Agile MGAs',
      friction: 'Top commercial brokers steer clean submissions to whichever carrier responds fastest with transparent appetite clarity.',
      howSolved: 'Exposing live AI Appetite Checker APIs via the Broker OS lets brokers verify fit in 10 seconds and bind clean commercial risks 5× faster.',
      agentId: 'E4',
      agentLabel: 'AI Broker & Agency OS',
      valueHighlight: '+29% broker bind share',
      autonomy: 'L3'
    }
  ],

  'commercial-cxo-2': [
    {
      step: 1,
      stage: 'Zero-Touch SME',
      shortLabel: 'High Cost to Acquire & Serve Small Businesses',
      friction: 'Manual underwriting and servicing costs make small ₹25,000–₹2,00,000 SME policies unprofitable unless carriers automate onboarding and endorsements end-to-end.',
      howSolved: 'AI Class & Payroll Audit verifies GST/business activity automatically via web grounding and binds clean SME packages straight-through without human re-keying.',
      agentId: '#18',
      agentLabel: 'AI Class & Payroll Audit',
      valueHighlight: 'Profitable straight-through SME',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Audit Churn',
      shortLabel: 'SME Churn From Surprise Year-End WC Bills',
      friction: 'When small factories or contractors get hit with unexpected ₹1.5L year-end Workers’ Comp payroll audit bills, 40% cancel immediately at renewal.',
      howSolved: 'Continuous pay-as-you-go payroll API syncing reconciles exact earned premiums monthly so SMEs experience zero year-end audit shock and renew loyally.',
      agentId: '#18',
      agentLabel: 'AI Class & Payroll Audit',
      valueHighlight: 'Zero audit-shock churn',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'COI Stickiness',
      shortLabel: 'No Daily Value Between Annual Renewals',
      friction: 'SME owners only see their commercial insurer when invoices arrive or when brokers stall their urgent Certificate of Insurance requests.',
      howSolved: 'Offering instant <30-second Smart COIs and automated client-contract compliance checks turns the insurer into an indispensable daily growth partner for SMEs.',
      agentId: '#19',
      agentLabel: 'Smart COI & Contract Net',
      valueHighlight: '<30s Smart COI lock-in',
      autonomy: 'L4'
    },
    {
      step: 4,
      stage: 'Gig Frontier',
      shortLabel: 'Missing India’s 15M+ Gig & Platform Economy',
      friction: 'Delivery, urban-services, and logistics platforms need shift-level commercial liability and accident cover that legacy annual PAS cores cannot price or bill.',
      howSolved: 'Event-Driven Gig Cover embeds per-shift modular protection directly into platform check-in APIs, unlocking high-volume recurring commercial GWP at minimal unit cost.',
      agentId: '#21',
      agentLabel: 'Event-Driven Gig Cover',
      valueHighlight: 'Per-shift platform GWP',
      autonomy: 'L4'
    },
    {
      step: 5,
      stage: 'Rapid Launch',
      shortLabel: '9-Month Commercial Product Customization Lag',
      friction: 'Launching tailored micro-SME bundles (retail shops, clinics, logistics) stalls for quarters in mainframe change queues.',
      howSolved: 'The Action-Ready Product Core wraps legacy PAS engines with modular rating microservices so SME product teams launch new vertical bundles in weeks.',
      agentId: 'E1',
      agentLabel: 'Action-Ready Product Core',
      valueHighlight: 'Weeks-to-launch SME packs',
      autonomy: 'L4'
    }
  ],

  'commercial-cx-1': [
    {
      step: 1,
      stage: 'Fast Bind',
      shortLabel: 'Weeks Waiting for Multi-Line SME Quotes',
      friction: 'A growing manufacturing CFO applying for property, general liability, and Workers’ Comp spends days filling repetitive PDF forms and still waits 2 weeks for quotes.',
      howSolved: 'Entering the company’s GSTIN and uploading prior policies lets AI Class & Payroll Audit verify operations automatically and generate a clear, unified multi-line SME quote in hours.',
      agentId: '#18',
      agentLabel: 'AI Class & Payroll Audit',
      valueHighlight: 'Same-day multi-line bind',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Contract Check',
      shortLabel: 'Dense Enterprise MSA Insurance Clauses',
      friction: 'Before signing a major new buyer contract, the SME CFO struggles to decode 4 pages of legal insurance clauses (Waiver of Subrogation, Additional Insured, Primary & Non-Contributory).',
      howSolved: 'Uploading the draft client contract to the Smart COI Network highlights every satisfied clause in green and prices any missing endorsement for instant 1-click addition.',
      agentId: '#19',
      agentLabel: 'Smart COI & Contract Net',
      valueHighlight: '10-sec contract gap check',
      autonomy: 'L4'
    },
    {
      step: 3,
      stage: 'Instant COI',
      shortLabel: 'Revenue Delayed Waiting Days for COIs',
      friction: 'Factory deliveries and project payments get held up for 3 days while the CFO chases a broker via email to issue a customized Certificate of Insurance.',
      howSolved: 'The CFO types the client name in WhatsApp or portal; the Smart COI Network issues a cryptographically QR-verifiable Certificate of Insurance in under 30 seconds.',
      agentId: '#19',
      agentLabel: 'Smart COI & Contract Net',
      valueHighlight: '<30s verifiable Smart COI',
      autonomy: 'L4'
    },
    {
      step: 4,
      stage: 'Smooth Audit',
      shortLabel: 'Shocking Year-End Payroll Audit True-Ups',
      friction: 'Hiring seasonal factory workers triggers an unexpected ₹2.4L year-end Workers’ Comp audit invoice that wrecks Q4 cash flow.',
      howSolved: 'Direct payroll API integration adjusts Workers’ Comp billing smoothly every month based on actual headcount, eliminating surprise year-end true-up bills completely.',
      agentId: '#18',
      agentLabel: 'AI Class & Payroll Audit',
      valueHighlight: 'Zero year-end audit shock',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Cyber Shield',
      shortLabel: 'Exposed ERP & Ransomware Downtime Risk',
      friction: 'Mid-sized factories lack a full CISO team and only discover exposed cloud ports or phishing gaps after ransomware halts production.',
      howSolved: 'AI Assurance monitors consented external cloud posture continuously, alerting the CFO to misconfigurations early and coordinating rapid cyber incident response if needed.',
      agentId: '#20',
      agentLabel: 'AI Assurance & Claims Ops',
      valueHighlight: 'Proactive breach defense',
      autonomy: 'L3'
    }
  ],

  'commercial-cx-2': [
    {
      step: 1,
      stage: 'Shift Start',
      shortLabel: 'Unaffordable Annual Commercial Policies',
      friction: 'An independent urban AC technician or gig courier cannot afford ₹18,000 upfront for annual accident and third-party work liability insurance.',
      howSolved: 'The moment the worker clocks into a shift on the partner platform, Event-Driven Gig Cover activates micro-priced accident, tool, and liability protection automatically for ₹12/shift.',
      agentId: '#21',
      agentLabel: 'Event-Driven Gig Cover',
      valueHighlight: 'Auto per-shift cover on',
      autonomy: 'L4'
    },
    {
      step: 2,
      stage: 'Job Proof',
      shortLabel: 'Customer Site Entry Denied Without Cover Proof',
      friction: 'Gated societies and commercial offices increasingly demand proof of worker accident/liability cover before allowing contractors on site.',
      howSolved: 'The worker receives an instant vernacular WhatsApp digital protection badge with a verifiable QR code at shift start, clearing security gates seamlessly.',
      agentId: '#21',
      agentLabel: 'Event-Driven Gig Cover',
      valueHighlight: 'Instant QR shift badge',
      autonomy: 'L4'
    },
    {
      step: 3,
      stage: 'Heat / Rain',
      shortLabel: 'Zero Earnings During Extreme Heatwaves or Floods',
      friction: 'When 46°C heatwaves or red-alert monsoon floods make outdoor gig work unsafe, workers lose daily food and rent income with zero safety net.',
      howSolved: 'Zero-Claim Parametric watches IMD weather grids for the worker’s active pincode and pushes an automatic ₹750 daily income-protection payout straight to UPI—no claim form required.',
      agentId: '#23',
      agentLabel: 'Zero-Claim Parametric',
      valueHighlight: 'Auto heat/rain UPI relief',
      autonomy: 'L4–L5'
    },
    {
      step: 4,
      stage: 'Injury FNOL',
      shortLabel: 'Complex English Claim Forms After On-Job Fall',
      friction: 'If a technician suffers a minor fracture or customer-site mishap, English portals and slow reimbursement cycles leave them borrowing money for clinic care.',
      howSolved: 'Speaking in Hindi, Tamil, or Marathi on WhatsApp triggers instant cashless clinic routing and pre-authorized OPD/accident relief through the Omnichannel Fabric.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: 'Vernacular voice injury care',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Tool Swap',
      shortLabel: 'Broken Work Smartphone Halts Daily Income',
      friction: 'A shattered smartphone screen stops a gig worker from accepting platform jobs for a week while waiting on slow repair reimbursements.',
      howSolved: 'Embedded Device Diagnostics verifies the cracked screen via live camera in 60 seconds and dispatches a same-day swap/repair so the worker stays earning.',
      agentId: '#24',
      agentLabel: 'Embedded Device & Repair',
      valueHighlight: 'Same-day work phone swap',
      autonomy: 'L3–L4'
    }
  ],

  'commercial-ex-1': [
    {
      step: 1,
      stage: 'Packet Parse',
      shortLabel: '70% of Day Lost Re-Keying Broker PDFs',
      friction: 'Every morning, commercial underwriters face 40 broker emails packed with 100-page ACORD forms, multi-tab SOV spreadsheets, and 5-year PDF loss runs requiring tedious manual data entry.',
      howSolved: 'The Submission & Loss-Run Workspace reads every attachment in under 3 minutes, normalizes property locations and loss ratios automatically, and highlights missing items for a 1-click broker follow-up.',
      agentId: '#17',
      agentLabel: 'Submission & Loss-Run UW',
      valueHighlight: '3 hrs → 5 min intake prep',
      autonomy: 'L2–L3'
    },
    {
      step: 2,
      stage: 'Appetite Fit',
      shortLabel: 'Wasting Hours on Out-of-Appetite Submissions',
      friction: 'Underwriters often spend half a day reviewing a complex submission before discovering a hazardous warehouse process or flood-zone concentration violates carrier appetite.',
      howSolved: 'Instant appetite scoring cross-checks NIC/NAICS hazard classes, Geospatial roof/flood layers, and BigQuery accumulation limits on arrival—triaging clean winnable deals straight to the top.',
      agentId: '#17',
      agentLabel: 'Submission & Loss-Run UW',
      valueHighlight: 'Instant appetite triage',
      autonomy: 'L2–L3'
    },
    {
      step: 3,
      stage: 'Class Verify',
      shortLabel: 'Inaccurate Broker Descriptions of Operations',
      friction: 'Broker applications frequently understate hazardous manufacturing or rooftop work, causing mispriced commercial policies.',
      howSolved: 'AI Class & Payroll Audit cross-checks the applicant’s website, GST filings, and satellite facility imagery automatically, surfacing any hidden operational hazards with source links.',
      agentId: '#18',
      agentLabel: 'AI Class & Payroll Audit',
      valueHighlight: 'Verified operations truth',
      autonomy: 'L3–L4'
    },
    {
      step: 4,
      stage: 'Clause Check',
      shortLabel: 'Manual Line-by-Line Endorsement Diffs',
      friction: 'Comparing a 90-page broker renewal slip against last year’s policy wording risks missing silent sub-limit expansions or deleted cyber exclusions.',
      howSolved: 'Gemini Long-Context highlights every single added, modified, or deleted clause in a clean side-by-side redline summary with severity ratings.',
      agentId: '#17',
      agentLabel: 'Submission & Loss-Run UW',
      valueHighlight: '100% redline clause diff',
      autonomy: 'L2–L3'
    },
    {
      step: 5,
      stage: 'Quote Release',
      shortLabel: 'Manual Rating Worksheets & Subjectivity Letters',
      friction: 'Even after deciding to quote, underwriters spend another hour keying rating factors into legacy PAS screens and formatting formal broker proposals.',
      howSolved: 'With 1-click UW sign-off, MCP tools write validated rating factors straight into the Action-Ready PAS Core and email a clean, branded quote letter with subjectivities.',
      agentId: 'E1',
      agentLabel: 'Action-Ready Product Core',
      valueHighlight: '1-click PAS quote release',
      autonomy: 'L4'
    }
  ],

  'commercial-ex-2': [
    {
      step: 1,
      stage: 'Early Signal',
      shortLabel: 'Late Detection of Attorney-Bound Claims',
      friction: 'Commercial liability and severe Workers’ Comp claims quietly escalate into expensive multi-year litigation because early warning clues sit buried in notes and emails.',
      howSolved: 'AI Assurance & Claims Ops scans incoming incident reports, medical narratives, and communication sentiment continuously to flag high litigation-propensity files on Week 1.',
      agentId: '#20',
      agentLabel: 'AI Assurance & Claims Ops',
      valueHighlight: 'Week-1 litigation radar',
      autonomy: 'L3'
    },
    {
      step: 2,
      stage: 'Chronology',
      shortLabel: 'Drowning in 500-Page Legal Discovery Packets',
      friction: 'Senior claims managers spend days wading through scattered safety logs, witness statements, medical bills, and legal notices just to establish the factual timeline.',
      howSolved: 'Gemini Long-Context synthesizes every document into a single page-cited event chronology, highlighting key liability facts, coverage triggers, and contradicting testimony in minutes.',
      agentId: '#20',
      agentLabel: 'AI Assurance & Claims Ops',
      valueHighlight: '500 pages → 1 cited timeline',
      autonomy: 'L3'
    },
    {
      step: 3,
      stage: 'Coverage Map',
      shortLabel: 'Complex Multi-Layer Policy Trigger Research',
      friction: 'Determining how primary general liability, umbrella, cyber, and endorsement sub-limits interact across multi-year policies causes reserve errors and delayed counsel instruction.',
      howSolved: 'The Policy Intelligence Layer retrieves every applicable policy schedule, retroactive date, and exclusion across the client’s historical tower with exact clause citations.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: 'Instant tower coverage map',
      autonomy: 'L2–L3'
    },
    {
      step: 4,
      stage: 'Recovery Care',
      shortLabel: 'Fragmented Injured Worker Return-to-Work',
      friction: 'In Workers’ Comp, poor medical coordination prolongs worker disability, hurting the injured employee while inflating indemnity payouts.',
      howSolved: 'Coordinating with the Specialty Journey OS aligns physical therapy, employer light-duty options, and warm nurse check-ins to accelerate safe recovery and cut indemnity duration.',
      agentId: '#13',
      agentLabel: 'Specialty Journey OS',
      valueHighlight: '−22% WC disability days',
      autonomy: 'L3'
    },
    {
      step: 5,
      stage: 'Fair Settle',
      shortLabel: 'Runaway Defense Legal Spend & Reserve Creep',
      friction: 'Slow reserve calibration and late settlement offers push manageable disputes into courtroom battles where legal defense fees exceed the actual loss.',
      howSolved: 'Data-grounded settlement range recommendations backed by BigQuery historical outcomes empower claims counsel to resolve meritorious claims fairly and early.',
      agentId: '#20',
      agentLabel: 'AI Assurance & Claims Ops',
      valueHighlight: '−28% litigation & ALAE',
      autonomy: 'L3'
    }
  ],

  'commercial-px-1': [
    {
      step: 1,
      stage: 'Appetite Scan',
      shortLabel: 'Guessing Which Carrier Wants a Niche Risk',
      friction: 'Commercial brokers waste days emailing the same submission to 8 insurers blind, only to receive 6 declines and 2 silent non-responses.',
      howSolved: 'The AI Broker & Agency OS runs a live multi-carrier Appetite Checker via MCP connectors, telling the broker in 15 seconds which carriers want the risk and what extra loss data speeds quoting.',
      agentId: 'E4',
      agentLabel: 'AI Broker & Agency OS',
      valueHighlight: '15-sec multi-carrier fit',
      autonomy: 'L3'
    },
    {
      step: 2,
      stage: 'Clean Packet',
      shortLabel: 'Re-Keying Client Data Across 6 Carrier Portals',
      friction: 'Account managers lose hours re-entering identical property schedules and payroll tables into incompatible carrier web portals.',
      howSolved: 'Uploading the client’s raw documents once lets the Broker OS normalize and push clean, structured ACORD/submission packets to shortlisted carriers simultaneously.',
      agentId: '#17',
      agentLabel: 'Submission & Loss-Run UW',
      valueHighlight: 'Submit once, quote many',
      autonomy: 'L2–L3'
    },
    {
      step: 3,
      stage: 'Quote Compare',
      shortLabel: 'Manual Side-by-Side Coverage Proposal Decks',
      friction: 'Comparing 4 commercial quotes with subtle differences in deductibles, sub-limits, and endorsements takes a broker analyst half a day before presenting to the client CFO.',
      howSolved: 'Gemini parses all returned carrier quotes and generates a crystal-clear executive comparison table spotlighting hidden exclusion gaps so the broker looks like a trusted advisor.',
      agentId: 'E5',
      agentLabel: 'AI Decision & Compare',
      valueHighlight: '2-min CFO proposal deck',
      autonomy: 'L2–L3'
    },
    {
      step: 4,
      stage: 'COI Relief',
      shortLabel: 'Service Staff Buried in Routine COI Requests',
      friction: 'High-value commercial broker teams spend 35% of their week issuing routine Certificates of Insurance and Additional Insured endorsements instead of winning new accounts.',
      howSolved: 'White-labeled Smart COI self-service empowers SME clients to issue verified COIs in under 30 seconds while keeping the broker branded and notified on every endorsement.',
      agentId: '#19',
      agentLabel: 'Smart COI & Contract Net',
      valueHighlight: '−80% manual COI toil',
      autonomy: 'L4'
    },
    {
      step: 5,
      stage: 'Renewal Lock',
      shortLabel: 'Last-Minute Renewal Scrambles & Remarketing',
      friction: 'Starting commercial renewals 15 days before expiry leaves zero time to fix loss-run anomalies or negotiate competitive terms, risking broker-of-record loss.',
      howSolved: 'Automated 90-day renewal workbooks inside the Broker OS pre-pull updated payroll, loss runs, and market options automatically so brokers lock renewals early.',
      agentId: 'E4',
      agentLabel: 'AI Broker & Agency OS',
      valueHighlight: '+19% broker retention',
      autonomy: 'L3'
    }
  ]
};
