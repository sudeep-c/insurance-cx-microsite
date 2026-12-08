export const PERIODIC_AGENTS = [
  // AUTO & MOBILITY (#01 - #04)
  {
    id: '#01', num: '01', symbol: 'Mc', name: 'Motor Claims & Subro Tower',
    fullName: 'AI Motor Claims, Visual Appraisal & Subrogation Control Tower',
    segment: 'auto', segmentLabel: 'Auto & Mobility', colorClass: 'seg-auto',
    personas: ['CX', 'EX', 'PX'], autonomy: 'L3–L4', autonomyKey: 'L4', horizon: 'H1–H2', horizonKey: 'H1',
    lever: 'Effortless Hygiene + −35% LAE',
    problem: 'Drivers wait 48+ hours for physical surveyors to inspect routine bumper or fender dents, while cashless garages and subrogation teams exchange dozens of manual emails over parts pricing and liability recovery.',
    impact: 'Policyholders record a 30-second live smartphone video walkaround in their preferred language; Gemini Vision maps damaged panels to OEM part catalogs, checks policy depreciation/NCB clauses, reserves a cashless garage bay, and prepares automated subrogation demand packets against at-fault third parties.',
    hitlBranch: 'Branch A (clean minor own-damage <₹25,000 → instant green-lane approval & bay booking) · Branch B (structural/total-loss or contested liability → senior motor adjuster 1-click sign-off).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Live Video Walkaround', detail: 'Ingests 30s smartphone video, GPS crash coordinates, RC/license scan, and vernacular voice FNOL.' },
      { phase: '02 · REASON', title: 'Panel & Policy Appraisal', detail: 'Maps dents to OEM part catalogs, validates zero-dep/NCB cover, and checks damage-to-impact physics.' },
      { phase: '03 · ACT (MCP)', title: 'Bay Book & Subro Write', detail: 'Books nearest cashless garage slot, pre-orders OEM parts, and issues third-party subrogation demand.' },
      { phase: '04 · VERIFY', title: 'Repair QA & Sign-Off', detail: 'Matches post-repair photos against invoice, logs audit trail, and escalates major losses to adjuster.' }
    ],
    bom: ['Gemini Live Video/Voice API', 'ADK Multi-Agent Orchestrator', 'Vertex AI Vision Appraisal', 'BigQuery Claims Lake', 'Apigee PAS/Garage Connectors']
  },
  {
    id: '#02', num: '02', symbol: 'Tf', name: 'Telematics & Fleet Risk',
    fullName: 'AI Gig-Driver, Fleet & Behavioral Telematics Risk Engine',
    segment: 'auto', segmentLabel: 'Auto & Mobility', colorClass: 'seg-auto',
    personas: ['CX', 'PX'], autonomy: 'L3–L4', autonomyKey: 'L4', horizon: 'H2', horizonKey: 'H2',
    lever: 'Predict-and-Prevent + Fair Pricing',
    problem: 'Commercial fleets, EV operators, and gig drivers are priced using blunt annual averages with zero real-time intervention for driver fatigue, harsh braking, or EV battery thermal anomalies.',
    impact: 'Streams live OBD/CAN-bus and smartphone telemetry through Pub/Sub and BigQuery Continuous Queries to deliver gentle vernacular safety coaching, dynamically recalculate safe-driver discounts, and auto-trigger crash FNOL plus ambulance dispatch upon high-G impacts.',
    hitlBranch: 'Branch A (real-time safety nudge & automated dynamic renewal credit) · Branch C (high-G crash or EV thermal runaway alert → immediate human emergency dispatch).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Telemetry & CAN Stream', detail: 'Ingests live GPS, harsh-braking, EV battery thermal, and shift-fatigue events via Pub/Sub.' },
      { phase: '02 · REASON', title: 'Crash & Risk Scoring', detail: 'Scores micro-trip collision probability against route weather, blackspots, and fleet loss history.' },
      { phase: '03 · ACT (MCP)', title: 'Coach & Price Adjust', detail: 'Sends vernacular voice safety nudges, updates usage-based credits, or opens crash FNOL automatically.' },
      { phase: '04 · VERIFY', title: 'Safety & Dispatch Guard', detail: 'Confirms driver acknowledgment, escalates high-G impacts to emergency ops, and logs fleet safety KPIs.' }
    ],
    bom: ['Pub/Sub + Dataflow Streaming', 'BigQuery Continuous Queries', 'Gemini Flash Edge', 'Google Maps Platform', 'Vertex AI Risk Models']
  },
  {
    id: '#03', num: '03', symbol: 'Mp', name: 'Mobility Action System',
    fullName: 'Mobility Protection System of Action (On-Demand & Thin-File)',
    segment: 'auto', segmentLabel: 'Auto & Mobility', colorClass: 'seg-auto',
    personas: ['CX', 'PX'], autonomy: 'L4', autonomyKey: 'L4', horizon: 'H2', horizonKey: 'H2',
    lever: 'Zero Customer Sacrifice',
    problem: 'Thin-file riders, weekend EV sharers, and gig couriers are forced into expensive, dealer-bundled annual motor policies that do not match how often or how safely they drive.',
    impact: 'Exposes real-time modular underwriting APIs that quote and bind pay-per-kilometer, per-trip, or EV battery-swap protection in seconds using VAHAN/Parivahan lookups and zero-OTP UPI Reserve Pay mandates.',
    hitlBranch: 'Branch A (bounded automated quote-to-bind inside actuarial rate tables) · Branch B (unusual commercial vehicle modification → underwriting desk review).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'VAHAN & Trip Intent', detail: 'Captures vehicle registration, EV battery spec, or rental/gig trip window from partner checkout API.' },
      { phase: '02 · REASON', title: 'Micro-Duration Rating', detail: 'Computes real-time actuarial pricing for per-km, per-shift, or charger/battery add-on coverage.' },
      { phase: '03 · ACT (MCP)', title: 'Bind & UPI Mandate', detail: 'Writes active policy ledger entry to Spanner and executes delegated UPI Reserve Pay collection.' },
      { phase: '04 · VERIFY', title: 'Instant e-Policy Proof', detail: 'Issues verifiable digital certificate to DigiLocker/WhatsApp and audits rate-guardrail compliance.' }
    ],
    bom: ['ADK Quote & Bind Agent', 'Cloud Run Microservices', 'Spanner Policy Ledger', 'NPCI UPI Reserve Pay / AP2']
  },
  {
    id: '#04', num: '04', symbol: 'Vt', name: 'Voice Trust & SIU Guard',
    fullName: 'Voice-Based Fast-Track Trust & SIU Clearance Engine',
    segment: 'auto', segmentLabel: 'Auto & Mobility', colorClass: 'seg-auto',
    personas: ['CX', 'EX'], autonomy: 'L3', autonomyKey: 'L3', horizon: 'H1', horizonKey: 'H1',
    lever: 'Invert Adversarial Default',
    problem: 'Legacy rule-based fraud flags subject 95% of honest policyholders to adversarial delays and document interrogation, while AI-generated damage photos and organized staged-claim rings slip through undetected.',
    impact: 'Runs silent acoustic authenticity checks, EXIF/pixel-level synthetic media forensics, and cross-claim entity graph analysis in under 2 seconds—fast-tracking honest callers to instant green-lane settlement while compiling quiet evidence briefs for SIU investigators on anomalies.',
    hitlBranch: 'Branch A (high trust score → instant green-lane settlement) · Branch C (synthetic media or syndicate graph anomaly → silent SIU investigator dossier, never auto-accuse customer).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Audio & Media Capture', detail: 'Captures live FNOL voice stream, uploaded crash photos/videos, and device metadata in real time.' },
      { phase: '02 · REASON', title: 'Forensic & Graph Check', detail: 'Detects synthetic pixel edits, voice cloning, and repeat garage/tow/claimant syndicate links.' },
      { phase: '03 · ACT (MCP)', title: 'Green-Lane or SIU Route', detail: 'Tags honest claims for instant STP release or quietly opens a structured SIU investigation dossier.' },
      { phase: '04 · VERIFY', title: 'Zero-Bias Human Gate', detail: 'Ensures no automated denial or accusation occurs; human SIU specialist validates all flagged evidence.' }
    ],
    bom: ['Gemini Multimodal Forensics', 'Vertex AI Graph / Anomaly Detection', 'BigQuery SIU Intelligence', 'Model Armor']
  },

  // PROPERTY & HOME (#05 - #08)
  {
    id: '#05', num: '05', symbol: 'Gp', name: 'Geospatial Property UW',
    fullName: 'Geospatial Property Risk Score & Pre-Bind UW Copilot',
    segment: 'property', segmentLabel: 'Property & Home', colorClass: 'seg-property',
    personas: ['EX', 'PX', 'CX'], autonomy: 'L3–L4', autonomyKey: 'L3', horizon: 'H1', horizonKey: 'H1',
    lever: 'Pre-Bind Clarity + Risk Selection',
    problem: 'Homeowners abandon 40-question property application forms, yet insurers still bind hidden roof decay, flood-basin elevation risk, and fire-exposure hazards that trigger nasty post-bind cancellations.',
    impact: 'Combines Google Earth Engine / aerial imagery, municipal flood contours, and historical cyclone tracks to auto-populate property attributes from just a street address—delivering transparent pre-bind risk scores and actionable mitigation discounts.',
    hitlBranch: 'Branch A (clean geospatial score → instant pre-filled quote) · Branch B (borderline roof/flood exposure → UW copilot generates photo-backed mitigation checklist).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Address & Aerial Fetch', detail: 'Pulls parcel footprint, high-res aerial roof imagery, elevation contours, and flood-zone layers.' },
      { phase: '02 · REASON', title: 'Peril & Hazard Vision', detail: 'Scores roof condition, drainage slope, overhanging tree risk, and historical monsoon flood depth.' },
      { phase: '03 · ACT (MCP)', title: 'Pre-Fill Quote & Terms', detail: 'Auto-populates PAS rating factors, applies peril pricing, and proposes mitigation discount options.' },
      { phase: '04 · VERIFY', title: 'UW Boundary Sign-Off', detail: 'Routes borderline exposures with annotated aerial snapshots to property underwriter for 1-click bind.' }
    ],
    bom: ['Google Earth Engine / Maps Aerial', 'Gemini Multimodal Vision', 'ADK UW Copilot', 'BigQuery GIS']
  },
  {
    id: '#06', num: '06', symbol: 'Sp', name: 'Smart Home Prevention',
    fullName: 'Smart Property Predict-and-Prevent & Maintenance Ecosystem',
    segment: 'property', segmentLabel: 'Property & Home', colorClass: 'seg-property',
    personas: ['CX', 'PX'], autonomy: 'L4', autonomyKey: 'L4', horizon: 'H2', horizonKey: 'H2',
    lever: 'Risk Transformation (Water Loss Cut)',
    problem: 'Silent under-sink pipe leaks, power-surge faults, and clogged terrace drains go undetected until they cause catastrophic water or fire damage costing lakhs in repairs and displacement.',
    impact: 'Listens to smart water-flow, humidity, and electrical IoT sensors continuously; when an anomaly spikes, the agent alerts the homeowner on WhatsApp, triggers smart shut-off valves with consent, and dispatches a vetted local plumber or electrician before damage spreads.',
    hitlBranch: 'Branch A (early leak alert + 1-click homeowner consent to trigger valve shut-off & book insured maintenance visit).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'IoT Sensor Telemetry', detail: 'Receives continuous water-pressure, moisture, smoke, and voltage-spike events via Eventarc/Pub/Sub.' },
      { phase: '02 · REASON', title: 'Anomaly vs. Normal Use', detail: 'Distinguishes continuous micro-leaks or short-circuit heat signatures from routine household usage.' },
      { phase: '03 · ACT (MCP)', title: 'Shut-Off & Dispatch', detail: 'Alerts homeowner via WhatsApp, triggers smart valve shut-off, and books nearest vetted contractor.' },
      { phase: '04 · VERIFY', title: 'Loss-Avoided Closure', detail: 'Confirms sensor returns to normal baseline, settles micro-visit invoice, and credits prevention points.' }
    ],
    bom: ['Pub/Sub IoT Ingestion', 'Eventarc + ADK Prevention Agent', 'Partner Contractor MCP API', 'Firestore State']
  },
  {
    id: '#07', num: '07', symbol: 'Sh', name: 'Sharing-Economy Host',
    fullName: 'Sharing-Economy Host Infrastructure (StaySure)',
    segment: 'property', segmentLabel: 'Property & Home', colorClass: 'seg-property',
    personas: ['CX', 'PX'], autonomy: 'L4', autonomyKey: 'L4', horizon: 'H2', horizonKey: 'H2',
    lever: 'Embedded Niche Infrastructure',
    problem: 'Homestay, vacation-villa, and short-term rental hosts fall into coverage gaps because standard residential policies exclude paying guests while commercial hotel policies are too rigid and expensive.',
    impact: 'Integrates directly into booking-platform webhooks to bind per-stay property and guest-liability cover automatically, and resolves post-checkout furnishing damage claims in minutes via host photo verification.',
    hitlBranch: 'Branch A (automated per-stay bind & verified micro-damage payout <₹15,000) · Branch B (guest bodily injury or major structural damage → specialist liability adjuster).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'OTA Booking Webhook', detail: 'Receives guest check-in/out dates, property inventory profile, and post-stay inspection photos.' },
      { phase: '02 · REASON', title: 'Stay Risk & Damage Diff', detail: 'Prices stay-specific occupancy risk or compares check-out damage photos against baseline room photos.' },
      { phase: '03 · ACT (MCP)', title: 'Per-Stay Bind / Payout', detail: 'Issues per-booking cover certificate automatically or disburses verified replacement cost via UPI.' },
      { phase: '04 · VERIFY', title: 'Host & Platform Sync', detail: 'Updates OTA host dashboard, logs evidence hash, and escalates bodily-injury claims to human adjuster.' }
    ],
    bom: ['Apigee Embedded APIs', 'ADK Policy Agent', 'Gemini Vision Damage Verify', 'Cloud Spanner']
  },
  {
    id: '#08', num: '08', symbol: 'Ct', name: 'Household & CAT Surge',
    fullName: 'Unified Household Super-App & CAT Surge Hospitality Engine',
    segment: 'property', segmentLabel: 'Property & Home', colorClass: 'seg-property',
    personas: ['CX', 'EX'], autonomy: 'L3–L4', autonomyKey: 'L3', horizon: 'H2', horizonKey: 'H2',
    lever: '95/5 Hospitality + Household NRR',
    problem: 'When cyclones, cloudbursts, or urban floods hit a city, traditional call centers collapse under 20× volume spikes, leaving displaced families stranded for days without hotel rooms or emergency cash.',
    impact: 'Correlates live weather/flood polygons against active policyholder addresses to trigger proactive outreach, elastically scales multilingual Gemini Live voice support, books emergency hotels, pushes instant UPI relief stipends, and hands distressed families directly to human 95/5 Dreamweaver Controllers.',
    hitlBranch: 'Branch A (proactive shelter booking & instant ₹25,000 emergency relief stipend) · Branch C (elderly/medical distress or total home loss → immediate warm transfer to dedicated human Controller).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'CAT Polygon & Distress', detail: 'Cross-matches live cyclone/flood alerts with household geo-pins and incoming multilingual voice calls.' },
      { phase: '02 · REASON', title: 'Triage & Relief Sizing', detail: 'Assesses habitability loss, verifies Additional Living Expense (ALE) limits, and detects caller distress.' },
      { phase: '03 · ACT (MCP)', title: 'Hotel & Relief Push', detail: 'Reserves nearby safe hotel rooms, disburses emergency UPI relief stipend, and opens CAT claim file.' },
      { phase: '04 · VERIFY', title: '95/5 Human Care Handoff', detail: 'Routes high-distress or total-loss households to a human Dreamweaver Controller with full context brief.' }
    ],
    bom: ['Gemini Live Multilingual Voice', 'GECX Agent Studio + Agent Assist', 'Google Maps Weather/CAT Alerts', 'Customer 360']
  },

  // HEALTH & BENEFITS (#09 - #13)
  {
    id: '#09', num: '09', symbol: 'Eb', name: 'Benefits Intelligence OS',
    fullName: 'Employee Benefits Intelligence OS & Proactive Claims Discovery',
    segment: 'health', segmentLabel: 'Health & Benefits', colorClass: 'seg-health',
    personas: ['CX', 'PX'], autonomy: 'L3', autonomyKey: 'L3', horizon: 'H1–H2', horizonKey: 'H1',
    lever: 'Good Profits + Group EGR',
    problem: 'Corporate employees and HR teams leave over 30% of paid wellness, dental, OPD, and dependent benefits untouched due to confusing portals and manual HR spreadsheet endorsements—hurting perceived value at renewal.',
    impact: 'Embeds directly into WhatsApp, Slack, and Microsoft Teams to answer eligibility questions in plain language, pre-fill OPD reimbursement claims from snapped pharmacy/lab receipts, and automate HR dependent additions without spreadsheet ping-pong.',
    hitlBranch: 'Branch A (instant OPD receipt reimbursement & automated dependent KYC verification) · Branch B (custom corporate top-up or policy endorsement → HR administrator 1-click approve).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'HR Feed & Receipt Snap', detail: 'Reads HRMS joiner/dependent updates and snapped pharmacy, diagnostic, or OPD bills from chat.' },
      { phase: '02 · REASON', title: 'Group Sub-Limit Match', detail: 'Checks employer-specific GMC rules, unused preventive credits, and family floater balances.' },
      { phase: '03 · ACT (MCP)', title: 'OPD Claim & Endorse', detail: 'Pre-fills and submits clean OPD claims to core PAS and syncs dependent e-cards instantaneously.' },
      { phase: '04 · VERIFY', title: 'Utilization & HR Sync', detail: 'Confirms instant reimbursement credit to employee and updates HR renewal value dashboard.' }
    ],
    bom: ['Gemini Enterprise App', 'ADK Benefits Agent', 'Policy Knowledge Graph', 'BigQuery Engagement Analytics']
  },
  {
    id: '#10', num: '10', symbol: 'Hc', name: 'Health Cost Transparency',
    fullName: 'Healthcare Cost Transparency & Retail/Medicare Match OS',
    segment: 'health', segmentLabel: 'Health & Benefits', colorClass: 'seg-health',
    personas: ['CX', 'EX'], autonomy: 'L2–L3', autonomyKey: 'L2', horizon: 'H1', horizonKey: 'H1',
    lever: 'Pre-Care Price Clarity + AI QA',
    problem: 'Families only learn about proportionate room-rent deductions, disease waiting periods, and non-payable consumables when handed an unexpected ₹60,000 shortfall bill at the hospital discharge counter.',
    impact: 'Generates an interactive GenUI pre-admission cost estimator grounded in the exact policy wording and local hospital tariff schedules—showing clear rupee-by-rupee insurer vs. out-of-pocket splits across room categories before admission.',
    hitlBranch: 'Branch A (grounded GenUI estimate citing exact policy clause & section number) · Branch B (high out-of-pocket warning → suggests 100%-covered network hospital or room tier).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Procedure & Policy Input', detail: 'Captures planned surgery/treatment, chosen hospital, room tier, and active policy document ID.' },
      { phase: '02 · REASON', title: 'Clause & Tariff Calc', detail: 'Cross-checks room-rent caps, proportionate deduction math, waiting periods, and PPN package rates.' },
      { phase: '03 · ACT (MCP)', title: 'GenUI Split Breakdown', detail: 'Renders interactive rupee breakdown comparing insurer payout vs. out-of-pocket across nearby hospitals.' },
      { phase: '04 · VERIFY', title: 'Clause Citation Guard', detail: 'Model Armor verifies every rupee figure cites an exact policy clause with zero hallucinated coverage.' }
    ],
    bom: ['Gemini Structured Output (GenUI)', 'Vertex AI Search (Policy Wordings)', 'Hospital Tariff BigQuery DB', 'Model Armor']
  },
  {
    id: '#11', num: '11', symbol: 'Hn', name: 'Health Care Navigator',
    fullName: 'Multi-Agent Health Companion & Preventive Care Navigator',
    segment: 'health', segmentLabel: 'Health & Benefits', colorClass: 'seg-health',
    personas: ['CX', 'PX'], autonomy: 'L3', autonomyKey: 'L3', horizon: 'H2', horizonKey: 'H2',
    lever: 'Daily Care Steering (MLR Cut)',
    problem: 'Health insurers stay completely silent between annual renewal bills, allowing manageable chronic conditions like diabetes, hypertension, and cardiac risk to escalate into avoidable emergency ICU admissions.',
    impact: 'Acts as a vernacular health companion that explains uploaded blood/lab reports in simple language, nudges timely refills and preventive checkups, and steers members to high-outcome cashless network specialists.',
    hitlBranch: 'Branch A (lab report explanation, diet/medication reminders & preventive booking) · Branch C (clinical red-flag biomarker or symptom → warm escalation to licensed tele-doctor or care nurse).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Labs & Wearable Signals', detail: 'Parses uploaded diagnostic PDFs, HbA1c/lipid trends, medication adherence, and wearable vitals.' },
      { phase: '02 · REASON', title: 'Clinical Risk Triage', detail: 'Identifies rising chronic escalation risk, missed screenings, and optimal network specialist matches.' },
      { phase: '03 · ACT (MCP)', title: 'Care Nudge & Booking', detail: 'Sends plain-language vernacular report summaries and books covered diagnostic or specialist slots.' },
      { phase: '04 · VERIFY', title: 'Clinical Safety Escalate', detail: 'Enforces medical safety guardrails and warm-transfers any red-flag symptoms to a licensed clinician.' }
    ],
    bom: ['MedLM / Gemini Multimodal', 'ADK Multi-Agent Care Loop', 'FHIR / Healthcare API', 'Wearable Pub/Sub Streams']
  },
  {
    id: '#12', num: '12', symbol: 'Cd', name: '<60m Cashless Discharge',
    fullName: 'Clinical Document AI & <60-Min Cashless Discharge Fabric',
    segment: 'health', segmentLabel: 'Health & Benefits', colorClass: 'seg-health',
    personas: ['EX', 'PX', 'CX'], autonomy: 'L3–L4', autonomyKey: 'L4', horizon: 'H1', horizonKey: 'H1',
    lever: 'Kills #1 Hospital Trauma Seam',
    problem: 'Recovered patients and anxious families are trapped in hospital lobbies for 6 to 12 hours while TPA teams manually key 80-page itemized bills, decipher handwritten doctor discharge notes, and argue over consumables—breaching IRDAI’s 1-hour pre-auth and 3-hour discharge rules.',
    impact: 'Gemini Multimodal parses entire multi-page itemized bills, lab attachments, and handwritten clinical summaries in under 45 seconds, maps every line item to NHCX/ICD-10 codes and negotiated hospital tariffs, flags inflated or non-payable items, and clears clean discharges in minutes.',
    hitlBranch: 'Branch A (clean bill within negotiated package tariff → instant NHCX cashless approval) · Branch B (deduction or clinical query → UM nurse reviews side-by-side cited line items for 1-click adjudication).',
    loop: [
      { phase: '01 · PERCEIVE', title: '80-Page Bill & Note OCR', detail: 'Ingests NHCX discharge bundle: handwritten doctor summaries, lab sheets, and itemized pharmacy bills.' },
      { phase: '02 · REASON', title: 'Tariff & Medical Audit', detail: 'Maps ICD-10/PCS codes, verifies medical necessity, strips non-payables, and detects bill inflation.' },
      { phase: '03 · ACT (MCP)', title: 'NHCX Approval Letter', detail: 'Posts adjudicated settlement amount to NHCX rail, updates PAS reserve, and alerts patient on WhatsApp.' },
      { phase: '04 · VERIFY', title: 'UM Nurse Clause Review', detail: 'Routes any deduction or ambiguity to UM nurse with exact bill page highlights to meet <60m SLA.' }
    ],
    bom: ['Gemini Multimodal Vision', 'Document AI / Healthcare API', 'NHCX / ABDM API Integration', 'ADK Adjudication Agent', 'BigQuery Fraud Audit']
  },
  {
    id: '#13', num: '13', symbol: 'Sj', name: 'Specialty Journey OS',
    fullName: 'Outcome-Based Specialty Journey OS (Maternity / Oncology / Fertility)',
    segment: 'health', segmentLabel: 'Health & Benefits', colorClass: 'seg-health',
    personas: ['CX', 'PX'], autonomy: 'L3', autonomyKey: 'L3', horizon: 'H2–H3', horizonKey: 'H2',
    lever: 'Predictive Specialty Inclusion',
    problem: 'Patients navigating multi-month episodes like oncology chemotherapy, high-risk maternity, or fertility face dozens of separate pre-authorizations, fragmented clinic handoffs, and overwhelming emotional isolation.',
    impact: 'Maintains a long-running stateful clinical episode plan in Spanner that pre-authorizes entire multi-cycle treatment bundles once, coordinates appointments across oncology/maternity clinics, and pairs proactive emotional check-ins with a dedicated human nurse concierge.',
    hitlBranch: 'Branch B (bundled multi-cycle clinical pre-authorization approved once by medical director) · Branch C (dedicated human clinical concierge handles sensitive diagnoses and emotional milestones).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Episode & Care Plan', detail: 'Captures oncology/maternity diagnosis, multi-cycle protocol, specialist team, and milestone dates.' },
      { phase: '02 · REASON', title: 'Bundle Auth & Gap Check', detail: 'Validates full-episode benefit eligibility, chemo/delivery sub-limits, and care-protocol adherence.' },
      { phase: '03 · ACT (MCP)', title: 'Multi-Cycle Sync', detail: 'Issues single bundled pre-auth across clinics, schedules follow-up labs, and triggers pharmacy delivery.' },
      { phase: '04 · VERIFY', title: 'Nurse Concierge Check', detail: 'Coordinates warm human clinical nurse check-ins at emotional milestones and tracks recovery outcomes.' }
    ],
    bom: ['ADK Long-Running Stateful Workflows', 'Cloud Spanner Journey State', 'GECX Agent Assist', 'FHIR Connectors']
  },

  // LIFE & ANNUITIES (#14 - #16)
  {
    id: '#14', num: '14', symbol: 'Lf', name: 'Financial Life OS',
    fullName: 'Hybrid Human+AI Financial Life & Dynamic Protection OS',
    segment: 'life', segmentLabel: 'Life & Annuities', colorClass: 'seg-life',
    personas: ['CX', 'PX'], autonomy: 'L2–L3', autonomyKey: 'L2', horizon: 'H2', horizonKey: 'H2',
    lever: 'Lifelong Guidance + Laddering',
    problem: 'Life insurance is bought once as a static PDF contract and ignored for a decade—leaving families dangerously underinsured after home loans or children, or stuck in mismatched investment-linked plans.',
    impact: 'Connects with consented Account Aggregator financial goals to model live protection gaps and retirement cash flows via interactive GenUI sliders, pairing always-on AI life-event nudges with human wealth advisors for dynamic cover laddering.',
    hitlBranch: 'Branch B (interactive GenUI protection-gap & laddering simulation reviewed jointly with licensed human advisor before policy top-up).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Life Event & AA Signal', detail: 'Ingests consented Account Aggregator liabilities, income shifts, child/home milestones, and active policies.' },
      { phase: '02 · REASON', title: 'Protection Gap Model', detail: 'Calculates inflation-adjusted sum assured gap, retirement annuity trajectory, and tax-optimal riders.' },
      { phase: '03 · ACT (MCP)', title: 'GenUI Ladder Planner', detail: 'Generates personalized interactive laddering options and schedules pre-briefed human advisor review.' },
      { phase: '04 · VERIFY', title: 'Suitability & Consent', detail: 'Records plain-language illustration acknowledgment and IRDAI suitability sign-off before execution.' }
    ],
    bom: ['Gemini Pro Reasoning', 'Account Aggregator / Open Finance APIs', 'GenUI Interactive Simulators', 'BigQuery CLV Engine']
  },
  {
    id: '#15', num: '15', symbol: 'Au', name: 'Exam-Free UW & APS AI',
    fullName: 'Accelerated Exam-Free Underwriting & Medical APS Summarizer',
    segment: 'life', segmentLabel: 'Life & Annuities', colorClass: 'seg-life',
    personas: ['EX', 'CX', 'PX'], autonomy: 'L3–L4', autonomyKey: 'L3', horizon: 'H1', horizonKey: 'H1',
    lever: '+25% Placement Ratio Velocity',
    problem: 'Life applicants wait 3 to 6 weeks for physical medical exams and manual underwriter review of 150-page Attending Physician Statements (APS)—causing over 30% of eager buyers to drop out before issuance.',
    impact: 'Gemini Long-Context digests entire medical histories, lab results, and tele-medical transcripts in 60 seconds with page-linked citations—fast-tracking clean profiles to instant exam-free digital issuance while briefing underwriters on complex comorbidities.',
    hitlBranch: 'Branch A (clean mortality score → instant exam-free digital STP issuance) · Branch B (sub-standard medical disclosures → page-cited APS risk brief for human medical underwriter decision).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'APS & Tele-Med Intake', detail: 'Ingests 150-page Attending Physician Statements, lab panels, ABHA records, and tele-UW transcripts.' },
      { phase: '02 · REASON', title: 'Mortality & Rule Graph', detail: 'Extracts chronic conditions, surgeries, and medication history against Swiss Re / Munich Re UW manuals.' },
      { phase: '03 · ACT (MCP)', title: 'Exam-Free Bind or Brief', detail: 'Triggers instant STP policy issuance for clean risks or drafts cited rating-loading brief in UW workbench.' },
      { phase: '04 · VERIFY', title: 'Cited Medical Sign-Off', detail: 'Every extracted clinical fact links to the exact APS page so medical underwriters verify in minutes.' }
    ],
    bom: ['Gemini Long-Context Multimodal', 'Document AI Medical Parser', 'ADK Underwriting Agent', 'Explainable Risk Scoring']
  },
  {
    id: '#16', num: '16', symbol: 'Zn', name: 'Zero-NIGO Advisor Copilot',
    fullName: 'Zero-NIGO Life/Annuity Selling & Product Config Copilot',
    segment: 'life', segmentLabel: 'Life & Annuities', colorClass: 'seg-life',
    personas: ['PX', 'EX'], autonomy: 'L3', autonomyKey: 'L3', horizon: 'H1', horizonKey: 'H1',
    lever: '−70% NIGO + Advisor Productivity',
    problem: 'Field agents and bancassurance RMs juggle 15+ complex term, ULIP, and annuity rulebooks—leading to wrong illustrations, missing riders, and high Not-In-Good-Order (NIGO) application bounce-backs.',
    impact: 'Sits on the advisor’s tablet/mobile during client meetings to validate rider combinations, income multipliers, e-KYC, and suitability disclosures in real time—ensuring every application submits clean on the first try.',
    hitlBranch: 'Branch B (live pre-submission validation and automated vernacular consent video capture before PAS submission).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Live Meeting & e-KYC', detail: 'Captures client age, income, goals, Aadhaar/PAN e-KYC, and selected rider inputs on advisor tablet.' },
      { phase: '02 · REASON', title: 'Rules & NIGO Pre-Check', detail: 'Validates sum-assured caps, rider compatibility, financial underwriting docs, and IRDAI suitability.' },
      { phase: '03 · ACT (MCP)', title: 'Clean Proposal Submit', detail: 'Auto-generates compliant benefit illustration, triggers e-Sign, and writes zero-error packet to PAS.' },
      { phase: '04 · VERIFY', title: 'Client Consent Lock', detail: 'Confirms plain-language customer disclosure understanding and logs immutable zero-NIGO receipt.' }
    ],
    bom: ['Custom ADK Advisor Mobile App', 'Gemini Enterprise Agent Platform', 'Higson/PAS Rules MCP Tool', 'Gemini Live Roleplay Trainer']
  },

  // COMMERCIAL & WC (#17 - #21)
  {
    id: '#17', num: '17', symbol: 'Su', name: 'Submission & Loss-Run UW',
    fullName: 'Commercial Submission, Loss-Run & Policy-Checking Workspace',
    segment: 'commercial', segmentLabel: 'Commercial & WC', colorClass: 'seg-commercial',
    personas: ['EX', 'PX'], autonomy: 'L2–L3', autonomyKey: 'L3', horizon: 'H1', horizonKey: 'H1',
    lever: '3–5× UW Submission Capacity',
    problem: 'Commercial underwriters spend 70% of their week manually re-keying unstructured 100-page broker ACORD PDFs, multi-carrier Excel loss runs, and renewal endorsement diffs—losing first-to-quote broker mindshare.',
    impact: 'Multi-agent ingestion extracts every property schedule, loss-run severity trend, and prior-policy exclusion in minutes, scores risk against carrier appetite and CAT accumulation limits, and drafts a ready-to-bind quote memo.',
    hitlBranch: 'Branch B (commercial underwriter reviews cited loss-run trends, pricing guidance, and exclusion diffs before 1-click quote release).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'ACORD & Loss-Run Ingest', detail: 'Extracts broker emails, 100-page SOV schedules, Excel loss runs, and expiring policy PDFs.' },
      { phase: '02 · REASON', title: 'Appetite & Diff Analysis', detail: 'Checks NAICS/NIC appetite, CAT accumulation, 5-year loss frequency, and clause-by-clause wording diffs.' },
      { phase: '03 · ACT (MCP)', title: 'Quote Memo & PAS Load', detail: 'Populates rating worksheet in commercial PAS and drafts broker quote letter with subjectivities.' },
      { phase: '04 · VERIFY', title: 'UW Pricing Authority', detail: 'Routes quote packet with source-page citations to human underwriter for authority sign-off and release.' }
    ],
    bom: ['ADK Multi-Agent Workbench', 'Gemini Long-Context + Document AI', 'BigQuery Portfolio Exposure', 'MCP Core PAS Tools']
  },
  {
    id: '#18', num: '18', symbol: 'Wc', name: 'AI Class & Payroll Audit',
    fullName: 'AI Business Classification, WC & Continuous Payroll Audit',
    segment: 'commercial', segmentLabel: 'Commercial & WC', colorClass: 'seg-commercial',
    personas: ['CX', 'EX'], autonomy: 'L3–L4', autonomyKey: 'L4', horizon: 'H1–H2', horizonKey: 'H1',
    lever: 'Zero Audit-Shock SMB Scale',
    problem: 'SMEs are routinely misclassified at onboarding or experience seasonal workforce swings—triggering shocking six-figure year-end Workers’ Compensation audit bills that destroy trust and cause instant churn.',
    impact: 'Verifies true business operations using GST/MCA filings and web grounding, then connects to live payroll APIs for continuous pay-as-you-go premium reconciliation so there is zero year-end audit surprise.',
    hitlBranch: 'Branch A (automated monthly pay-as-you-go payroll sync) · Branch B (material headcount or hazard-class change → alerts SME CFO & broker for transparent approval).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'GST & Payroll Sync', detail: 'Ingests live monthly payroll API feeds, GST/business registry filings, and site activity updates.' },
      { phase: '02 · REASON', title: 'Class & Exposure Verify', detail: 'Validates true occupation hazard codes and recalculates exact monthly earned Workers’ Comp exposure.' },
      { phase: '03 · ACT (MCP)', title: 'Pay-As-You-Go Adjust', detail: 'Posts smooth monthly billing adjustments to PAS ledger so year-end reconciliation stays at zero variance.' },
      { phase: '04 · VERIFY', title: 'CFO & Broker Notice', detail: 'Explains any class or headcount delta transparently to the SME owner with 1-click confirmation.' }
    ],
    bom: ['Vertex AI Search Grounding', 'Payroll/GST API Connectors', 'BigQuery Continuous Billing', 'ADK Audit Agent']
  },
  {
    id: '#19', num: '19', symbol: 'Ci', name: 'Smart COI & Contract Net',
    fullName: 'AI Contract-to-Coverage & Continuous Smart COI Network',
    segment: 'commercial', segmentLabel: 'Commercial & WC', colorClass: 'seg-commercial',
    personas: ['PX', 'CX'], autonomy: 'L4', autonomyKey: 'L4', horizon: 'H2', horizonKey: 'H2',
    lever: 'Live Compliance Infrastructure',
    problem: 'Contractors and SME vendors wait days for brokers to manually issue Certificates of Insurance (COIs) and check dense client MSAs for Additional Insured or Waiver of Subrogation clauses—delaying project kickoffs and invoices.',
    impact: 'Reads an uploaded vendor contract in seconds, confirms whether existing policies satisfy every insurance clause (or offers 1-click endorsement bind for gaps), and generates a cryptographically verifiable Smart COI in under 30 seconds.',
    hitlBranch: 'Branch A (policy meets contract requirements → autonomous <30s Smart COI issuance) · Branch B (missing endorsement or limit gap → 1-click paid endorsement bind before COI release).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Vendor MSA Upload', detail: 'Ingests client master service agreement, lease insurance clause, or broker WhatsApp COI request.' },
      { phase: '02 · REASON', title: 'Clause-to-Policy Match', detail: 'Compares required limits, Additional Insured, and Waiver of Subrogation terms against live PAS cover.' },
      { phase: '03 · ACT (MCP)', title: 'Bind Gap & Issue COI', detail: 'Auto-prices any missing endorsement for 1-click bind and generates signed digital Smart COI.' },
      { phase: '04 · VERIFY', title: 'Live Verification Link', detail: 'Delivers QR-verifiable COI to certificate holder and auto-refreshes status upon renewal.' }
    ],
    bom: ['Gemini Contract Clause Analyzer', 'ADK Action Agent', 'Cloud Run Verifiable COI API', 'WhatsApp / Broker Portal']
  },
  {
    id: '#20', num: '20', symbol: 'Aa', name: 'AI Assurance & Claims Ops',
    fullName: 'AI Assurance (Tech/AI-Risk) & AI-Prepared Commercial Claims Ops',
    segment: 'commercial', segmentLabel: 'Commercial & WC', colorClass: 'seg-commercial',
    personas: ['CX', 'EX'], autonomy: 'L3', autonomyKey: 'L3', horizon: 'H2', horizonKey: 'H2',
    lever: 'Emerging Risk + Litigation Cut',
    problem: 'Mid-market and enterprise clients face fast-evolving cyber, cloud, and generative-AI liability risks, while complex commercial liability claims accumulate thousands of pages of discovery docs and spiral into costly multi-year litigation.',
    impact: 'Continuously monitors consented cloud/cyber security telemetry to warn clients before breaches happen, and when complex commercial claims arise, Gemini Long-Context builds complete fact chronologies and reserve recommendations early to settle fairly before litigation escalates.',
    hitlBranch: 'Branch B (complex coverage/reserve recommendation reviewed by specialist claims counsel) · Branch C (attorney-represented or bodily-injury litigation → full chronology handed to senior litigation adjuster).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Cyber & Discovery Ingest', detail: 'Ingests cloud posture telemetry, incident reports, legal notices, and 500+ page claim discovery packets.' },
      { phase: '02 · REASON', title: 'Chronology & Liability', detail: 'Builds cited event timelines, checks cyber/E&O policy triggers, and predicts litigation escalation risk.' },
      { phase: '03 · ACT (MCP)', title: 'Mitigate & Reserve Plan', detail: 'Dispatches breach-prevention alerts to client CISO or drafts early settlement & reserve brief in claims OS.' },
      { phase: '04 · VERIFY', title: 'Counsel Governance Gate', detail: 'Applies Model Armor privilege guardrails and routes all legal/reserve actions to senior claims counsel.' }
    ],
    bom: ['Gemini Pro Long-Context', 'Security Command Center Telemetry', 'ADK Chronology Agent', 'Model Armor']
  },
  {
    id: '#21', num: '21', symbol: 'Gg', name: 'Event-Driven Gig Cover',
    fullName: 'Event-Driven Freelancer & Gig Commercial Protection Engine',
    segment: 'commercial', segmentLabel: 'Commercial & WC', colorClass: 'seg-commercial',
    personas: ['CX', 'PX'], autonomy: 'L4', autonomyKey: 'L4', horizon: 'H2–H3', horizonKey: 'H2',
    lever: 'Activity-Triggered Modular Cover',
    problem: 'Millions of delivery riders, urban technicians, and freelance contractors cannot afford static annual commercial liability or income-protection policies, leaving both workers and platforms exposed.',
    impact: 'Listens to platform shift-start and job-completion webhooks to toggle modular accident, liability, and equipment cover on/off automatically per active shift—settling micro-premiums and verified shift-injury payouts instantaneously via UPI.',
    hitlBranch: 'Branch A (fully automated shift-triggered bind & bounded instant injury/income payout) · Branch B (extended disability claim → human case manager handoff).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Shift Start Webhook', detail: 'Captures gig platform check-in, job category, geolocation, and active shift duration via Pub/Sub.' },
      { phase: '02 · REASON', title: 'Shift-Level Underwrite', detail: 'Applies dynamic per-hour accident, public liability, and weather-disruption cover rules.' },
      { phase: '03 · ACT (MCP)', title: 'Toggle Cover & Micro-Pay', detail: 'Writes active shift cover to Spanner ledger and auto-settles micro-deduction or verified UPI claim.' },
      { phase: '04 · VERIFY', title: 'Worker Receipt & SLA', detail: 'Sends instant WhatsApp shift-protection badge to worker and reconciles daily platform bordereaux.' }
    ],
    bom: ['Pub/Sub Shift Event Bus', 'Cloud Spanner High-Throughput Ledger', 'ADK Policy Agent', 'UPI Reserve Pay']
  },

  // EMBEDDED, PARAMETRIC & BANCA (#22 - #25)
  {
    id: '#22', num: '22', symbol: 'Ba', name: 'Banca Control Tower',
    fullName: 'AI Bancassurance Control Tower & Suitability Governance',
    segment: 'embedded', segmentLabel: 'Embedded & Banca', colorClass: 'seg-embedded',
    personas: ['PX', 'EX', 'CX'], autonomy: 'L3–L4', autonomyKey: 'L3', horizon: 'H1', horizonKey: 'H1',
    lever: 'Zero-Misselling Trust & DPDP/IRDAI',
    problem: 'High-pressure bank branch cross-selling causes India’s highest volume of mis-selling complaints, regulatory show-cause notices, free-look cancellations, and 13th-month persistency collapses—while manual QA samples less than 2% of calls.',
    impact: 'Gemini Audio audits 100% of Hinglish and regional bancassurance sales and pre-issuance verification calls automatically, flags misleading return promises or senior-citizen suitability breaches in real time, and enforces verifiable DPDP/IRDAI customer consent before policy issuance.',
    hitlBranch: 'Branch A (100% compliant sales call & DPDP consent verified → instant policy issuance) · Branch C (mis-selling phrase or suitability breach detected → hold issuance & trigger independent verification callback).',
    loop: [
      { phase: '01 · PERCEIVE', title: '100% Sales Audio Ingest', detail: 'Streams Hinglish/regional branch calls, PIVC videos, and digital consent artifacts continuously.' },
      { phase: '02 · REASON', title: 'Suitability & Risk Audit', detail: 'Detects guaranteed-return misstatements, lock-in omissions, age/income mismatch, and pressure cues.' },
      { phase: '03 · ACT (MCP)', title: 'Release or Hold Policy', detail: 'Clears compliant applications for issuance or holds flagged policies and pushes RM coaching cards.' },
      { phase: '04 · VERIFY', title: 'Compliance Vault & PIVC', detail: 'Logs immutable DPDP/IRDAI audit proof in BigQuery and triggers independent callback on red flags.' }
    ],
    bom: ['Gemini Audio 100% Call QA', 'BigQuery Compliance Lake', 'Custom ADK RM Copilot', 'DPDP Consent Audit Vault']
  },
  {
    id: '#23', num: '23', symbol: 'Pa', name: 'Zero-Claim Parametric',
    fullName: 'Event Intelligence & Zero-Claim Parametric Resolution',
    segment: 'embedded', segmentLabel: 'Embedded & Banca', colorClass: 'seg-embedded',
    personas: ['CX', 'PX'], autonomy: 'L4–L5', autonomyKey: 'L5', horizon: 'H1–H2', horizonKey: 'H1',
    lever: 'Zero-LAE + Viral ENC Advocacy',
    problem: 'Forcing travelers, gig riders, or small farmers to fill out forms and upload boarding passes or weather proof for a ₹2,000 flight delay or heatwave payout costs more to process than the claim itself and destroys customer delight.',
    impact: 'Continuously monitors trusted third-party oracles (DGCA/FlightStats, IMD heatwave/rainfall grids, seismic feeds); the moment a covered threshold crosses, the agent verifies policy eligibility and pushes an automatic instant UPI payout in under 5 seconds—before the customer files anything.',
    hitlBranch: 'Branch A (cryptographically signed oracle trigger meets policy threshold → L4/L5 zero-touch instant UPI payout + WhatsApp confirmation) · Branch B (conflicting oracle feed → automated secondary source check before release).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Oracle Feed Watch', detail: 'Monitors signed flight-delay, IMD rainfall/heatwave, and seismic API streams via Eventarc.' },
      { phase: '02 · REASON', title: 'Threshold & Cohort Match', detail: 'Matches verified event coordinates/timestamps against active parametric policies and payout tiers.' },
      { phase: '03 · ACT (MCP)', title: 'Zero-Touch UPI Payout', detail: 'Executes instant NPCI UPI disbursement and posts automatic claim-closed entry in core ledger.' },
      { phase: '04 · VERIFY', title: 'Proactive Delight Receipt', detail: 'Sends WhatsApp payout notification before the user asks, logging immutable oracle proof for audit.' }
    ],
    bom: ['Eventarc + BigQuery Oracle Feeds', 'Google Weather / Flight APIs', 'ADK Parametric Payout Agent', 'NPCI UPI Instant Payouts']
  },
  {
    id: '#24', num: '24', symbol: 'Dv', name: 'Embedded Device & Repair',
    fullName: 'Embedded Device Diagnostics, Warranty & Repair Orchestrator',
    segment: 'embedded', segmentLabel: 'Embedded & Banca', colorClass: 'seg-embedded',
    personas: ['CX', 'PX'], autonomy: 'L3–L4', autonomyKey: 'L4', horizon: 'H2', horizonKey: 'H2',
    lever: 'After-Sales Ecosystem Ownership',
    problem: 'When a smartphone screen cracks, an appliance fails, or an EV home charger faults, buyers bounce for weeks between OEM service centers, retail sellers, and insurer call centers arguing over warranty vs. accidental-damage responsibility.',
    impact: 'Runs guided live smartphone-camera diagnostics and IMEI/serial telemetry checks in seconds, automatically determines OEM warranty vs. insurer coverage split, and dispatches doorstep pickup with an instant loaner or replacement swap.',
    hitlBranch: 'Branch A (verified screen/hardware fault & IMEI match → instant doorstep pickup & loaner swap) · Branch B (suspected serial tampering or liquid-damage dispute → technician verification queue).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Live Camera & IMEI Scan', detail: 'Runs guided smartphone camera inspection, touchscreen/sensor self-test, and invoice/IMEI check.' },
      { phase: '02 · REASON', title: 'Warranty vs. Cover Split', detail: 'Classifies damage type, checks OEM warranty vs. extended protection rules, and screens serial fraud.' },
      { phase: '03 · ACT (MCP)', title: 'Doorstep Swap & Repair', detail: 'Books Q-commerce/OEM doorstep pickup, reserves loaner device, and authorizes authorized service center.' },
      { phase: '04 · VERIFY', title: 'Swap QA & Live Tracker', detail: 'Streams real-time repair tracker on WhatsApp and reconciles OEM vs. insurer cost split automatically.' }
    ],
    bom: ['Gemini Live Camera Diagnostics', 'ADK Repair Orchestrator', 'OEM / Q-Commerce Partner APIs', 'Vertex AI Fraud Vision']
  },
  {
    id: '#25', num: '25', symbol: 'Mcx', name: 'MCP/UCP Agent Exchange',
    fullName: 'Composable Embedded Distribution & MCP/UCP Machine Exchange',
    segment: 'embedded', segmentLabel: 'Embedded & Banca', colorClass: 'seg-embedded',
    personas: ['PX', 'CX'], autonomy: 'L4', autonomyKey: 'L4', horizon: 'H2–H3', horizonKey: 'H2',
    lever: 'Agent-Legible M2M Distribution',
    problem: 'As consumers shift to Search AI Mode, Bima Sugam, and personal shopping agents (“Custobots”), insurers locked behind PDF brochures and HTML quote forms become completely invisible at the moment of purchase.',
    impact: 'Publishes structured, real-time machine-readable product catalogs, claims-settlement SLA proof, and instant checkout tools over MCP, UCP, ACP, and AP2/UPI Reserve Pay so partner platforms and consumer AI agents can compare, verify, and bind policies seamlessly.',
    hitlBranch: 'Branch A (delegated machine-to-machine quote & mandate-verified bind within strict actuarial and DPDP guardrails) · Branch B (custom enterprise/high-sum-assured request → warm transfer to human specialist).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Custobot / Partner Query', detail: 'Receives structured MCP/UCP coverage request from Search AI Mode, Bima Sugam, or partner checkout.' },
      { phase: '02 · REASON', title: 'Structured Quote & SLA', detail: 'Matches risk profile to machine-readable policy graph with transparent exclusions and claim-TAT metrics.' },
      { phase: '03 · ACT (MCP)', title: 'Delegated Mandate Bind', detail: 'Executes AP2 / UPI Reserve Pay delegated checkout and writes live policy contract via Apigee gateway.' },
      { phase: '04 · VERIFY', title: 'Cryptographic Receipt', detail: 'Returns verifiable digital policy token to consumer agent and logs Model Armor / DPDP consent trail.' }
    ],
    bom: ['Gemini Enterprise Agent Gateway', 'MCP / UCP / ACP Servers', 'Apigee API Management', 'Bima Sugam & UPI Reserve Pay']
  },

  // HORIZONTAL ENTERPRISE ENABLERS (E1 - E5)
  {
    id: 'E1', num: 'E1', symbol: 'Pf', name: 'Action-Ready Product Core',
    fullName: 'Cloud-Native Action-Ready Core & AI Product Factory',
    segment: 'enabler', segmentLabel: 'Horizontal Enabler', colorClass: 'seg-enabler',
    personas: ['EX', 'PX'], autonomy: 'L4', autonomyKey: 'L4', horizon: 'H2–H3', horizonKey: 'H2',
    lever: 'Decouple Core + Agent Write APIs',
    problem: 'Decades-old PAS mainframes take 9 months to launch a new embedded rider and lack safe transactional write APIs—leaving AI agents trapped as read-only FAQ chatbots that cannot actually endorse policies or settle claims.',
    impact: 'Wraps existing Guidewire, Duck Creek, or TCS BaNCS cores with Apigee + Application Integration strangler APIs and a cloud-native product factory, giving every agent RBAC-scoped, idempotent write tools without risky core rip-and-replace.',
    hitlBranch: 'Platform Backbone: RBAC-scoped MCP write tools with deterministic schema validation, transaction rollback, and immutable audit logs.',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Agent Action Request', detail: 'Receives typed MCP tool call (endorse, bind, reserve, or payout) from any domain agent or partner.' },
      { phase: '02 · REASON', title: 'RBAC & Policy Guard', detail: 'Validates caller identity, financial authority threshold, rating rules, and idempotency token.' },
      { phase: '03 · ACT (MCP)', title: 'Core PAS Strangler Write', detail: 'Executes atomic API/connector write to Guidewire, BaNCS, or cloud-native Spanner policy ledger.' },
      { phase: '04 · VERIFY', title: 'Rollback & Audit Proof', detail: 'Confirms state commit (or triggers clean compensation rollback) and records immutable trace in Cloud Audit.' }
    ],
    bom: ['Apigee + Application Integration', 'Cloud Run / GKE Microservices', 'Spanner Ledger', 'Agent & Tool Registry']
  },
  {
    id: 'E2', num: 'E2', symbol: 'Dq', name: 'Policy Intelligence Layer',
    fullName: 'Upstream Insurance Data Quality & Open Policy Intelligence Layer',
    segment: 'enabler', segmentLabel: 'Horizontal Enabler', colorClass: 'seg-enabler',
    personas: ['EX', 'PX', 'CX'], autonomy: 'L2–L3', autonomyKey: 'L2', horizon: 'H1', horizonKey: 'H1',
    lever: 'Clean Actuarial/AI Data Foundation',
    problem: 'Fragmented policy systems, dirty partner bordereaux, and unstructured PDF endorsements cause “corporate amnesia”—forcing customers to repeat details and causing AI models to hallucinate outdated exclusions.',
    impact: 'Establishes a unified Customer 360 + Policy Knowledge Graph in BigQuery and Dataplex with automated upstream data-quality gates and Bima Pehchaan consent controls so every agent reasons on 100% verified, household-wide truth.',
    hitlBranch: 'Platform Backbone: Automated Dataplex lineage, PII tokenization, schema-drift quarantine, and human data-steward alerts.',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Multi-Core Data Ingest', detail: 'Streams policy records, claims histories, partner bordereaux, and PDF wordings into BigQuery.' },
      { phase: '02 · REASON', title: 'Quality & Graph Link', detail: 'Runs Dataplex quality checks, resolves household entity graphs, and indexes policy clause vectors.' },
      { phase: '03 · ACT (MCP)', title: 'Serve Grounded Context', detail: 'Exposes low-latency Customer 360 and clause-cited retrieval APIs to all 30 domain agents.' },
      { phase: '04 · VERIFY', title: 'Lineage & DPDP Consent', detail: 'Enforces purpose-bound consent masks, flags upstream schema drift, and logs grounding provenance.' }
    ],
    bom: ['BigQuery Agentic Data Cloud', 'Dataplex Data Quality', 'Vertex AI Vector Search', 'Policy Knowledge Graph']
  },
  {
    id: 'E3', num: 'E3', symbol: 'Of', name: 'Omnichannel Claims Fabric',
    fullName: 'Autonomous Omnichannel Claims, Voice & Journey Execution Fabric',
    segment: 'enabler', segmentLabel: 'Horizontal Enabler', colorClass: 'seg-enabler',
    personas: ['CX', 'EX'], autonomy: 'L3–L4', autonomyKey: 'L3', horizon: 'H1', horizonKey: 'H1',
    lever: 'Sticky Resolution + BPO Upgrade',
    problem: 'Disconnected IVR phone trees, WhatsApp bots, web portals, and outsourced BPO queues erase conversation history every time a policyholder switches channels—tripling perceived customer effort.',
    impact: 'Unifies WhatsApp, voice, mobile app, and web onto a single stateful Gemini Live + GECX Agent Studio fabric with live Agent Assist—converting static PDFs into guided digital flows and handing full intent dossiers seamlessly to human specialists.',
    hitlBranch: 'Platform Backbone: Deterministic Branch A/B/C routing that preserves complete transcript, uploaded evidence, and sentiment across every human handoff.',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Omnichannel State Sync', detail: 'Captures WhatsApp, voice, web, or mobile interactions while hydrating full Customer 360 memory.' },
      { phase: '02 · REASON', title: 'Intent & Emotion Route', detail: 'Detects caller intent, vernacular nuance, and distress level to pick autonomous fix vs. warm handoff.' },
      { phase: '03 · ACT (MCP)', title: 'Guided Fix or Assist', detail: 'Completes transaction end-to-end or opens Agent Assist with pre-filled summary for human Controller.' },
      { phase: '04 · VERIFY', title: 'Zero-Repeat Continuity', detail: 'Persists live journey state across all channels and feeds 100% call telemetry to Conversational Insights.' }
    ],
    bom: ['GECX Agent Studio + Agent Assist', 'Gemini Live Multilingual Voice', 'ADK Journey Orchestrator', 'Conversational Insights']
  },
  {
    id: 'E4', num: 'E4', symbol: 'Br', name: 'AI Broker & Agency OS',
    fullName: 'AI Broker & Independent Agency OS + Licensing & Relationship Hub',
    segment: 'enabler', segmentLabel: 'Horizontal Enabler', colorClass: 'seg-enabler',
    personas: ['PX', 'EX'], autonomy: 'L3', autonomyKey: 'L3', horizon: 'H1–H2', horizonKey: 'H1',
    lever: '2–3× Producer Productivity',
    problem: 'Independent brokers, agency advisors, and Bima Vahaks lose hours logging into 8 different carrier portals, guessing underwriting appetite, and chasing renewal reminders and licensing renewals manually.',
    impact: 'Provides a single AI-powered producer workspace with live multi-carrier Appetite Checker, automated renewal-retention nudges, instant commission visibility, and automated IRDAI/NAIC licensing guardrails.',
    hitlBranch: 'Platform Backbone: Producer-in-the-loop L2/L3 workflows with automated compliance, licensing, and authority checks before binding.',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Client & Renewal Pulse', detail: 'Aggregates producer book-of-business renewals, client inquiries, and active carrier appetite bulletins.' },
      { phase: '02 · REASON', title: 'Appetite & Retention AI', detail: 'Matches risks to best-fit carrier appetite and flags accounts at high renewal-churn or underinsurance risk.' },
      { phase: '03 · ACT (MCP)', title: 'Multi-Carrier Submit', detail: 'Pre-fills clean multi-carrier quote packets, drafts vernacular renewal outreach, and updates CRM.' },
      { phase: '04 · VERIFY', title: 'License & Payout Sync', detail: 'Confirms producer IRDAI/NAIC license validity, logs disclosure proof, and tracks commission settlement.' }
    ],
    bom: ['Gemini Enterprise App', 'ADK Producer & Advisor Agents', 'MCP Carrier Appetite Connectors', 'Cloud Identity']
  },
  {
    id: 'E5', num: 'E5', symbol: 'Dc', name: 'AI Decision & Compare',
    fullName: 'Conversational AI Insurance Decision & Comparison Engine',
    segment: 'enabler', segmentLabel: 'Horizontal Enabler', colorClass: 'seg-enabler',
    personas: ['CX'], autonomy: 'L2–L3', autonomyKey: 'L2', horizon: 'H1–H2', horizonKey: 'H1',
    lever: 'Hick’s Law Advice > Rate Tables',
    problem: 'Traditional 40-row comparison spreadsheets overwhelm insurance shoppers into clicking the lowest headline premium—only to discover punitive co-pays, room-rent caps, or missing add-ons during a claim.',
    impact: 'Replaces cluttered rate tables with Hick’s Law conversational guidance that narrows choices to 3 clear, side-by-side GenUI trade-off cards in plain Hindi/English—explaining real claim-time differences so buyers pick zero-regret cover.',
    hitlBranch: 'Branch B (transparent, clause-grounded recommendation explaining trade-offs clearly; optional 1-click transfer to licensed human advisor).',
    loop: [
      { phase: '01 · PERCEIVE', title: 'Needs & Budget Dialog', detail: 'Captures household profile, medical/asset priorities, and budget via natural vernacular conversation.' },
      { phase: '02 · REASON', title: 'Hick’s Law Curated Fit', detail: 'Scores policies on real claim-time value (exclusions, network, CSR, sub-limits)—not just cheapest price.' },
      { phase: '03 · ACT (MCP)', title: '3-Option GenUI Compare', detail: 'Renders 3 clear trade-off cards with plain-English claim scenarios and instant quote-to-bind CTA.' },
      { phase: '04 · VERIFY', title: 'Zero-Regret Transparency', detail: 'Highlights key waiting periods and exclusions upfront via Model Armor to prevent post-sale regret.' }
    ],
    bom: ['Vertex AI Search & Grounding', 'Gemini GenUI Comparator', 'GEO / Structured Policy Catalog', 'Model Armor']
  }
];
