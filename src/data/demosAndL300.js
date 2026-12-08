export const LIVE_DEMOS = [
  {
    id: 'cashless',
    tabLabel: 'Health: <60m Cashless Discharge (#12)',
    icon: 'medical_services',
    agentIds: '#12 + #04 + E2',
    subtitle: 'IRDAI 3-Hour Cashless Mandate · Multimodal Medical Bill Parsing + NHCX + Forged-Bill Forensics',
    scenarios: [
      {
        id: 'clean_icu',
        label: 'Scenario A: Clean Discharge (Auto-Approve)',
        confidence: 97,
        branch: 'Branch A · Autonomous L4 Approval',
        branchTone: 'branch-a',
        latency: '1.8s end-to-end',
        compliance: 'IRDAI 3-Hr SLA Met (4 min total) · NHCX Verified · DPDP Consent #8841',
        messages: [
          {
            role: 'user',
            sender: 'Hospital TPA Desk (Apollo Bengaluru via NHCX)',
            text: 'Uploaded 42-page final discharge summary + handwritten surgeon notes + itemized pharmacy bill for Policy #HLT-90421 (Ananya Sharma, Appendectomy). Requested cashless clearance: ₹1,42,800.'
          },
          {
            role: 'agent',
            sender: 'Gemini Clinical Adjudication Agent (#12)',
            text: 'Parsed all 42 pages including handwritten OT notes and cross-verified against Policy Schedule HLT-90421 (Zero Co-Pay, Single Private Room eligible, 5-Year Moratorium passed). No forged invoice anomalies detected. Approved ₹1,38,400 cashless (₹4,400 non-medical consumables itemized clearly in plain Hindi/English for the family).',
            genui: [
              ['Total Hospital Bill', '₹1,42,800'],
              ['Policy-Covered Cashless Approved', '₹1,38,400 (96.9%)'],
              ['Non-Medical Consumables (Clause 4.2)', '₹4,400 (Itemized to Family)'],
              ['NHCX Approval Token & TAT', 'NHCX-APV-7741 · 4 min 12 sec']
            ]
          }
        ],
        traces: [
          { step: '1. Multimodal Perception', ms: '620ms', detail: 'Gemini Vision extracted 118 line items + handwritten surgeon notes (ICD-10 K35.80).' },
          { step: '2. Policy Knowledge Graph', ms: '210ms', detail: 'Verified Room-Rent cap, No Waiting Period, IRDAI 5-yr Moratorium satisfied.' },
          { step: '3. Fraud & Tariff Forensics', ms: '340ms', detail: 'Pixel/font authenticity PASS · Bill matches Bengaluru network package benchmark (±3%).' },
          { step: '4. NHCX Write Execution', ms: '630ms', detail: 'Issued signed cashless clearance + sent plain-language WhatsApp breakdown to family.' }
        ]
      },
      {
        id: 'forged_bill',
        label: 'Scenario B: Altered Pharmacy Bill (Smart Hold)',
        confidence: 62,
        branch: 'Branch C · Silent SIU + UM Nurse Escalation',
        branchTone: 'branch-c',
        latency: '2.1s end-to-end',
        compliance: 'Zero Customer Accusation · Audit Trail Logged · Human Adjudicator Required',
        messages: [
          {
            role: 'user',
            sender: 'TPA Portal Upload (Non-Network Reimbursement)',
            text: 'Submitted scanned hospital bill & 3 pharmacy receipts totaling ₹2,85,000 for 2-day viral fever admission.'
          },
          {
            role: 'agent',
            sender: 'Clinical Adjudication + Fraud Guard (#12 + #04)',
            text: 'Hold triggered for human UM Nurse & SIU review. Patient informed politely: “Your claim is under priority clinical verification; a dedicated specialist will call you within 20 minutes.” Internal dossier highlights 3 forensic anomalies below.',
            genui: [
              ['Anomaly 1 · Pixel Forensics', 'Font/compression mismatch on Pharmacy Bill #3 (₹68,000)'],
              ['Anomaly 2 · Clinical Coherence', 'High-cost oncology drug billed under routine viral fever ICD code'],
              ['Anomaly 3 · Network Graph', 'Same unverified GSTIN linked to 4 prior flagged submissions'],
              ['Routing Action', 'Warm Dossier → Senior UM Nurse & SIU Queue (Zero Auto-Denial)']
            ]
          }
        ],
        traces: [
          { step: '1. Multimodal Forensics', ms: '780ms', detail: 'Detected synthetic PDF layer edit on total amount & mismatched thermal-printer kerning.' },
          { step: '2. Clinical Grounding Check', ms: '420ms', detail: 'Medication regimen contradicts discharge vitals and diagnosis code.' },
          { step: '3. HITL Guardrail Gate', ms: '190ms', detail: 'Confidence 62% (<80% threshold) → blocked auto-payout & blocked automated accusation.' },
          { step: '4. Warm Dossier Handoff', ms: '710ms', detail: 'Compiled page-cited evidence brief for SIU specialist in BigQuery Case Hub.' }
        ]
      }
    ]
  },
  {
    id: 'motor_fnol',
    tabLabel: 'Auto: Gemini Live Video FNOL (#01 + #04)',
    icon: 'directions_car',
    agentIds: '#01 + #04 + #02',
    subtitle: 'Vernacular Hinglish Voice + Live Camera Walkaround · OEM Parts Estimate + Instant Cashless Garage',
    scenarios: [
      {
        id: 'bumper_video',
        label: 'Scenario A: Hinglish Live Video Walkaround',
        confidence: 96,
        branch: 'Branch A · L4 Instant Cashless Approval',
        branchTone: 'branch-a',
        latency: '1.4s voice / 2.2s vision',
        compliance: 'Zero-Dep Rider Grounded · Deepfake Photo Check PASS · UPI Reserve Pay Ready',
        messages: [
          {
            role: 'user',
            sender: 'Policyholder (Rohan Verma · Live Voice + Camera)',
            text: '“Arre yaar, traffic mein rear bumper aur left tail-lamp crack ho gaya hai. Kya mujhe 2 din surveyor ka wait karna padega?” [Streams 12-second smartphone video around Hyundai Creta EV]'
          },
          {
            role: 'agent',
            sender: 'Gemini Live Motor Concierge (#01)',
            text: '“Bilkul tension mat lijiye Rohan—sabse pehle, aap safe hain na? Maine aapke live video se rear bumper cover aur left LED tail-lamp assembly verify kar liya hai. Aapke Zero-Dep policy ke under ₹18,400 cashless estimate instant approve ho gaya hai. 2.1 km door Hyundai Authorized Garage mein kal 10 AM ka slot lock kar doon aur doorstep pickup bhej doon?”',
            genui: [
              ['Detected Damage (Vision)', 'Rear Bumper Cover (Replace) + Left LED Tail-Lamp (Replace)'],
              ['OEM Parts + Paint Estimate', '₹18,400 (Policy Deductible: ₹1,000)'],
              ['Authenticity & Metadata', 'Live WebRTC Stream Verified · GPS/VIN Match · 0% Tampering'],
              ['Next Action (1-Click)', 'Book 10 AM Pickup · Cashless Token #MOT-4419 Ready']
            ]
          }
        ],
        traces: [
          { step: '1. Gemini Live Multilingual', ms: '310ms', detail: 'Detected stress in Hinglish audio; responded empathetically in matching Hinglish tone.' },
          { step: '2. Live Video Appraisal', ms: '890ms', detail: 'Identified 2 damaged panels + matched Hyundai Creta EV OEM part catalog prices.' },
          { step: '3. Deepfake & VIN Check', ms: '240ms', detail: 'Confirmed live camera liveness, shadow physics, and plate/VIN match to policy.' },
          { step: '4. Garage MCP Tool Call', ms: '480ms', detail: 'Queried 3 nearest cashless garages; held 10 AM pickup slot + pre-authorized work order.' }
        ]
      },
      {
        id: 'crash_telematics',
        label: 'Scenario B: High-G Crash (Human Controller Handoff)',
        confidence: 74,
        branch: 'Branch C · High Distress → Immediate Human Controller',
        branchTone: 'branch-c',
        latency: '0.9s triage',
        compliance: 'Vulnerability Boundary Enforced · Ambulance + Tow Auto-Dispatched',
        messages: [
          {
            role: 'user',
            sender: 'Connected EV Telematics Webhook + Cabin Voice',
            text: '[Airbag Deployment Signal · NH-48 Gurugram · Impact 14G] Driver voice trembling: “Car skid ho gayi, airbags open ho gaye hain…”'
          },
          {
            role: 'agent',
            sender: 'Gemini Live → Instant Human Controller Bridge (#02 + E3)',
            text: '“Rohan, hum aapke saath hain. Maine aapki exact NH-48 GPS location par nearest ambulance aur flatbed tow dispatch kar diya hai. Main aapko abhi senior emergency care specialist Priya se connect kar rahi hoon—unke screen par aapki location, policy, aur family emergency contact already open hain.”',
            genui: [
              ['Autonomy Boundary Triggered', 'High-Distress Vulnerability Event → Immediate Human Takeover'],
              ['Autonomous Emergency Tools', 'Ambulance Dispatched (ETA 7m) · Flatbed Tow Dispatched'],
              ['Warm Handoff Dossier', 'Policy #MOT-8821 · Exact GPS · Emergency Contact Alerted'],
              ['Zero Repetition', 'Controller Priya greets by name with full context on screen']
            ]
          }
        ],
        traces: [
          { step: '1. Telematics Event Trigger', ms: '120ms', detail: 'Pub/Sub ingested OEM airbag webhook; auto-initiated outbound cabin voice call.' },
          { step: '2. Distress Detection', ms: '290ms', detail: 'Acoustic tremor + airbag event triggered Branch C Vulnerability Policy immediately.' },
          { step: '3. Parallel Safety Tools', ms: '310ms', detail: 'Called Emergency Ambulance API + Roadside Flatbed API + SMS to nominee.' },
          { step: '4. Warm Agent Assist Handoff', ms: '180ms', detail: 'Transferred live audio + full incident card to senior human Controller in <1 sec.' }
        ]
      }
    ]
  },
  {
    id: 'banca_qa',
    tabLabel: 'Life & Banca: 100% Mis-Selling QA (#22 + #16)',
    icon: 'verified_user',
    agentIds: '#22 + #16 + C15',
    subtitle: '100% Vernacular Call Intelligence + Live RM Advisor Copilot · Curing 13th-Month Persistency',
    scenarios: [
      {
        id: 'missell_catch',
        label: 'Scenario A: Catching Mis-Selling Pre-Issuance',
        confidence: 94,
        branch: 'Branch C · Compliance Hold + Independent Verification',
        branchTone: 'branch-c',
        latency: '1.6s post-call audit',
        compliance: 'IRDAI Suitability & Commission Disclosure Enforced · DPDP Consent Checked',
        messages: [
          {
            role: 'user',
            sender: 'Recorded Bancassurance Call Audio (Branch RM → Senior Citizen, Hindi/English)',
            text: 'RM Audio (04:18): “Uncle ji, yeh FD jaisa hi hai—sirf 1 baar ₹5 lakh daal dijiye, 3 saal mein guaranteed double ho jayega, koi lock-in tension nahi hai.”'
          },
          {
            role: 'agent',
            sender: 'AI Bancassurance Control Tower (#22)',
            text: 'CRITICAL MIS-SELLING ALERT: Policy issuance #LIF-55301 automatically paused before debit. Detected 3 severe IRDAI suitability violations (10-year ULIP misrepresented as 1-time FD, false “guaranteed double” claim, missing 5-year lock-in & commission disclosure). Triggered independent vernacular verification callback + RM coaching module.',
            genui: [
              ['Violation 1 (04:18)', 'Misrepresented 10-Yr Annual Premium ULIP as “One-Time FD”'],
              ['Violation 2 (04:24)', 'Unauthorized “Guaranteed Double in 3 Years” Return Promise'],
              ['Violation 3 (Age 68)', 'Product Suitability Mismatch (10-Yr PPT for Retired Senior)'],
              ['Automated Remediation', 'Issuance Paused · Compliance Audit Logged · Independent Verification Scheduled']
            ]
          }
        ],
        traces: [
          { step: '1. 100% Audio Ingestion', ms: '540ms', detail: 'Gemini Audio processed native Hindi/English code-mixed branch call without STT loss.' },
          { step: '2. Policy & IRDAI Rule Check', ms: '380ms', detail: 'Cross-checked spoken promises against actual ULIP prospectus & IRDAI surrender rules.' },
          { step: '3. Suitability Risk Score', ms: '290ms', detail: 'Flagged Severe Mis-Selling Risk (94% confidence); prevented future 13th-month lapse & penalty.' },
          { step: '4. Action & Coaching Loop', ms: '390ms', detail: 'Held PAS issuance API + assigned targeted Gemini Live roleplay refresher to RM.' }
        ]
      },
      {
        id: 'zero_nigo',
        label: 'Scenario B: Live Advisor Zero-NIGO Copilot',
        confidence: 96,
        branch: 'Branch B · Smart Friction (1-Click Customer Consent)',
        branchTone: 'branch-b',
        latency: '1.1s live assist',
        compliance: 'Plain-Language Disclosure Sent · Exam-Free UW Eligible · Zero NIGO',
        messages: [
          {
            role: 'user',
            sender: 'Agency Advisor Mobile App (Live at Client’s Home)',
            text: 'Client: 34-yr-old salaried software engineer, 1 child, ₹24L income, wants ₹2 Cr Term Protection + Critical Illness rider. Uploaded PAN + Aadhaar e-KYC.'
          },
          {
            role: 'agent',
            sender: 'Zero-NIGO Advisor Copilot (#16 + #15)',
            text: 'Suitability verified (Hick’s Law top 2 curated options shown). Pre-filled 92% of application via e-KYC & Account Aggregator income check. Client qualifies for Exam-Free Instant Underwriting. Plain-language 3-bullet Key Fact Statement (KFS) pushed to client’s WhatsApp for explicit DPDP & illustration consent.',
            genui: [
              ['Recommended Cover', '₹2 Cr Pure Term + ₹25L Critical Illness (To Age 65)'],
              ['NIGO Pre-Check', '0 Missing Fields · Nominee Verified · Income Proof Validated'],
              ['Underwriting Path', 'Exam-Free STP Eligible (Issuance in <10 Minutes)'],
              ['Smart Friction Consent', '1-Click WhatsApp Key Fact Statement (KFS) Sent to Customer']
            ]
          }
        ],
        traces: [
          { step: '1. e-KYC & AA Pre-Fill', ms: '280ms', detail: 'Populated verified identity & income via consent-based DPI rails.' },
          { step: '2. Suitability & NIGO Gate', ms: '260ms', detail: 'Validated rider limits, sum-assured multiple, and zero missing disclosures.' },
          { step: '3. Exam-Free Risk Check', ms: '320ms', detail: 'Underwriting engine confirmed clean risk profile for STP issuance.' },
          { step: '4. Transparent KFS Push', ms: '240ms', detail: 'Generated 3-bullet plain-English/Hindi Key Fact Statement for explicit DPDP consent.' }
        ]
      }
    ]
  }
];

export const WHY_GOOGLE_DATA = {
  pillars: [
    {
      icon: 'layers',
      title: 'Only True Full-Stack Agentic Platform',
      body: 'Not a point-solution chatbot wrapper. Google Cloud unifies Turnkey CX (GECX), Custom Multi-Agent Engineering (Gemini Enterprise Agent Platform + ADK), Workforce Apps (Gemini Enterprise App), GenMedia (Imagen/Veo), and the Agentic Data Cloud (BigQuery/Spanner) in one governed fabric.'
    },
    {
      icon: 'spatial_audio_off',
      title: 'Native Multimodal & Indian Vernacular Mastery',
      body: 'Gemini Live processes native audio, live video, handwritten doctor notes, and code-mixed Hinglish / 10+ Indian languages natively in a single model—eliminating brittle STT→LLM→TTS latency pipelines.'
    },
    {
      icon: 'hub',
      title: 'Open Protocol Leadership (MCP · A2A · UCP)',
      body: 'No walled-garden vendor lock-in. Build once with ADK, connect to Guidewire/Duck Creek/SAP/NHCX/Bima Sugam via MCP & A2A, and make your policies machine-legible for Search AI Mode and UCP commerce.'
    },
    {
      icon: 'verified_user',
      title: 'Enterprise Trust, India Residency & Governance',
      body: 'Built-in Model Armor prompt-injection defense, Agent Registry & Identity, Customer-Managed Encryption Keys (CMEK), VPC Service Controls, and local India GCP regions (Mumbai & Delhi) for IRDAI & DPDP Act compliance.'
    }
  ],
  proofPoints: [
    {
      brand: 'ICICI Lombard (India · Google Cloud Gemini)',
      metric: 'Hours/Days → Minutes',
      detail: 'Deployed Gemini models on Google Cloud to parse millions of unstructured medical records and handwritten physician notes, slashing health claim adjudication TAT to minutes with integrated fraud screening.'
    },
    {
      brand: 'Equifax & Humana (Global Regulated FSI/Health)',
      metric: '78% Containment · 97% QA · 80M Calls/Yr',
      detail: 'Equifax achieved 78% containment (+13 pp over legacy IVR) & 97% QA score with GECX; Humana empowered 20,000 advocates handling 80M annual calls with real-time Agent Assist.'
    },
    {
      brand: 'The Home Depot & Macy’s (Omnichannel CX Scale)',
      metric: '4× Faster Resolution · 400% Spend Lift',
      detail: 'Home Depot achieved 4× faster path to resolution (<10s intent understanding) and +10% sales lift; Macy’s deployed an omnichannel multimodal agent to 100% traffic in 4 weeks.'
    }
  ]
};

export const L300_STACK_LAYERS = [
  {
    code: 'L5',
    title: 'Omnichannel, Frontline & M2M Delivery',
    subtitle: 'WhatsApp, App, Gemini Live Voice/Video, Advisor Copilots, MCP/UCP & Bima Sugam',
    gcpServices: ['GECX Agent Studio', 'Gemini Live API (WebRTC/SIP)', 'Gemini Enterprise App', 'Custom ADK Mobile/Web UIs', 'Apigee MCP/UCP Gateways'],
    insuranceRole: 'Meets policyholders on WhatsApp/Voice/App, arms advisors/underwriters/nurses on tablet/web, and exposes machine-readable APIs to Bima Sugam, NHCX, and consumer AI agents.',
    indiaRails: 'WhatsApp Business · Bima Sugam · NHCX / ABDM · NPCI UPI Reserve Pay'
  },
  {
    code: 'L4',
    title: 'Journey Orchestration & HITL Control Plane',
    subtitle: 'ADK Multi-Agent Swarms, Deterministic Rules, Stateful Handoffs & Agent Gateway',
    gcpServices: ['Agent Development Kit (ADK)', 'Gemini Enterprise Agent Runtime', 'Agent Registry & Agent Gateway', 'Application Integration', 'Eventarc + Cloud Workflows'],
    insuranceRole: 'Enforces the 4-step Cognitive Action Loop and 3-branch HITL Smart Friction Engine—guaranteeing deterministic policy rules and zero-repetition warm handoffs to human Controllers.',
    indiaRails: 'IRDAI 1-hr/3-hr SLA timers · Mandatory Suitability & Pre-Issuance Hold Gates'
  },
  {
    code: 'L3',
    title: 'Multimodal Intelligence, Models & Guardrails',
    subtitle: 'Gemini 2.5/3 Pro & Flash, Vision Forensics, GenMedia, Model Armor & Continuous Eval',
    gcpServices: ['Gemini Multimodal & Audio', 'Vertex AI Model Garden (1P/3P/Open)', 'Document AI / Healthcare API', 'Model Armor', 'Agent Observability & LLM-as-Judge Eval'],
    insuranceRole: 'Reads handwritten clinical notes, detects deepfake accident photos/bills, audits 100% of Hinglish sales calls, and blocks Air Canada–style hallucinations before output.',
    indiaRails: 'Native Hinglish & 10+ Indian Languages · Explainable Policy Clause Citations'
  },
  {
    code: 'L2',
    title: 'Unified Context, Brand Memory & Policy Knowledge Graph',
    subtitle: 'Persistent Cross-Channel Memory, Exact Contract Wordings & Vector RAG',
    gcpServices: ['Vertex AI Vector Search', 'Cloud Spanner / Firestore Session Memory', 'Policy Knowledge Graph', 'BigQuery Feature Store'],
    insuranceRole: 'Eliminates corporate amnesia across multi-year policy lifecycles and anchors every quote, exclusion answer, and claim adjudication to the exact signed contract version.',
    indiaRails: 'Bima Pehchaan Unified Wallet · Longitudinal Household & Cohort CLV Memory'
  },
  {
    code: 'L1',
    title: 'Core-Safe Data Integration & Legacy PAS Wrappers',
    subtitle: 'Zero Rip-and-Replace Integration with Guidewire, Duck Creek, TCS BaNCS & Mainframes',
    gcpServices: ['BigQuery Agentic Data Cloud', 'Pub/Sub & Dataflow (CDC/Telematics)', 'Apigee Secure Write APIs', 'Dataplex Governance', 'VPC-SC & CMEK (Mumbai / Delhi)'],
    insuranceRole: 'Wraps decades-old Policy Administration Systems (PAS), Claims cores, and ERP ledgers with clean, RBAC-governed read/write APIs and real-time event streaming.',
    indiaRails: 'India Data Residency (asia-south1 / asia-south2) · DPDP Act Consent Vault'
  }
];

export const COMPLIANCE_ITEMS = [
  {
    law: 'India DPDP Act (May 2027 Deadline)',
    penalty: 'Up to ₹250 Cr fine',
    control: 'Explicit, granular consent logging, data minimization, purpose binding, and local Mumbai/Delhi GCP residency with CMEK.'
  },
  {
    law: 'IRDAI Master Circular & Anti-Mis-Selling',
    penalty: 'Strict SLA & Conduct Audits',
    control: '1-hr pre-auth / 3-hr discharge automation via NHCX, 100% sales call QA, commission & Key Fact Statement transparency.'
  },
  {
    law: 'India CCPA Dark Pattern Ban (13 Tricks)',
    penalty: 'Enforcement & Mandatory Self-Audits',
    control: 'Prohibits drip pricing, basket sneaking, and false urgency—enforced via ethical Choice Architecture & Model Armor checks.'
  },
  {
    law: 'Moffatt v. Air Canada & EU AI Act Art. 50',
    penalty: 'Strict Liability · Up to €15M / 3%',
    control: 'Mandatory AI disclosure (no impersonating humans), deterministic RAG grounding, and human approval for adverse decisions.'
  }
];
