export const INSURANCE_SEGMENTS = [
  {
    id: 'health',
    name: 'Health & Benefits',
    icon: 'medical_services',
    accent: '#D91E63',
    colorClass: 'seg-health',
    tagline: 'Solving India’s #1 insurance trauma: 6-hour hospital discharge waits, opaque deductions, and reactive sick-care.',
    overview:
      'IRDAI’s 1-hour pre-auth and 3-hour final discharge mandates plus NHCX rails make multimodal medical document AI and proactive care navigation urgent board priorities across Retail and Group Health.',
    kpis: [
      { value: '<60 min', label: 'Cashless Discharge Approval TAT' },
      { value: '100%', label: 'Bill & Exclusion Transparency' },
      { value: '−18%', label: 'Avoidable ER / MLR Leakage' },
      { value: '+22 pts', label: 'Group & Retail Renewal NRR' }
    ],
    cxoPersonas: [
      {
        id: 'health-cxo-1',
        name: 'Meera Nair',
        role: 'Chief Claims Officer & COO',
        tag: 'CXO',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Hitting IRDAI 1-hr pre-auth & 3-hr discharge SLAs, eliminating TPA bottlenecks, and curbing inflated hospital billing.'
      },
      {
        id: 'health-cxo-2',
        name: 'Rajesh Kulkarni',
        role: 'CEO & Chief Medical Officer',
        tag: 'CXO',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Shifting from reactive sick-care payer to Predict-and-Prevent care partner to compress Medical Loss Ratio (MLR) and earn renewal trust.'
      }
    ],
    deptPersonas: [
      {
        id: 'health-cx-1',
        name: 'Ananya Sharma',
        role: 'Hospitalized Patient & Family',
        tag: 'CX',
        avatar: './images/persona-cx-female.jpg',
        focus: 'Anxious during a planned or emergency hospitalization; hates confusing room-rent deductions and waiting 6 hours at discharge desks.'
      },
      {
        id: 'health-cx-2',
        name: 'Siddharth Menon',
        role: 'Corporate Employee (OPD & Chronic)',
        tag: 'CX',
        avatar: './images/persona-cx-male.jpg',
        focus: 'Manages diabetes/family OPD under employer GMC; wants instant pharmacy reimbursement, clear lab explanations, and zero portal friction.'
      },
      {
        id: 'health-ex-1',
        name: 'Dr. Kavita Iyer',
        role: 'Medical Adjudicator & UM Nurse',
        tag: 'EX',
        avatar: './images/persona-ex-female.jpg',
        focus: 'Reviews 80-page scanned hospital bills, handwritten doctor discharge notes, and clinical necessity rules under strict IRDAI clocks.'
      },
      {
        id: 'health-ex-2',
        name: 'Neha Deshpande',
        role: 'Group Benefits & Corporate Account Lead',
        tag: 'EX',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Manages enterprise GMC renewals, employee benefit utilization, HR endorsement queues, and specialty-care cost containment.'
      },
      {
        id: 'health-px-1',
        name: 'Vikram Rao',
        role: 'Hospital TPA & NHCX Billing Head',
        tag: 'PX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Runs the hospital insurance desk; needs clean NHCX packet checks, zero query ping-pong, and rapid bed-turnover clearance.'
      }
    ],
    journey: []
  },
  {
    id: 'auto',
    name: 'Auto & Mobility',
    icon: 'directions_car',
    accent: '#1473F2',
    colorClass: 'seg-auto',
    tagline: 'From multi-day surveyor delays and garage opacity to live video FNOL, instant trust clearance, and EV/fleet prevention.',
    overview:
      'Motor is India’s highest-volume personal P&C line—and the battleground where digital-first carriers and Bima Sugam are breaking legacy dealership monopolies while synthetic damage-photo fraud surges.',
    kpis: [
      { value: '−35%', label: 'Loss Adjustment Expense (LAE)' },
      { value: '<15 min', label: 'Minor Own-Damage STP Approval' },
      { value: '95%', label: 'Honest Drivers Fast-Tracked' },
      { value: '+18%', label: 'Direct Renewal Retention' }
    ],
    cxoPersonas: [
      {
        id: 'auto-cxo-1',
        name: 'Siddharth Rao',
        role: 'COO & Head of Motor Claims',
        tag: 'CXO',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Compressing motor claims cycle time from days to hours while eliminating garage estimate leakage and subrogation write-offs.'
      },
      {
        id: 'auto-cxo-2',
        name: 'Nandini Deshmukh',
        role: 'Chief Risk Officer & SIU Head',
        tag: 'CXO',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Stopping AI-edited crash photos and organized garage rings without subjecting 95% of honest drivers to hostile delays.'
      }
    ],
    deptPersonas: [
      {
        id: 'auto-cx-1',
        name: 'Rohan Verma',
        role: 'Personal Car & EV Owner',
        tag: 'CX',
        avatar: './images/persona-cx-male.jpg',
        focus: 'Shaken after a roadside fender-bender; wants instant Hinglish video FNOL, tow dispatch, and live repair tracking like a delivery app.'
      },
      {
        id: 'auto-cx-2',
        name: 'Devika Bose',
        role: 'EV Logistics & Commercial Fleet Owner',
        tag: 'CX',
        avatar: './images/persona-cx-female.jpg',
        focus: 'Operates 45 urban delivery EVs; needs dynamic usage-based fleet pricing, driver fatigue alerts, and zero-downtime replacement vehicles.'
      },
      {
        id: 'auto-ex-1',
        name: 'Priya Subramanian',
        role: 'Senior Motor Claims Adjuster',
        tag: 'EX',
        avatar: './images/persona-ex-female.jpg',
        focus: 'Swamped by manual garage supplement checks, OEM parts pricing verification, and repetitive third-party subrogation recovery.'
      },
      {
        id: 'auto-ex-2',
        name: 'Ritu Saxena',
        role: 'SIU Fraud Investigator',
        tag: 'EX',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Hunts synthetic damage images, voice-cloned callers, and repeat tow-garage syndicates without delaying legitimate claims.'
      },
      {
        id: 'auto-px-1',
        name: 'Arjun Malhotra',
        role: 'Cashless Garage Network Manager',
        tag: 'PX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Manages multi-bay collision workshops; needs pre-scheduled intake slots, instant supplement approvals, and fast cashless payouts.'
      }
    ],
    journey: []
  },
  {
    id: 'property',
    name: 'Property & Home (P&C)',
    icon: 'home_work',
    accent: '#0D9488',
    colorClass: 'seg-property',
    tagline: 'Shifting homeowners and P&C carriers from post-disaster checks to geospatial underwriting, IoT prevention, and CAT hospitality.',
    overview:
      'Climate volatility, urban floods, and rising rebuild costs are breaking legacy property questionnaires. Leading P&C carriers fuse aerial/satellite vision, smart-home sensors, and empathetic CAT surge scaling.',
    kpis: [
      { value: '10×', label: 'Faster Pre-Bind Risk Inspection' },
      { value: '−45%', label: 'Preventable Water/Fire Loss' },
      { value: 'Zero', label: 'CAT Surge Queue Collapse' },
      { value: '+25%', label: 'Multi-Line Household NRR' }
    ],
    cxoPersonas: [
      {
        id: 'property-cxo-1',
        name: 'Anil Chatterjee',
        role: 'Chief Underwriting Officer (P&C)',
        tag: 'CXO',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Eliminating inaccurate self-reported roof and flood exposures while sharpening property loss ratios with geospatial AI.'
      },
      {
        id: 'property-cxo-2',
        name: 'Shalini Kapoor',
        role: 'Chief Customer Officer (CCO)',
        tag: 'CXO',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Delivering 95/5 Unreasonable Hospitality when urban floods, cyclones, or fires displace families during catastrophe surges.'
      }
    ],
    deptPersonas: [
      {
        id: 'property-cx-1',
        name: 'Neha Joshi',
        role: 'Urban Homeowner & Family',
        tag: 'CX',
        avatar: './images/persona-cx-female.jpg',
        focus: 'Hates 40-question property forms and hidden exclusions; wants leak prevention and instant hotel/relief help if a storm hits.'
      },
      {
        id: 'property-cx-2',
        name: 'Pranav Mehta',
        role: 'Homestay & Short-Term Rental Host',
        tag: 'CX',
        avatar: './images/persona-cx-male.jpg',
        focus: 'Hosts vacation villas on OTAs; needs automatic per-booking damage/liability protection and rapid photo-verified checkout settlements.'
      },
      {
        id: 'property-ex-1',
        name: 'Divya Krishnan',
        role: 'CAT Surge Claims Controller',
        tag: 'EX',
        avatar: './images/persona-ex-female.jpg',
        focus: 'Coordinates monsoon and cyclone response surges; needs automated triage so humans focus 100% on displaced, distressed families.'
      },
      {
        id: 'property-ex-2',
        name: 'Aditi Sharma',
        role: 'Geospatial Property Underwriter',
        tag: 'EX',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Evaluates roof condition, flood elevation, and regional CAT concentration across thousands of residential and housing-society renewals.'
      },
      {
        id: 'property-px-1',
        name: 'Sameer Qureshi',
        role: 'Emergency Contractor & Restoration Lead',
        tag: 'PX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Leads plumbing, electrical, and flood-restoration crews; needs automated IoT/CAT work-order dispatch and rapid scope approvals.'
      }
    ],
    journey: []
  },
  {
    id: 'life',
    name: 'Life & Annuities',
    icon: 'diversity_1',
    accent: '#EA580C',
    colorClass: 'seg-life',
    tagline: 'Curing mis-selling and 13th-month lapse crises with exam-free underwriting, advisor copilots, and human-first bereavement care.',
    overview:
      'Indian and global Life insurers lose billions in Customer Equity to NIGO application drop-offs, agency mis-selling, and early policy lapses—while bereavement claims demand the highest possible human empathy.',
    kpis: [
      { value: '+25%', label: 'Underwriting Placement Velocity' },
      { value: '−70%', label: 'NIGO Application Rejection Drop' },
      { value: '+12 pts', label: '13th / 61st Month Persistency' },
      { value: '100%', label: 'Sales Call Compliance Audit' }
    ],
    cxoPersonas: [
      {
        id: 'life-cxo-1',
        name: 'Suresh Menon',
        role: 'Chief Distribution Officer & CEO',
        tag: 'CXO',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Reversing 13th-month persistency drops, eliminating IRDAI mis-selling penalties, and lifting agency/banca conversion cleanly.'
      },
      {
        id: 'life-cxo-2',
        name: 'Ritu Agarwal',
        role: 'Chief Actuary & CFO',
        tag: 'CXO',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Protecting long-term Customer Equity (EGR) and stopping acquisition cost leakage from abandoned 6-week medical underwriting queues.'
      }
    ],
    deptPersonas: [
      {
        id: 'life-cx-1',
        name: 'Karthik Reddy',
        role: 'Young Family Breadwinner (Buyer)',
        tag: 'CX',
        avatar: './images/persona-cx-male.jpg',
        focus: 'Wants straightforward term & retirement cover that adapts as life milestones change—without pushy sales pitches or 4-week medical exams.'
      },
      {
        id: 'life-cx-2',
        name: 'Sunita Deshpande',
        role: 'Bereaved Family Nominee',
        tag: 'CX',
        avatar: './images/persona-cx-female.jpg',
        focus: 'Grieving a spouse’s loss while navigating financial uncertainty; needs a compassionate human concierge while AI silently clears documents.'
      },
      {
        id: 'life-ex-1',
        name: 'Dr. Ashwin Nair',
        role: 'Life Medical Underwriter (APS)',
        tag: 'EX',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Reviews 150-page Attending Physician Statements, lab panels, and mortality loadings to accelerate placement without adverse selection.'
      },
      {
        id: 'life-ex-2',
        name: 'Sneha Banerjee',
        role: 'Policy Conservation & Persistency Lead',
        tag: 'EX',
        avatar: './images/persona-ex-female.jpg',
        focus: 'Intervenes proactively before 13th-month premium lapses, audits sales suitability, and rescues confused policyholders with flexible options.'
      },
      {
        id: 'life-px-1',
        name: 'Deepak Khanna',
        role: 'Agency Advisor & Banca RM',
        tag: 'PX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Juggles 15+ term/ULIP/annuity rulebooks; wants a mobile copilot that prevents NIGO bounce-backs and prepares client meetings in seconds.'
      }
    ],
    journey: []
  },
  {
    id: 'commercial',
    name: 'Commercial, SME & WC',
    icon: 'domain',
    accent: '#0284C7',
    colorClass: 'seg-commercial',
    tagline: 'Transforming 3-week broker PDF ping-pong into 10-minute agentic underwriting, live smart COIs, and zero payroll audit shock.',
    overview:
      'In Commercial P&C, SME, and Workers’ Comp, your primary CX battleground is the Broker and Business Owner experience: speed-to-quote, elimination of year-end audit shock, and instant compliance certificates.',
    kpis: [
      { value: '3–5×', label: 'Underwriter Submission Capacity' },
      { value: 'Hours', label: 'Quote Turnaround (From Weeks)' },
      { value: 'Zero', label: 'Year-End Payroll Audit Shock' },
      { value: '<30 sec', label: 'Autonomous Smart COI Issuance' }
    ],
    cxoPersonas: [
      {
        id: 'commercial-cxo-1',
        name: 'Vikramaditya Sen',
        role: 'Chief Underwriting Officer (CUO)',
        tag: 'CXO',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Winning first-to-quote broker mindshare across mid-market & specialty lines while enforcing tight CAT accumulation and pricing discipline.'
      },
      {
        id: 'commercial-cxo-2',
        name: 'Pooja Sethi',
        role: 'Head of Commercial & SME Lines',
        tag: 'CXO',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Scaling high-velocity SME, contractor, and gig-platform distribution profitably without linear underwriting or audit headcount growth.'
      }
    ],
    deptPersonas: [
      {
        id: 'commercial-cx-1',
        name: 'Aarav Patel',
        role: 'SME Manufacturing Founder & CFO',
        tag: 'CX',
        avatar: './images/persona-cx-male.jpg',
        focus: 'Needs instant Certificates of Insurance (COIs) to unlock enterprise contracts and hates surprise year-end Workers’ Comp audit bills.'
      },
      {
        id: 'commercial-cx-2',
        name: 'Ramesh Yadav',
        role: 'Gig Technician & Shift Contractor',
        tag: 'CX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Works on-demand urban installations; cannot afford static annual commercial cover and needs per-shift injury/liability protection with instant UPI payout.'
      },
      {
        id: 'commercial-ex-1',
        name: 'Aditi Rao',
        role: 'Commercial Lines Underwriter',
        tag: 'EX',
        avatar: './images/persona-ex-female.jpg',
        focus: 'Drowns in 100-page broker ACORD packets, multi-year Excel loss runs, and manual expiring-vs-renewal endorsement comparisons.'
      },
      {
        id: 'commercial-ex-2',
        name: 'Abhishek Tiwari',
        role: 'Complex Claims & Litigation Manager',
        tag: 'EX',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Manages cyber, liability, and severe Workers’ Comp claims; needs early fact chronologies and return-to-work steering to stop runaway litigation.'
      },
      {
        id: 'commercial-px-1',
        name: 'Manish Tiwari',
        role: 'Commercial Broker & MGA Principal',
        tag: 'PX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Places complex client portfolios across carriers; hates guessing appetite, waiting weeks for quotes, and manually chasing COI endorsements.'
      }
    ],
    journey: []
  },
  {
    id: 'embedded',
    name: 'Embedded, Parametric & Banca',
    icon: 'hub',
    accent: '#5B4CC4',
    colorClass: 'seg-embedded',
    tagline: 'Zero-claim parametric UPI payouts, compliant bancassurance control towers, and agent-legible MCP/UCP distribution.',
    overview:
      'The fastest-growing distribution frontier in India and globally: embedding protection natively into checkout, banking, travel, and device journeys—while making policies machine-readable for Custobots and Bima Sugam.',
    kpis: [
      { value: 'Zero-Touch', label: 'Parametric Claim Filing Effort' },
      { value: '<5 sec', label: 'Instant UPI Reserve Pay Payout' },
      { value: '100%', label: 'Banca Call & Suitability Audit' },
      { value: '3×', label: 'Partner Attach & Viral Advocacy' }
    ],
    cxoPersonas: [
      {
        id: 'embedded-cxo-1',
        name: 'Kiran Deshpande',
        role: 'Chief Digital & Partnerships Officer',
        tag: 'CXO',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Launching embedded protection with Q-commerce, OTAs, OEMs, and banks in weeks instead of 9-month legacy PAS cycles.'
      },
      {
        id: 'embedded-cxo-2',
        name: 'Harshvardhan Goenka',
        role: 'Chief Compliance & Risk Officer',
        tag: 'CXO',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Eliminating bancassurance mis-selling penalties while hardening APIs for DPDP consent, IRDAI audits, Bima Sugam, and Custobots.'
      }
    ],
    deptPersonas: [
      {
        id: 'embedded-cx-1',
        name: 'Maya Sundaram',
        role: 'Digital Shopper & AI Custobot User',
        tag: 'CX',
        avatar: './images/persona-cx-female.jpg',
        focus: 'Buys phones, appliances, and loan cover via apps or her personal AI shopping agent; expects transparent 1-click checkout and doorstep device swap.'
      },
      {
        id: 'embedded-cx-2',
        name: 'Varun Khanna',
        role: 'Frequent Flyer & Weather-Exposed Traveler',
        tag: 'CX',
        avatar: './images/persona-cx-male.jpg',
        focus: 'Flies weekly across weather-prone hubs; refuses to upload boarding passes for ₹2,000 delays and expects automatic UPI payouts before landing.'
      },
      {
        id: 'embedded-ex-1',
        name: 'Tanvi Kulkarni',
        role: 'Partnership Product & API Architect',
        tag: 'EX',
        avatar: './images/persona-ex-female.jpg',
        focus: 'Designs modular micro-duration products, oracle-triggered payouts, and MCP/UCP API schemas on top of legacy PAS systems.'
      },
      {
        id: 'embedded-ex-2',
        name: 'Ankur Bhatt',
        role: 'Bancassurance Compliance & QA Lead',
        tag: 'EX',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Audits thousands of Hinglish/regional bank branch sales calls daily to stop mis-selling, enforce DPDP consent, and prevent free-look spikes.'
      },
      {
        id: 'embedded-px-1',
        name: 'Nikhil Oberoi',
        role: 'Bank RM, OTA & OEM Ecosystem Partner',
        tag: 'PX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Distributes embedded cover at checkout or bank branches; needs sub-second quote APIs, live suitability guidance, and effortless repair handoffs.'
      }
    ],
    journey: []
  }
];
