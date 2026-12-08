export const STORY_DATA = {
  carouselSlides: [
    {
      id: 'inversion',
      chapter: '01 · THE GREAT CX INVERSION',
      thumbTitle: 'The Great CX Inversion',
      thumbSub: '+112% spend, 4-yr CSAT drop',
      image: './images/hero-intent.jpg',
      headline: 'Stop Automating Deflection. Architect for Verified Intent.',
      subcopy:
        'Enterprises doubled CX tech spend (+112%) while satisfaction fell 4 years straight and 64% of consumers rejected legacy AI bots. When you measure deflection, you measure how many frustrated customers gave up.',
      stats: [
        { val: '+112%', lbl: 'CX Tech Spend Growth' },
        { val: '68.3', lbl: 'Forrester 4-Yr CSAT Drop' },
        { val: '64%', lbl: 'Prefer NO Legacy AI Bot' }
      ],
      ctaText: 'Open Periodic Table of 30 Agents',
      ctaHref: '#periodic-table'
    },
    {
      id: 'india-cliff',
      chapter: '02 · INDIA’S 10-MINUTE PATIENCE CLIFF',
      thumbTitle: 'India’s 10-Min Cliff',
      thumbSub: 'UPI & Blinkit vs. 14-day claims',
      image: './images/hero-india-velocity.jpg',
      headline: 'Your Real Competitor Is the Best 10-Minute App on Their Phone.',
      subcopy:
        'An Indian consumer gets groceries in 10 minutes at 11 PM, settles ₹50,000 in 2 seconds on UPI, and speaks naturally in Hinglish—then wakes up to wait 6 hours for a hospital TPA discharge or 14 days for a motor claim.',
      stats: [
        { val: '10 min', lbl: 'Q-Commerce Patience Bar' },
        { val: '1h / 3h', lbl: 'IRDAI Cashless SLA Mandate' },
        { val: 'Bima Sugam', lbl: 'India’s Open Insurance UPI' }
      ],
      ctaText: 'Inspect 6 Insurance Segments',
      ctaHref: '#personas'
    },
    {
      id: 'vulnerability',
      chapter: '03 · MOMENTS OF VULNERABILITY & CARE',
      thumbTitle: 'Human-First Care (95/5)',
      thumbSub: 'Competence by AI, Empathy by Humans',
      image: './images/hero-human-care.jpg',
      headline: 'Automate 95% of Friction So Humans Own the 5% That Matters.',
      subcopy:
        'Insurance is a reverse-trust promise redeemed on a family’s hardest day. Use Gemini Multimodal to clear cashless hospital bills in minutes—and keep empathetic human Controllers on the line for ICU, CAT, and bereavement.',
      stats: [
        { val: '<60 min', lbl: 'Cashless Discharge Target' },
        { val: '+34%', lbl: 'Novice Staff Uplift (QJE)' },
        { val: '95 / 5', lbl: 'Competence vs. Hospitality' }
      ],
      ctaText: 'Try Live Glass-Box Demos',
      ctaHref: '#demos'
    },
    {
      id: 'predict-prevent',
      chapter: '04 · PREDICT, PREVENT & MACHINE CUSTOMERS',
      thumbTitle: 'Predict & Prevent + Custobots',
      thumbSub: 'Connected EV, Smart Home & MCP/UCP',
      image: './images/hero-predict-prevent.jpg',
      headline: 'From Reactive Claims Payer to Always-On Protection Partner.',
      subcopy:
        'Shift from “Detect & Repair” to “Predict & Prevent” with connected EVs, smart-home sensors, and zero-claim parametric UPI payouts—while making policies machine-legible via MCP, UCP, and A2A.',
      stats: [
        { val: 'Zero-Claim', lbl: 'Parametric UPI Payouts' },
        { val: '−45%', lbl: 'Preventable Property Loss' },
        { val: 'MCP · UCP', lbl: 'Machine Customer Ready' }
      ],
      ctaText: 'Explore L300 Architecture',
      ctaHref: '#why-google'
    }
  ],

  threeTruths: [
    {
      id: 'adversarial',
      icon: 'verified_user',
      image: './images/truth-trust-first.jpg',
      modalImage: './images/modal-truth-fasttrack.jpg',
      punchline: '95% Honest Policyholders Fast-Tracked in Seconds · 5% Fraud Isolated Silently.',
      heroStats: [
        { val: '95%', lbl: 'Honest Claims Fast-Tracked' },
        { val: '<2 sec', lbl: 'Silent Acoustic & Pixel Trust' },
        { val: '−35%', lbl: 'Loss Adjustment Expense (LAE)' }
      ],
      title: '1. Invert the “Adversarial Default”',
      body: 'Insurance is the only major industry whose redemption moment treats 95% honest policyholders like suspects. CX 3.0 flips this to Trust-First, Verify-Silently.',
      modalLead:
        'Legacy claims workflows subject every honest family to interrogation and paperwork designed for the 5% fraud tail—destroying lifetime trust at the exact moment the brand promise is tested.',
      takeaways: [
        'Run multimodal pixel, font, metadata, and acoustic trust scoring silently in under 2 seconds.',
        'Fast-track 95% verified honest claims via instant UPI or cashless discharge (<60 min health, <15 min minor motor).',
        'Never auto-accuse a customer: route the 5% synthetic/anomaly tail silently to human SIU specialists with page-cited evidence.'
      ],
      mappedAgents: ['#04', '#01', '#12']
    },
    {
      id: 'boundary',
      icon: 'favorite',
      image: './images/truth-human-boundary.jpg',
      modalImage: './images/modal-truth-empathy.jpg',
      punchline: 'Zero-Touch Autonomy for Convenience · Unreasonable Human Care for Vulnerability.',
      heroStats: [
        { val: '95%', lbl: 'Routine Friction Automated' },
        { val: '5%', lbl: 'High-Emotion Human VIP Care' },
        { val: '<5 sec', lbl: 'COI & Parametric Payouts' }
      ],
      title: '2. Convenience vs. Vulnerability Boundary',
      body: 'Never place a bot between your brand and a grieving nominee or ICU family; never waste a human Controller on a COI or flight-delay payout.',
      modalLead:
        'Great Insurance CX is not “automate everything.” It is drawing a strict architectural boundary between Moments of Convenience (zero-touch L4/L5) and Moments of Vulnerability (human empathy amplified by AI).',
      takeaways: [
        'Low-emotion routine tasks (COIs, address endorsements, parametric weather/flight payouts) run autonomously in <5 seconds.',
        'High-emotion moments (ICU admissions, cyclones, death claims) trigger immediate Branch C warm handoff to empowered human Controllers.',
        'AI silently completes 100% of document parsing, policy checks, and hotel/ambulance bookings backstage so the human focuses purely on care.'
      ],
      mappedAgents: ['#08', '#23', 'E3']
    },
    {
      id: 'tri-persona',
      icon: 'hub',
      image: './images/truth-tri-persona.jpg',
      modalImage: './images/modal-truth-ecosystem.jpg',
      punchline: 'Harmonize Customer (CX), Employee (EX) & Partner (PX) — Where >70% of Failures Live.',
      heroStats: [
        { val: '>70%', lbl: 'CX Failures at Partner Seams' },
        { val: '+34%', lbl: 'Novice Staff Copilot Uplift' },
        { val: '1 Mesh', lbl: 'Unified CX · EX · PX Context' }
      ],
      title: '3. The Tri-Persona Multiplier (EX + PX = CX²)',
      body: 'External CX can never beat the Employee Experience (EX) of adjusters or the Partner Experience (PX) of hospitals, garages, and brokers—where >70% of failures occur.',
      modalLead:
        'You cannot fix policyholder experience solely by polishing a mobile app. Over 70% of insurance delays happen below the waterline—at the friction seams between internal underwriters/nurses and external hospitals, garages, and bancassurance RMs.',
      takeaways: [
        'Empower EX (adjusters, UM nurses, underwriters) with Gemini copilots (+34% novice productivity uplift, QJE 2025).',
        'Modernize PX seams via NHCX hospital APIs, garage video-supplement apps, Broker Appetite Checkers, and Banca RM copilots.',
        'Connect CX, EX, and PX through one shared Customer 360 & Policy Knowledge Graph so context never breaks.'
      ],
      mappedAgents: ['#12', '#17', '#22', 'E4']
    }
  ],

  eras: [
    {
      tag: 'CX 1.0 · 2000–2015',
      title: 'Reactive Cost Defense',
      desc: 'Legacy IVRs, branch queues, and call centers optimizing Average Handle Time (AHT) and localized departmental SLAs.',
      metrics: 'Metric: AHT & Call Volume · Result: High effort & forced repetition',
      featured: false
    },
    {
      tag: 'CX 2.0 · 2016–2023',
      title: 'Scripted Deflection Bots',
      desc: 'Corner website chatbots, rigid FAQ trees, and siloed digital portals trying to stop customers from reaching humans.',
      metrics: 'Metric: Containment % · Result: <1% click reach, high surrender & AI fatigue',
      featured: false
    },
    {
      tag: 'CX 3.0 · 2025–2027+',
      title: 'Autonomous Intent Execution',
      desc: 'Full-stack Agentic AI (ADK + Gemini Live + Agentic Data Cloud) executing verified outcomes across CX, EX, PX, and Machine Customers.',
      metrics: 'Metric: Earned Growth Rate (EGR) & Verified Resolution · Result: Compounding Customer Equity',
      featured: true
    }
  ],

  sixShifts: [
    {
      num: 'SHIFT 01',
      icon: 'travel_explore',
      image: './images/shift-01.jpg',
      title: 'Death of the Corner Bot & The Post-App Front Door',
      myth: 'Myth: “We just need a better chatbot widget inside our website and mobile app.”',
      reality:
        'Corner chatbots reach <1% of visitors while AI Overviews cut organic search CTR nearly in half (15% → 8%). Discovery and transactions are moving to WhatsApp, Search AI Mode, Bima Sugam, and personal AI agents (“Custobots”).',
      proof: 'Ping An (240M users) · India NPCI UPI Reserve Pay + Bima Sugam + Open MCP/UCP rails',
      storyTitle: 'Why Your Next Best Customer May Never Visit Your Website',
      storyBody:
        'Even high-converting retail corner bots that lifted checkout 4.75× were clicked by fewer than 1% of visitors. Meanwhile, Ping An unified 240M customers behind an “Intent as Interface” agentic layer—and in India, NPCI’s UPI Reserve Pay plus Bima Sugam are making zero-OTP, agent-to-agent commerce real. Carriers whose policies live in unstructured PDFs simply vanish from AI recommendations.',
      boardroomQuestion: '“When a consumer’s personal AI agent compares health or motor policies next year, is our carrier legible to a machine—or completely invisible?”',
      pointOfView: 'Our PoV: Stop treating digital portals as the sole front door. Publish structured, deterministic policy schedules and real-time quote APIs across MCP, UCP, and Bima Sugam so both humans and machine customers transact with you directly.',
      mappedAgents: ['#25', 'E5', 'E1']
    },
    {
      num: 'SHIFT 02',
      icon: 'diversity_1',
      image: './images/shift-02.jpg',
      title: 'The “AI Slop” Backlash & Human Care as Luxury',
      myth: 'Myth: “Replace 100% of human service with hyper-polite GenAI bots to maximize margin.”',
      reality:
        'Synthetic empathy (“I understand your frustration!”) has collapsed to zero value. Use AI to run 95% of competence tasks with zero friction so humans deliver unreasonable empathy in the 5% of high-emotion moments.',
      proof: 'Klarna’s 2025–26 public pivot back to human-hybrid VIP care · Chewy & Eleven Madison Park 95/5 rule',
      storyTitle: 'The Klarna U-Turn & The New Economics of Human Luxury',
      storyBody:
        'In 2024, Klarna’s automated replacement of 700 support roles made global headlines. By 2025–2026, leadership publicly reversed course—admitting cost-first deflection degraded quality on nuanced issues and reopening human VIP care tiers. By contrast, Chewy and Eleven Madison Park follow the 95/5 rule: engineer 95% operational precision so teams have the margin and bandwidth for unforgettable human warmth in the 5% that drives lifelong advocacy.',
      boardroomQuestion: '“Are we using AI to fake empathy—or to eliminate 95% of bureaucratic friction so our humans shine on a family’s hardest day?”',
      pointOfView: 'Our PoV: Adopt the 95/5 Hybrid Architecture—use bounded autonomous AI to resolve 95% of routine tasks in seconds, and reinvest those savings into empowered human Controllers for high-emotion ICU, CAT, and bereavement moments.',
      mappedAgents: ['#08', 'E3', '#13']
    },
    {
      num: 'SHIFT 03',
      icon: 'memory',
      image: './images/shift-03.jpg',
      title: 'Who Owns Brand Memory? (Amnesia vs. Moat)',
      myth: 'Myth: “Whoever chooses the smartest foundation model wins Insurance CX.”',
      reality:
        'Enterprises obsess over ad tracking yet suffer acute amnesia—asking a 10-year policyholder for their policy number across every channel. Whoever owns persistent Customer 360 memory owns the relationship.',
      proof: 'Channel switching triples perceived effort · 64.7% of effort is emotional/cognitive stress',
      storyTitle: 'Why Corporate Amnesia Costs More Than Model Latency',
      storyBody:
        'Empirical effort research proves 64.7% of customer effort is psychological stress (repetition, confusion, hostile rules)—not physical clicks—and forcing a customer to switch channels triples perceived effort. If a consumer’s personal AI remembers their family size, car VIN, and policy renewals better than your insurer does, your brand is demoted to a low-margin balance-sheet pipe.',
      boardroomQuestion: '“If our 10-year policyholder moves from WhatsApp to a phone call to a hospital desk today, do we remember who they are—or start from zero?”',
      pointOfView: 'Our PoV: Foundation models will commoditize; longitudinal Brand Memory will not. Build a real-time Customer 360 & Policy Knowledge Graph on BigQuery/Spanner so every touchpoint remembers the full household history instantly.',
      mappedAgents: ['E2', 'E3', '#14']
    },
    {
      num: 'SHIFT 04',
      icon: 'graphic_eq',
      image: './images/shift-04.jpg',
      title: 'Death of “Survey Theater” & Silent Churn',
      myth: 'Myth: “Our post-call NPS is 62, so our policyholder experience is strong.”',
      reality:
        '93% of CX leaders steer with surveys answered by <7% of customers—and only 4% tie them to ROI (McKinsey). Winning carriers mine 100% of calls, WhatsApp chats, and lapse signals in real time.',
      proof: 'DBS Bank SGD 1B/yr AI value · Zomato Nugget (15M tickets/mo) · Meesho (60k voice calls/day)',
      storyTitle: 'Replacing 7%-Sample Surveys With 100% Acoustic & Behavioral Intelligence',
      storyBody:
        'Modern consumers rarely fill out 10-question NPS forms—they silently churn at renewal. DBS Bank proved that combining real-time behavioral telemetry with AI advisory creates SGD 1B/year in economic value, while India’s Zomato Nugget and Meesho run AI across tens of millions of live interactions. For insurers, auditing 100% of Hinglish/regional calls stops mis-selling and catches 13th-month lapse risk 60 days early.',
      boardroomQuestion: '“Are we flying blind on a 7% survey sample—or listening to 100% of our sales and claims conversations to prevent lapses?”',
      pointOfView: 'Our PoV: Retire lagging survey sampling as your primary steering wheel. Run Gemini multimodal analytics across 100% of recorded voice and chat streams to catch mis-selling pre-issuance, prevent silent lapses, and steer by CFO-grade Earned Growth Rate (EGR).',
      mappedAgents: ['#22', '#04', 'E2']
    },
    {
      num: 'SHIFT 05',
      icon: 'badge',
      image: './images/shift-05.jpg',
      title: 'CX Breaks Out of the Call Center Into Frontline & Field',
      myth: 'Myth: “CX belongs exclusively to Contact Center & Digital Marketing.”',
      reality:
        'In Insurance, moments of truth happen at hospital TPA desks, highway accident sites, dealership counters, bancassurance desks, and back-office adjudication. Arming humans with AI copilots lifts novice output +34% (QJE 2025).',
      proof: 'ICICI Lombard on Google Cloud Gemini (medical bills in minutes) · Acko & Go Digit visual motor claims',
      storyTitle: 'The Fastest CX Win Often Lives Inside an Employee or Partner App',
      storyBody:
        'Brynjolfsson’s landmark QJE 2025 study (n=5,179) proved GenAI copilots lift novice staff productivity +34%—compressing years of institutional mastery into weeks. In India, ICICI Lombard partnered with Google Cloud Gemini to cut handwritten medical bill adjudication from hours/days to minutes, while advisor mobile copilots cut Life NIGO rejections by 70%.',
      boardroomQuestion: '“Which internal adjuster, underwriter, or bancassurance bottleneck is secretly creating 80% of our external policyholder complaints?”',
      pointOfView: 'Our PoV: Treat EX + PX as your fastest CX multiplier. Put Gemini copilots directly into the hands of medical adjudicators, commercial underwriters, bancassurance RMs, and garage/hospital partners—that is where 70%+ of policyholder wait time disappears.',
      mappedAgents: ['#12', '#16', '#17', 'E4']
    },
    {
      num: 'SHIFT 06',
      icon: 'gavel',
      image: './images/shift-06.jpg',
      title: 'The Liability & Trust Cliff — Boards Sign the Check',
      myth: 'Myth: “Ship an experimental AI bot with a footer disclaimer and iterate later.”',
      reality:
        'Courts now hold enterprises strictly liable for AI hallucinations. In India, IRDAI’s 1-hr/3-hr cashless SLAs, DPDP Act (up to ₹250 Cr fines), and CCPA dark-pattern bans make deterministic guardrails non-negotiable.',
      proof: 'Moffatt v. Air Canada precedent · India DPDP Act (May 2027) · IRDAI Master Circular · EU AI Act Art. 50',
      storyTitle: 'Why Trust Architecture Is Now a Board-Level Legal Mandate',
      storyBody:
        'In Moffatt v. Air Canada, a tribunal rejected the airline’s claim that its chatbot was a “separate legal entity” and held the company strictly liable for hallucinated fare rules. With India’s DPDP Act (₹250 Cr max penalty), CCPA’s ban on 13 dark UX patterns, and IRDAI’s strict SLA & suitability mandates, deterministic Policy Knowledge Graphs, Model Armor, and Branch A/B/C HITL Smart Friction are mandatory for production scale.',
      boardroomQuestion: '“Can we cryptographically prove why our AI approved, priced, or explained a policy clause to an IRDAI or DPDP auditor tomorrow?”',
      pointOfView: 'Our PoV: Engineer compliance into the runtime, not a slide deck. Pair deterministic Policy Knowledge Graphs with Model Armor, India GCP data residency (Mumbai/Delhi), and 3-Branch HITL Smart Friction so every AI decision is explainable and audit-ready.',
      mappedAgents: ['#22', '#20', 'E1']
    }
  ],

  openerScript: {
    duration: '3-Minute Executive Boardroom Opener',
    audience: 'Insurance CEO, CFO, CDO, Chief Claims Officer, or Chief Distribution Officer',
    paragraphs: [
      '“Before I show you any technology, let me share an uncomfortable number: enterprises more than doubled CX tech spend over the last six years, yet customer satisfaction fell four years straight—and 64% of consumers now say they prefer NO AI in customer service. Not because AI fails, but because companies automated deflection instead of resolution.”',
      '“In India, that gap is even sharper. Your policyholder gets groceries in 10 minutes at midnight, settles ₹50,000 in two seconds on UPI, and speaks naturally in Hinglish—and then judges your 3-hour IRDAI cashless discharge, your motor surveyor visit, or your policy renewal against that exact bar. Meanwhile, Bima Sugam and AI answer engines are stripping away legacy distribution lock-in, and deepfake claims fraud is breaking traditional OCR.”',
      '“That is why I do not look at CX as a contact-center chatbot. As a Principal CX Architect, I look across the full stack—Customer Experience (CX), Employee Experience (EX) for your underwriters and adjusters, and Partner Experience (PX) for your hospitals, garages, agents, and bancassurance RMs. Let me walk you through two lenses on this canvas: the 18 full-stack CX superpowers underneath, and the exact friction-to-agent map across all six segments of Insurance—culminating in a single-page Periodic Table of 30 Insurance Agents.”'
    ]
  }
};
