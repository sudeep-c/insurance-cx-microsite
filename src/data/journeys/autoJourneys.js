export const AUTO_JOURNEYS = {
  'auto-cxo-1': [
    {
      step: 1,
      stage: 'Cycle Time',
      shortLabel: 'Multi-Day Physical Surveyor Bottleneck',
      friction: 'Dispatching physical surveyors for routine bumper and panel dents burns ₹3,000+ per inspection in LAE and stretches simple own-damage claim approvals to 3–5 days.',
      howSolved: 'The AI Motor Claims Control Tower replaces physical visits on minor own-damage claims with 30-second customer video walkarounds analyzed by Gemini Vision—approving clean repairs in under 15 minutes and cutting LAE by 35%.',
      agentId: '#01',
      agentLabel: 'Motor Claims & Subro Tower',
      valueHighlight: '−35% LAE · <15m STP',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Garage Leakage',
      shortLabel: 'Inflated Parts & Supplement Creep',
      friction: 'Unchecked workshop estimates inflate labor hours and recommend full bumper replacements when repair suffices, quietly adding 8–12% to annual motor indemnity payouts.',
      howSolved: 'Vertex AI Vision cross-checks damaged panels against OEM repair-vs-replace standards and contracted labor rates automatically, flagging outlier supplements before authorization.',
      agentId: '#01',
      agentLabel: 'Motor Claims & Subro Tower',
      valueHighlight: '−9% repair severity',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Subrogation',
      shortLabel: 'Unrecovered Third-Party Losses',
      friction: 'Busy motor adjusters close files without pursuing third-party recovery because assembling police FIRs, dashcam frames, and liability narratives takes too long.',
      howSolved: 'Gemini automatically identifies subrogation-eligible accidents from FNOL voice/video evidence and compiles complete demand packages ready for recovery—reclaiming millions in lost loss ratio.',
      agentId: '#01',
      agentLabel: 'Motor Claims & Subro Tower',
      valueHighlight: '+24% subro recovery',
      autonomy: 'L3–L4'
    },
    {
      step: 4,
      stage: 'Direct Growth',
      shortLabel: 'High Dealer Commission Dependency',
      friction: 'Legacy motor carriers surrender huge commission margins to auto dealerships and lose customers at Year-2 renewal because buyers never experienced direct brand value.',
      howSolved: 'The Mobility Action System enables instant direct-to-consumer renewal, EV battery add-ons, and zero-OTP UPI Reserve Pay mandates that make staying direct effortless.',
      agentId: '#03',
      agentLabel: 'Mobility Action System',
      valueHighlight: '+18% direct renewal',
      autonomy: 'L4'
    },
    {
      step: 5,
      stage: 'Omnichannel',
      shortLabel: 'High Inbound Garage-Status Call Load',
      friction: 'Over 40% of motor contact-center volume consists of anxious owners asking when their car will be ready because garages and insurers never share live repair status.',
      howSolved: 'The Omnichannel Claims Fabric streams proactive WhatsApp repair milestones (towed → parts ordered → paint booth → ready for pickup) directly from workshop systems.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: '−52% status call volume',
      autonomy: 'L3–L4'
    }
  ],

  'auto-cxo-2': [
    {
      step: 1,
      stage: 'Trust Invert',
      shortLabel: 'Adversarial Checks Hurting 95% Honest',
      friction: 'Blunt rule-based fraud triggers subject thousands of honest policyholders to suspicious questioning and delayed payouts while missing sophisticated organized fraud rings.',
      howSolved: 'Voice Fast-Track Trust runs silent acoustic, device-metadata, and cross-claim checks in under 2 seconds—fast-tracking 95% of honest drivers straight to green-lane approval while focusing human SIU strictly on the anomalous 5%.',
      agentId: '#04',
      agentLabel: 'Voice Trust & SIU Guard',
      valueHighlight: '95% honest green-laned',
      autonomy: 'L3'
    },
    {
      step: 2,
      stage: 'Deepfake Shield',
      shortLabel: 'AI-Generated Crash Photo Manipulation',
      friction: 'Claimants and rogue intermediaries increasingly use generative AI tools to paint fake dents onto clean cars or recycle old accident images across multiple policies.',
      howSolved: 'Gemini Multimodal Forensics checks pixel-level diffusion artifacts, lighting/shadow physics, live video continuity, and VIN-to-damage consistency to catch manipulated media before reserves are approved.',
      agentId: '#04',
      agentLabel: 'Voice Trust & SIU Guard',
      valueHighlight: '99% synthetic photo catch',
      autonomy: 'L3'
    },
    {
      step: 3,
      stage: 'Syndicate Graph',
      shortLabel: 'Hidden Tow-Garage-Witness Rings',
      friction: 'Staged-collision syndicates reuse the same tow trucks, witnesses, and body shops across separate claims that look clean in isolation inside legacy claims databases.',
      howSolved: 'Vertex AI Entity Graphs inside BigQuery continuously link phone numbers, GPS spots, repair shops, and claim narratives to expose hidden fraud rings as structured SIU evidence dossiers.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: '4× faster ring detection',
      autonomy: 'L2–L3'
    },
    {
      step: 4,
      stage: 'EV & Fleet Risk',
      shortLabel: 'Unpriced EV Battery & Urban Crash Risk',
      friction: 'Static motor tariffs underprice high-mileage commercial EV fleets and thermal-battery risks while overpricing cautious personal drivers.',
      howSolved: 'The Telematics Risk Engine prices dynamic route, braking, and EV battery-health risk continuously, improving portfolio loss ratios before crashes happen.',
      agentId: '#02',
      agentLabel: 'Telematics & Fleet Risk',
      valueHighlight: '−16% fleet loss ratio',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Zero-Bias Audit',
      shortLabel: 'Regulatory Risk From Auto-Denials',
      friction: 'Automated black-box fraud denials create severe IRDAI grievance exposure and brand backlash when legitimate edge cases are wrongly accused.',
      howSolved: 'Strict Model Armor governance ensures AI never auto-accuses or denies a policyholder; flagged cases are routed silently to licensed human SIU investigators with full explainable audit trails.',
      agentId: '#04',
      agentLabel: 'Voice Trust & SIU Guard',
      valueHighlight: 'Zero auto-accuse bias',
      autonomy: 'L3'
    }
  ],

  'auto-cx-1': [
    {
      step: 1,
      stage: 'Smart Buy',
      shortLabel: 'Opaque Dealer Add-On Bundling',
      friction: 'Car and EV buyers get pressured at dealerships into overpriced bundled policies without knowing whether zero-depreciation, engine/battery protect, or roadside cover actually fits their driving.',
      howSolved: 'The Decision & Compare Engine explains 3 tailored cover options in plain Hinglish or English—showing exact rupee out-of-pocket differences for an EV battery or flood claim so buyers pick with confidence.',
      agentId: 'E5',
      agentLabel: 'AI Decision & Compare',
      valueHighlight: 'Zero-regret EV/car cover',
      autonomy: 'L2–L3'
    },
    {
      step: 2,
      stage: 'Roadside FNOL',
      shortLabel: 'Stressful Helpline Hold After Crash',
      friction: 'Shaken at the side of the road after a collision, the driver is forced through 6 IVR menus and asked to recite a 16-digit policy number and fill out a long claim form.',
      howSolved: 'The driver speaks naturally in Hinglish over Gemini Live Video, pans their smartphone around the car for 30 seconds, and receives immediate reassurance plus automated GPS tow-truck dispatch.',
      agentId: '#01',
      agentLabel: 'Motor Claims & Subro Tower',
      valueHighlight: '30-sec video FNOL + tow',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Instant Trust',
      shortLabel: 'Treated Like a Suspect on Claim',
      friction: 'Even a loyal 7-year NCB customer gets interrogated for duplicate RC copies, signed affidavits, and a 48-hour surveyor appointment for a minor headlight and bumper scratch.',
      howSolved: 'Voice Trust & SIU Guard verifies the live video and caller silently in under 2 seconds, awarding instant green-lane cashless approval without a physical surveyor visit.',
      agentId: '#04',
      agentLabel: 'Voice Trust & SIU Guard',
      valueHighlight: '<15 min instant approval',
      autonomy: 'L3'
    },
    {
      step: 4,
      stage: 'Live Repair',
      shortLabel: 'Black-Box Garage Wait for Days',
      friction: 'Once the car enters the workshop, the owner has no idea whether parts arrived, when painting finishes, or what their deductible balance is.',
      howSolved: 'The Omnichannel Claims Fabric streams a delivery-app-style live repair tracker on WhatsApp with photos of progress and 1-click UPI deductible checkout before doorstep car drop-off.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: 'Live WhatsApp car tracker',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Fair Renewal',
      shortLabel: 'Punitive Flat Renewal Price Hikes',
      friction: 'Safe, low-mileage urban drivers receive unexplained renewal price increases and switch carriers out of frustration.',
      howSolved: 'The Mobility Action System offers personalized pay-as-you-drive renewal credits and 1-click UPI Reserve Pay renewal directly in WhatsApp.',
      agentId: '#03',
      agentLabel: 'Mobility Action System',
      valueHighlight: 'Pay-per-km fair renewal',
      autonomy: 'L4'
    }
  ],

  'auto-cx-2': [
    {
      step: 1,
      stage: 'Fleet Onboard',
      shortLabel: 'Rigid Annual Policies for Dynamic Fleets',
      friction: 'An EV delivery fleet that scales vehicles up and down seasonally wastes money insuring parked vans on static annual policies and struggles to add new leased EVs quickly.',
      howSolved: 'The Mobility Action System links directly to fleet management APIs to activate or pause per-vehicle and per-shift coverage dynamically with automated consolidated billing.',
      agentId: '#03',
      agentLabel: 'Mobility Action System',
      valueHighlight: 'Dynamic fleet cover API',
      autonomy: 'L4'
    },
    {
      step: 2,
      stage: 'Live Coaching',
      shortLabel: 'Driver Fatigue & Battery Thermal Risk',
      friction: 'High-utilization delivery drivers face late-night fatigue crashes and EV battery overheating incidents that knock revenue-earning vans offline for weeks.',
      howSolved: 'The Telematics & Fleet Risk Engine monitors CAN-bus battery temperatures and harsh-braking streaks in real time, delivering gentle vernacular voice nudges to drivers and proactive alerts to fleet dispatch.',
      agentId: '#02',
      agentLabel: 'Telematics & Fleet Risk',
      valueHighlight: '−26% fleet crash rate',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Auto FNOL',
      shortLabel: 'Delayed Accident Reporting by Drivers',
      friction: 'Drivers often delay reporting minor scrapes or collisions until end-of-shift, losing critical third-party evidence and stalling insurance liability claims.',
      howSolved: 'High-G crash telemetry triggers an instant vernacular voice check-in with the driver, captures live dashcam/phone video at the scene, and alerts the fleet manager automatically.',
      agentId: '#02',
      agentLabel: 'Telematics & Fleet Risk',
      valueHighlight: 'Zero-delay crash capture',
      autonomy: 'L3–L4'
    },
    {
      step: 4,
      stage: 'Zero Downtime',
      shortLabel: 'Vans Stuck 10 Days in Repair Queues',
      friction: 'Every day a commercial EV sits idle waiting for surveyor inspection and parts approval costs the fleet operator lost delivery SLA penalties.',
      howSolved: 'The Motor Claims Control Tower pre-books priority commercial EV garage bays, pre-orders certified parts before the tow truck arrives, and fast-tracks cashless approval in hours.',
      agentId: '#01',
      agentLabel: 'Motor Claims & Subro Tower',
      valueHighlight: '−45% vehicle downtime',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Safe Rebate',
      shortLabel: 'No Credit for Fleet Safety Investments',
      friction: 'Fleets that invest in telematics and driver training still get lumped into high commercial-auto rate pools at renewal.',
      howSolved: 'Continuous BigQuery safety telemetry generates a transparent fleet safety scorecard that unlocks automated quarterly premium rebates and faster multi-vehicle renewals.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: 'Live safety-linked rebates',
      autonomy: 'L2–L3'
    }
  ],

  'auto-ex-1': [
    {
      step: 1,
      stage: 'Smart Triage',
      shortLabel: 'Drowning in Routine Minor Dent Claims',
      friction: 'Experienced motor adjusters spend 70% of their day rubber-stamping routine ₹12,000 bumper claims instead of managing complex total-loss or third-party injury files.',
      howSolved: 'The Motor Claims Control Tower settles clean minor own-damage claims straight-through, routing only high-severity, structural, or multi-party cases to the adjuster’s workbench.',
      agentId: '#01',
      agentLabel: 'Motor Claims & Subro Tower',
      valueHighlight: '3× complex case focus',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Parts Audit',
      shortLabel: 'Manual OEM Part & Labor Line Checks',
      friction: 'Reviewing a 45-line garage estimate against OEM parts price lists, depreciation rules, and paint-booth labor allowances takes 35 minutes per claim.',
      howSolved: 'Gemini Vision maps crash video frames directly to the garage estimate line-by-line, automatically approving matching OEM parts and highlighting only over-quoted or unrelated items for adjuster review.',
      agentId: '#01',
      agentLabel: 'Motor Claims & Subro Tower',
      valueHighlight: '35 min → 4 min estimate QA',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Supplement',
      shortLabel: 'Endless Garage Supplement Back-and-Forth',
      friction: 'When a workshop dismantles a bumper and discovers hidden radiator damage, email photo chains stall repairs for 2–3 extra days.',
      howSolved: 'The workshop uploads a 15-second teardown clip directly into the shared app; Gemini validates concealed damage consistency immediately and tees up a 1-click supplement approval.',
      agentId: '#01',
      agentLabel: 'Motor Claims & Subro Tower',
      valueHighlight: 'Same-hour supplement OK',
      autonomy: 'L3–L4'
    },
    {
      step: 4,
      stage: 'Subro Prep',
      shortLabel: 'Manual Liability & Recovery Paperwork',
      friction: 'Compiling police reports, witness notes, and damage proof to recover costs from an at-fault third-party insurer is so tedious that viable recoveries are abandoned.',
      howSolved: 'The agent automatically assembles a structured liability chronology, calculates recoverable damages, and drafts the formal subrogation demand packet for adjuster sign-off.',
      agentId: '#01',
      agentLabel: 'Motor Claims & Subro Tower',
      valueHighlight: '+24% subro recovery',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Total Loss',
      shortLabel: 'Empathetic Complex Loss Settlement',
      friction: 'When a family’s car is totaled in a flood or major highway crash, adjusters struggle to juggle IDV valuation, hypothecation NOCs, and emotional customer calls simultaneously.',
      howSolved: 'Omnichannel Agent Assist handles bank hypothecation paperwork and salvage bids automatically while equipping the human adjuster to guide the distressed customer with empathy.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: 'High-empathy total loss',
      autonomy: 'L3–L4'
    }
  ],

  'auto-ex-2': [
    {
      step: 1,
      stage: 'Pixel Audit',
      shortLabel: 'Hard-to-Spot AI-Edited Damage Photos',
      friction: 'Human eyes can no longer reliably spot generative-AI dents, cloned metadata, or recycled crash photos submitted across thousands of daily mobile FNOL uploads.',
      howSolved: 'Voice Trust & SIU Guard runs automated EXIF, diffusion-artifact, and shadow-physics forensics on every uploaded media file, surfacing exact heatmaps of tampered regions to the SIU workbench.',
      agentId: '#04',
      agentLabel: 'Voice Trust & SIU Guard',
      valueHighlight: 'Automated pixel forensics',
      autonomy: 'L3'
    },
    {
      step: 2,
      stage: 'Link Graph',
      shortLabel: 'Invisible Multi-Claim Syndicate Patterns',
      friction: 'Investigators waste weeks manually cross-referencing spreadsheets to see if the same body shop, tow driver, and phone number appeared in 6 prior losses.',
      howSolved: 'BigQuery Entity Graphs visualize hidden relationships across policyholders, garages, bank accounts, and GPS locations in one click—exposing organized staged-accident rings immediately.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: 'Instant ring visualization',
      autonomy: 'L2–L3'
    },
    {
      step: 3,
      stage: 'Voice & Physics',
      shortLabel: 'Inconsistent Crash Stories Across Channels',
      friction: 'Contradictions between what a caller reported on the FNOL helpline, what appears on GPS telematics, and what the garage claims happened get missed across siloed tools.',
      howSolved: 'Gemini cross-checks call transcripts, vehicle telematics impact vectors, and repair estimates automatically, flagging material narrative mismatches in a concise investigator brief.',
      agentId: '#04',
      agentLabel: 'Voice Trust & SIU Guard',
      valueHighlight: 'Cross-modal story check',
      autonomy: 'L3'
    },
    {
      step: 4,
      stage: 'Dossier Build',
      shortLabel: 'Slow Evidentiary Case Preparation',
      friction: 'Building a legally defensible SIU referral dossier with timestamps, call excerpts, and policy clauses takes days of manual copy-pasting.',
      howSolved: 'The AI chronologies agent assembles a page-cited, court-ready evidentiary brief in minutes with full chain-of-custody logs so investigators close confirmed fraud cases 3× faster.',
      agentId: '#20',
      agentLabel: 'AI Assurance & Claims Ops',
      valueHighlight: '3× faster SIU dossiers',
      autonomy: 'L3'
    },
    {
      step: 5,
      stage: 'Clear False Pos',
      shortLabel: 'Honest Edge Cases Trapped in SIU',
      friction: 'When an honest claim gets flagged by a rigid rule, slow manual clearance infuriates loyal customers.',
      howSolved: 'One-click SIU clearance immediately restores green-lane status across the Omnichannel Fabric and apologetically fast-tracks the customer’s repair slot.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: 'Same-hour false-pos clear',
      autonomy: 'L3–L4'
    }
  ],

  'auto-px-1': [
    {
      step: 1,
      stage: 'Bay Slot',
      shortLabel: 'Unannounced Wreck Arrivals & Crowded Bays',
      friction: 'Damaged cars arrive on tow trucks unannounced without claim numbers, policy checks, or pre-ordered parts—clogging workshop bays for days.',
      howSolved: 'Before the tow truck reaches the gate, the Motor Claims Control Tower sends the garage a verified claim packet, Gemini Vision preliminary parts list, and confirmed intake bay booking.',
      agentId: '#01',
      agentLabel: 'Motor Claims & Subro Tower',
      valueHighlight: 'Pre-booked bay + parts list',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Parts Order',
      shortLabel: 'Waiting 48 Hours to Order OEM Parts',
      friction: 'Garages cannot order expensive headlamps, bumpers, or EV sensors until a physical surveyor visits and signs the work order, stalling bay throughput.',
      howSolved: 'Video appraisal validates external damaged panels immediately, issuing an automated digital parts-order authorization via API so OEM parts ship the same afternoon.',
      agentId: '#01',
      agentLabel: 'Motor Claims & Subro Tower',
      valueHighlight: 'Same-day OEM parts order',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Teardown',
      shortLabel: 'Slow Mid-Repair Supplement Approvals',
      friction: 'Hidden under-hood damage discovered during disassembly freezes work in the bay for 2–3 days waiting for a re-inspection surveyor.',
      howSolved: 'The service advisor records a 15-second live clip inside the partner app; Gemini validates the concealed damage against impact physics and clears bounded supplements within the hour.',
      agentId: '#01',
      agentLabel: 'Motor Claims & Subro Tower',
      valueHighlight: '<60m supplement approval',
      autonomy: 'L3–L4'
    },
    {
      step: 4,
      stage: 'Customer Sync',
      shortLabel: 'Constant Customer Status Phone Calls',
      friction: 'Workshop advisors waste hours every day answering repetitive customer calls asking for delivery timelines and insurer approval status.',
      howSolved: 'Simple bay-stage taps in the workshop DMS automatically update the policyholder’s live WhatsApp tracker through the Omnichannel Fabric.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: 'Automated owner updates',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Fast Settle',
      shortLabel: '30-Day Cashless Invoice Reconciliation Lag',
      friction: 'Cashless workshops suffer working-capital strain waiting weeks for insurers to manually match final repair invoices, post-repair photos, and GST details.',
      howSolved: 'Post-repair photos are verified automatically by Gemini Vision against the approved estimate, releasing instant API-driven cashless settlement straight to the workshop account.',
      agentId: 'E1',
      agentLabel: 'Action-Ready Product Core',
      valueHighlight: 'T+1 cashless payout',
      autonomy: 'L4'
    }
  ]
};
