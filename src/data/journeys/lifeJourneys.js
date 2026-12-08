export const LIFE_JOURNEYS = {
  'life-cxo-1': [
    {
      step: 1,
      stage: 'Zero-NIGO',
      shortLabel: 'High Agency & Banca NIGO Bounce-Backs',
      friction: 'Field agents submit incomplete proposals with mismatched riders, missing income docs, and wrong benefit illustrations—wasting weeks of issuance ops and killing buyer momentum.',
      howSolved: 'The Zero-NIGO Advisor Copilot validates eligibility, rider rules, e-KYC, and suitability live on the advisor’s tablet during the customer meeting, cutting NIGO rejections by 70%.',
      agentId: '#16',
      agentLabel: 'Zero-NIGO Advisor Copilot',
      valueHighlight: '−70% NIGO rejections',
      autonomy: 'L3'
    },
    {
      step: 2,
      stage: 'Zero Mis-Sell',
      shortLabel: 'IRDAI Mis-Selling Fines & Free-Look Cancellations',
      friction: 'High-pressure ULIP/endowment sales calls promise misleading guaranteed returns, triggering regulatory penalties and free-look surrender spikes.',
      howSolved: 'The Banca & Suitability Control Tower uses Gemini Audio to audit 100% of Hinglish and regional sales and PIVC calls automatically—holding non-compliant proposals before issuance.',
      agentId: '#22',
      agentLabel: 'Banca Control Tower',
      valueHighlight: '100% Hinglish call audit',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Producer OS',
      shortLabel: 'Top-Decile Habits Stuck in 10% of Agents',
      friction: 'Rookie agents and bank RMs take 9 months to become productive and churn rapidly because coaching is sporadic and product rules are overwhelming.',
      howSolved: 'The AI Broker & Agency OS gives every advisor live Gemini roleplay coaching, instant renewal-opportunity alerts, and 1-click meeting prep—lifting novice productivity by 2–3×.',
      agentId: 'E4',
      agentLabel: 'AI Broker & Agency OS',
      valueHighlight: '2–3× advisor productivity',
      autonomy: 'L3'
    },
    {
      step: 4,
      stage: '13th Month',
      shortLabel: '13th-Month Persistency Collapse',
      friction: 'Buyers who forgot why they bought a policy lapse silently at Year 2 when the first renewal reminder arrives as a cold collection SMS.',
      howSolved: 'Financial Life OS delivers quarterly plain-language goal-progress summaries and proactive advisor check-ins 45 days before renewal, lifting 13th- and 61st-month persistency by +12 points.',
      agentId: '#14',
      agentLabel: 'Financial Life OS',
      valueHighlight: '+12 pts 13th/61st persistency',
      autonomy: 'L2–L3'
    },
    {
      step: 5,
      stage: 'Human Grief',
      shortLabel: 'Reputational Harm From Cold Death Claims',
      friction: 'Nothing destroys a life insurer’s brand faster than forcing a grieving family through cold, bureaucratic document rejection loops.',
      howSolved: 'The Omnichannel Fabric lets AI silently verify death certificates and nominee KYC in the background so a dedicated human bereavement concierge delivers warm, respectful settlement care.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: 'Human-first bereavement',
      autonomy: 'L3–L4'
    }
  ],

  'life-cxo-2': [
    {
      step: 1,
      stage: 'Placement',
      shortLabel: '30% Drop-Off During 4-Week Medical UW',
      friction: 'Heavy acquisition cost is wasted when healthy applicants abandon policies during sluggish 3–6 week physical exams and manual APS reviews.',
      howSolved: 'Accelerated Exam-Free Underwriting scores clean applicants instantly via digital medical/ABHA signals and summarizes 150-page APS files in 60 seconds—boosting placement velocity by +25%.',
      agentId: '#15',
      agentLabel: 'Exam-Free UW & APS AI',
      valueHighlight: '+25% placement velocity',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Suitability',
      shortLabel: 'Low-Persistency Cohort Acquisition Burn',
      friction: 'Acquiring mis-sold cohorts destroys embedded value (VNB) because policies lapse before acquisition commissions are recovered.',
      howSolved: 'Hick’s Law transparent product comparison paired with 100% audio suitability QA ensures only high-fit, high-persistency cohorts enter the book.',
      agentId: 'E5',
      agentLabel: 'AI Decision & Compare',
      valueHighlight: 'Protects VNB & EGR',
      autonomy: 'L2–L3'
    },
    {
      step: 3,
      stage: 'Mortality QA',
      shortLabel: 'Missed Comorbidity Clues in Dense APS PDFs',
      friction: 'Overworked medical underwriters risk overlooking subtle diagnostic red flags buried on page 118 of scanned hospital records, leaking mortality margin.',
      howSolved: 'Gemini Long-Context extracts every chronic diagnosis, prescription, and lab outlier with clickable page citations so actuarial mortality pricing stays razor-sharp.',
      agentId: '#15',
      agentLabel: 'Exam-Free UW & APS AI',
      valueHighlight: 'Zero missed APS clues',
      autonomy: 'L3–L4'
    },
    {
      step: 4,
      stage: 'CLV Ladder',
      shortLabel: 'Static One-Time Sum-Assured Contracts',
      friction: 'Policyholders who buy a ₹50L term plan at age 27 never upgrade cover after marriage, home loans, or children—leaving huge earned-growth CLV untapped.',
      howSolved: 'Financial Life OS identifies consented life-stage triggers and offers frictionless, pre-underwritten cover laddering with existing customers at near-zero acquisition cost.',
      agentId: '#14',
      agentLabel: 'Financial Life OS',
      valueHighlight: 'Zero-CAC cover laddering',
      autonomy: 'L2–L3'
    },
    {
      step: 5,
      stage: 'Data Truth',
      shortLabel: 'Actuarial Lag From Dirty Policy Data',
      friction: 'Fragmented policy admin, agency, and persistency tables delay actuarial experience studies and reserve optimization by months.',
      howSolved: 'The Policy Intelligence Layer maintains continuous, clean cohort lineage in BigQuery so CFOs and Chief Actuaries monitor real-time VNB, persistency, and mortality variance.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: 'Live actuarial cohort view',
      autonomy: 'L2–L3'
    }
  ],

  'life-cx-1': [
    {
      step: 1,
      stage: 'Goal Match',
      shortLabel: 'Confusing Term vs. ULIP vs. Annuity Jargon',
      friction: 'A 32-year-old parent trying to protect their family and plan retirement gets overwhelmed by conflicting agent pitches and 30-page illustration spreadsheets.',
      howSolved: 'The Financial Life OS asks 4 plain-language questions about family income, home loans, and children’s goals, then renders an interactive GenUI protection & retirement slider showing clear options.',
      agentId: '#14',
      agentLabel: 'Financial Life OS',
      valueHighlight: 'Plain-English life planner',
      autonomy: 'L2–L3'
    },
    {
      step: 2,
      stage: 'Compare',
      shortLabel: 'Hidden Surrender Charges & Rider Traps',
      friction: 'Buyers worry they are missing lock-in penalties, critical-illness exclusions, or better rider choices buried in small print.',
      howSolved: 'The Decision & Compare Engine places 3 tailored plans side-by-side with explicit pros, cons, lock-in rules, and claim-settlement track records so the buyer decides without pressure.',
      agentId: 'E5',
      agentLabel: 'AI Decision & Compare',
      valueHighlight: '100% transparent trade-offs',
      autonomy: 'L2–L3'
    },
    {
      step: 3,
      stage: 'Fast Issue',
      shortLabel: '4-Week Physical Medical Exam Delays',
      friction: 'Scheduling weekend fasting blood tests and waiting a month for underwriting approval kills enthusiasm and leaves the family unprotected during the gap.',
      howSolved: 'Accelerated Exam-Free Underwriting verifies consented ABHA/digital health records and a 5-minute vernacular tele-medical chat, issuing a clean term policy digitally the same day.',
      agentId: '#15',
      agentLabel: 'Exam-Free UW & APS AI',
      valueHighlight: 'Same-day digital issuance',
      autonomy: 'L3–L4'
    },
    {
      step: 4,
      stage: 'Life Events',
      shortLabel: 'Outdated Cover After Home Loan or Baby',
      friction: 'Three years later, after buying a home and welcoming a second child, the original sum assured is silently inadequate and nominee details are outdated.',
      howSolved: 'Financial Life OS nudges the buyer gently on key life milestones, enabling 1-click nominee updates and pre-approved top-up cover laddering with zero new paperwork.',
      agentId: '#14',
      agentLabel: 'Financial Life OS',
      valueHighlight: '1-click milestone laddering',
      autonomy: 'L2–L3'
    },
    {
      step: 5,
      stage: 'Flex Pay',
      shortLabel: 'Inflexible Premium Timing During Cash Crunches',
      friction: 'A temporary job switch or medical expense causes a missed annual renewal date, risking policy lapse and lost accumulated benefits.',
      howSolved: 'The Omnichannel Fabric proactively offers flexible monthly UPI AutoPay switching or grace-period guidance before the policy ever lapses.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: 'Flexible lapse prevention',
      autonomy: 'L3–L4'
    }
  ],

  'life-cx-2': [
    {
      step: 1,
      stage: 'First Call',
      shortLabel: 'Impersonal IVR Menus During Bereavement',
      friction: 'A grieving spouse calling to notify a death claim is trapped in automated keypad menus and asked to upload 9 notarized forms on a clunky web portal.',
      howSolved: 'The moment bereavement intent is detected, the Omnichannel Fabric bypasses every automated menu and connects the nominee directly to a compassionate, dedicated human bereavement concierge.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: 'Immediate human concierge',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Quiet Docs',
      shortLabel: 'Forcing Families to Chase Physical Certificates',
      friction: 'Nominees are forced to visit municipal offices, banks, and branches repeatedly to submit physical attested copies across multiple policy numbers.',
      howSolved: 'Behind the scenes, Document AI verifies a simple WhatsApp photo of the digital death certificate, pulls linked policies from Customer 360 automatically, and confirms bank KYC via penny-drop API.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: 'AI handles 100% paperwork',
      autonomy: 'L2–L3'
    },
    {
      step: 3,
      stage: 'Silent Check',
      shortLabel: 'Painful Early-Claim Interrogation',
      friction: 'Routine verification checks often feel accusatory to honest bereaved families who already face immense emotional and financial stress.',
      howSolved: 'The Trust & Verification Engine validates clean long-standing policies silently via digital registries, clearing 95%+ of genuine bereavement claims rapidly without intrusive visits.',
      agentId: '#04',
      agentLabel: 'Voice Trust & SIU Guard',
      valueHighlight: 'Dignified silent verification',
      autonomy: 'L3'
    },
    {
      step: 4,
      stage: 'Fast Payout',
      shortLabel: 'Weeks-Long Settlement Anxiety',
      friction: 'Families facing urgent household expenses and EMIs wait 30+ days wondering when funds will arrive with zero status clarity.',
      howSolved: 'Once the human concierge signs off, the Action-Ready Product Core executes immediate NEFT/RTGS settlement and sends a calm confirmation message with complete transparency.',
      agentId: 'E1',
      agentLabel: 'Action-Ready Product Core',
      valueHighlight: '48-hr dignified settlement',
      autonomy: 'L4'
    },
    {
      step: 5,
      stage: 'Steady Future',
      shortLabel: 'Sudden Lump-Sum Financial Overwhelm',
      friction: 'Receiving a large death-claim lump sum leaves many nominees vulnerable to predatory advice or unsure how to convert it into steady monthly household income.',
      howSolved: 'When the family is ready, a licensed human advisor supported by Financial Life OS offers zero-pressure, plain-language monthly annuity and safety-net planning.',
      agentId: '#14',
      agentLabel: 'Financial Life OS',
      valueHighlight: 'Caring post-claim guidance',
      autonomy: 'L2–L3'
    }
  ],

  'life-ex-1': [
    {
      step: 1,
      stage: 'APS Digest',
      shortLabel: 'Reading 150-Page Handwritten Medical Records',
      friction: 'Life medical underwriters spend up to 90 minutes per complex case hunting through scanned clinic notes, ECG tracings, and multi-year lab sheets for material disclosures.',
      howSolved: 'Exam-Free UW & APS AI digests the entire 150-page packet in 60 seconds, producing a structured chronological summary of diagnoses, surgeries, HbA1c/BP trends, and medications with page links.',
      agentId: '#15',
      agentLabel: 'Exam-Free UW & APS AI',
      valueHighlight: '90 min → 5 min APS review',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Auto-Clean',
      shortLabel: 'Standard Healthy Files Clogging UW Queue',
      friction: 'Senior medical underwriters waste hours manually signing off routine healthy young applicants instead of concentrating on high-value HNI or complex comorbid risks.',
      howSolved: 'Clean mortality profiles inside actuarial guardrails clear automatically via Exam-Free STP, freeing medical underwriters to focus 100% on nuanced sub-standard evaluations.',
      agentId: '#15',
      agentLabel: 'Exam-Free UW & APS AI',
      valueHighlight: '65% instant STP offload',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Reinsurer Rule',
      shortLabel: 'Manual Lookup Across Swiss Re / Munich Re Manuals',
      friction: 'Cross-checking multi-impairment debit tables (e.g., controlled diabetes plus mild hypertension) across dense PDF underwriting manuals is slow and error-prone.',
      howSolved: 'The Policy Intelligence Layer grounds Gemini directly in the carrier’s approved underwriting manual, recommending exact mortality debit/loading calculations with rule citations.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: 'Cited debit/loading calc',
      autonomy: 'L2–L3'
    },
    {
      step: 4,
      stage: 'Counter-Offer',
      shortLabel: 'Confusing Counter-Offer Letters Cause Drop-Off',
      friction: 'When a medical loading is required, cold technical counter-offer emails scare applicants into walking away.',
      howSolved: 'Gemini drafts a clear, respectful explanation of the adjusted rate or rider option and pushes it straight to the advisor’s Zero-NIGO Copilot for 1-click customer acceptance.',
      agentId: '#16',
      agentLabel: 'Zero-NIGO Advisor Copilot',
      valueHighlight: '+19% counter-offer accept',
      autonomy: 'L3'
    },
    {
      step: 5,
      stage: 'Non-Disclosure',
      shortLabel: 'Hidden Prior Hospitalizations Missed Pre-Bind',
      friction: 'Applicants occasionally omit prior hospitalizations or tobacco history, creating painful contestable death-claim disputes later.',
      howSolved: 'Cross-checking consented ABHA health records and tele-medical voice cues flags inconsistencies gently pre-bind so policies are underwritten honestly from Day 1.',
      agentId: '#04',
      agentLabel: 'Voice Trust & SIU Guard',
      valueHighlight: 'Clean Day-1 risk truth',
      autonomy: 'L3'
    }
  ],

  'life-ex-2': [
    {
      step: 1,
      stage: 'Churn Radar',
      shortLabel: 'Discovering Lapses Only After Grace Expires',
      friction: 'Conservation teams usually receive lapse lists after policies have already terminated—when winning the customer back is 5× harder.',
      howSolved: 'BigQuery predictive models inside the Policy Intelligence Layer flag high lapse-risk cohorts 60 days ahead based on failed auto-debits, unanswered calls, or prior mis-selling signals.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: '60-day early lapse radar',
      autonomy: 'L2–L3'
    },
    {
      step: 2,
      stage: 'Mis-Sell Rescue',
      shortLabel: 'Buyers Lapsing Because Product Was Mis-Explained',
      friction: 'Policyholders often stop paying in Year 2 because they mistakenly thought a 10-year endowment plan was a 1-time fixed deposit.',
      howSolved: 'The Banca Control Tower correlates original Hinglish sales-call transcripts with early distress tickets so conservation leads spot mis-sold accounts immediately and offer fair remediation.',
      agentId: '#22',
      agentLabel: 'Banca Control Tower',
      valueHighlight: 'Root-cause mis-sell fix',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Value Recall',
      shortLabel: 'Generic Collection Texts Ignored by Customers',
      friction: 'Cold automated payment reminders ("Pay ₹50,000 by Friday") get ignored or blocked by customers who feel zero emotional connection to their policy.',
      howSolved: 'Financial Life OS sends a personalized visual WhatsApp video/card reminding the family of the exact child-education or retirement milestone their policy protects, lifting voluntary renewal.',
      agentId: '#14',
      agentLabel: 'Financial Life OS',
      valueHighlight: '+14% voluntary renewal',
      autonomy: 'L2–L3'
    },
    {
      step: 4,
      stage: 'Flex Save',
      shortLabel: 'Rigid Annual Payment Forcing Surrenders',
      friction: 'Customers facing temporary liquidity dips surrender long-term policies because switching to monthly installments or partial loan options requires branch visits.',
      howSolved: 'The Omnichannel Fabric offers instant self-serve frequency switches (annual → monthly UPI AutoPay) or policy-loan options inside chat, saving policies before surrender.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: '1-tap monthly UPI save',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Reinstatement',
      shortLabel: 'Cumbersome Lapsed Policy Revival Paperwork',
      friction: 'Customers willing to revive a lapsed policy abandon the process when asked for fresh physical health declarations and branch visits.',
      howSolved: 'Exam-Free UW runs a quick 3-minute digital health check and revives eligible lapsed policies instantaneously via UPI.',
      agentId: '#15',
      agentLabel: 'Exam-Free UW & APS AI',
      valueHighlight: '3-min digital revival',
      autonomy: 'L3–L4'
    }
  ],

  'life-px-1': [
    {
      step: 1,
      stage: 'Prep Brief',
      shortLabel: 'Walking Into Client Meetings Unprepared',
      friction: 'Agency advisors and bank RMs juggle 15+ term, ULIP, and annuity products and waste hours preparing custom client comparisons before meetings.',
      howSolved: 'The AI Broker & Agency OS generates a 1-page client talking-points brief and interactive protection-gap visuals in 15 seconds before the RM enters the meeting.',
      agentId: 'E4',
      agentLabel: 'AI Broker & Agency OS',
      valueHighlight: '15-sec meeting prep',
      autonomy: 'L3'
    },
    {
      step: 2,
      stage: 'Live Roleplay',
      shortLabel: 'Struggling With Tough Product & Tax Objections',
      friction: 'New advisors freeze when prospects ask complex questions about Section 10(10D) tax rules, surrender values, or competitor term plans.',
      howSolved: 'Gemini Live Roleplay lets advisors practice tough Hindi/English client objections on their phone and provides instant grounded policy answers during live discussions.',
      agentId: '#16',
      agentLabel: 'Zero-NIGO Advisor Copilot',
      valueHighlight: '2× faster rookie ramp',
      autonomy: 'L3'
    },
    {
      step: 3,
      stage: 'Clean Submit',
      shortLabel: 'Applications Bouncing Back Over NIGO Errors',
      friction: 'Missing income proof, incompatible critical-illness riders, or mismatched nominee KYC cause 30% of submitted cases to bounce back and stall advisor commissions.',
      howSolved: 'Zero-NIGO Advisor Copilot checks every field, rider rule, and KYC document live before e-Sign so proposals pass underwriting cleanly on the first attempt.',
      agentId: '#16',
      agentLabel: 'Zero-NIGO Advisor Copilot',
      valueHighlight: '−70% NIGO bounce-backs',
      autonomy: 'L3'
    },
    {
      step: 4,
      stage: 'Safe Pitch',
      shortLabel: 'Fear of Accidental Compliance Violations',
      friction: 'Bank RMs worry about inadvertently missing mandatory IRDAI risk disclosures during fast-paced branch conversations.',
      howSolved: 'The Banca Control Tower provides gentle live prompts ensuring all lock-in, return-variability, and free-look disclosures are covered cleanly and recorded with DPDP consent.',
      agentId: '#22',
      agentLabel: 'Banca Control Tower',
      valueHighlight: '100% compliant sales flow',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Book Growth',
      shortLabel: 'Missing Renewal & Cross-Sell Moments',
      friction: 'Advisors forget maturing policies, upcoming birthdays, and clients whose incomes grew—losing easy repeat business and persistency bonuses.',
      howSolved: 'The Agency OS surfaces prioritized daily renewal and life-milestone nudges with pre-drafted vernacular WhatsApp check-ins, keeping the advisor’s persistency and commissions thriving.',
      agentId: 'E4',
      agentLabel: 'AI Broker & Agency OS',
      valueHighlight: '+28% advisor book NRR',
      autonomy: 'L3'
    }
  ]
};
