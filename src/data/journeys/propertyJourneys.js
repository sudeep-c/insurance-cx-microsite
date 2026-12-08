export const PROPERTY_JOURNEYS = {
  'property-cxo-1': [
    {
      step: 1,
      stage: 'Risk Select',
      shortLabel: 'Inaccurate Self-Reported Roof & Flood Data',
      friction: 'Homeowners guess roof age, construction type, and flood exposure on manual forms, causing adverse selection and unexpected losses in climate-volatile pincodes.',
      howSolved: 'The Geospatial Property UW Copilot fuses high-resolution aerial imagery, elevation models, and municipal flood contours automatically from a street address—delivering 10× faster, objective pre-bind risk scoring.',
      agentId: '#05',
      agentLabel: 'Geospatial Property UW',
      valueHighlight: '10× faster risk precision',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Loss Prevent',
      shortLabel: 'Preventable Water & Electrical Claims',
      friction: 'Routine pipe bursts and electrical short circuits account for over 40% of non-CAT residential claim payouts because insurers only intervene after water ruins floors and walls.',
      howSolved: 'Smart Property Prevention links IoT leak and electrical sensors to autonomous shut-off and contractor dispatch workflows, cutting preventable water and fire loss severity by up to 45%.',
      agentId: '#06',
      agentLabel: 'Smart Home Prevention',
      valueHighlight: '−45% water & fire loss',
      autonomy: 'L4'
    },
    {
      step: 3,
      stage: 'Accumulation',
      shortLabel: 'Blind Regional CAT Concentration',
      friction: 'Underwriting teams struggle to monitor real-time aggregate exposure inside flood basins and coastal cyclone corridors across fragmented property systems.',
      howSolved: 'The Policy Intelligence Layer maintains a live BigQuery GIS exposure heatmap across every active parcel, automatically alerting the CUO when pincode concentration nears reinsurance thresholds.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: 'Live GIS CAT portfolio view',
      autonomy: 'L2–L3'
    },
    {
      step: 4,
      stage: 'New Niches',
      shortLabel: 'Unserved Homestay & Short-Term Hosts',
      friction: 'India’s booming vacation-rental and homestay economy cannot be profitably underwritten on slow annual residential policies.',
      howSolved: 'Sharing-Economy Host Infrastructure embeds dynamic per-booking underwriting directly into OTA platforms, capturing profitable niche volume with zero manual underwriting overhead.',
      agentId: '#07',
      agentLabel: 'Sharing-Economy Host',
      valueHighlight: 'Automated per-stay growth',
      autonomy: 'L4'
    },
    {
      step: 5,
      stage: 'Agile Product',
      shortLabel: '9-Month Peril Endorsement Launches',
      friction: 'Adjusting sub-limits, parametric monsoon add-ons, or mitigation discounts takes quarters of legacy mainframe IT work.',
      howSolved: 'The Action-Ready Product Core enables actuaries to deploy modular geospatial and IoT-discount endorsements in weeks through clean APIs.',
      agentId: 'E1',
      agentLabel: 'Action-Ready Product Core',
      valueHighlight: 'Weeks-to-market perils',
      autonomy: 'L4'
    }
  ],

  'property-cxo-2': [
    {
      step: 1,
      stage: 'Zero Forms',
      shortLabel: '40-Question Home Quote Abandonment',
      friction: 'Over 60% of online home-insurance shoppers abandon lengthy questionnaires asking technical questions about square footage, wiring age, and rebuild cost.',
      howSolved: 'Geospatial Property UW pre-fills 90% of property details from a single street address and explains replacement-cost coverage cleanly in plain language, doubling digital quote completion.',
      agentId: '#05',
      agentLabel: 'Geospatial Property UW',
      valueHighlight: '2× quote completion rate',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'CAT Surge',
      shortLabel: 'Contact Center Collapse During Floods',
      friction: 'When a cyclone or urban cloudburst hits, inbound call volumes jump 20× overnight—leaving displaced families on hold for hours during the worst night of their lives.',
      howSolved: 'The CAT Surge Hospitality Engine scales multilingual Gemini Live voice elastically, proactively messages families inside affected flood polygons, and guarantees zero queue collapse.',
      agentId: '#08',
      agentLabel: 'Household & CAT Surge',
      valueHighlight: 'Zero CAT queue collapse',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: '95/5 Care',
      shortLabel: 'Cold Claim Numbers Instead of Shelter',
      friction: 'Families standing in ankle-deep water receive an automated claim reference SMS and wait 14 days for an adjuster check instead of immediate shelter and cash.',
      howSolved: 'The CAT engine verifies address-in-polygon instantly, books a nearby safe hotel room, pushes an immediate ₹25,000 UPI relief stipend, and connects distressed households to a dedicated human Dreamweaver Controller.',
      agentId: '#08',
      agentLabel: 'Household & CAT Surge',
      valueHighlight: 'Instant hotel + UPI relief',
      autonomy: 'L3–L4'
    },
    {
      step: 4,
      stage: 'Prevent Touch',
      shortLabel: 'Zero Brand Touch Between Renewals',
      friction: 'Homeowners only think of their insurer once a year when the renewal bill arrives, making home insurance feel like a grudge purchase.',
      howSolved: 'Proactive monsoon readiness alerts, smart leak warnings, and insured maintenance checkups turn the insurer into a year-round household protector.',
      agentId: '#06',
      agentLabel: 'Smart Home Prevention',
      valueHighlight: '+32 pts household NPS',
      autonomy: 'L4'
    },
    {
      step: 5,
      stage: 'Bundle NRR',
      shortLabel: 'Siloed Home, Auto & Valuables Views',
      friction: 'Families holding home, car, and health cover with the same insurer are treated like strangers across separate portals with zero loyalty recognition.',
      howSolved: 'The Open Policy Intelligence Layer unifies every household asset into one Customer 360 super-app experience, lifting multi-line household Net Revenue Retention by 25%.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: '+25% household NRR',
      autonomy: 'L2–L3'
    }
  ],

  'property-cx-1': [
    {
      step: 1,
      stage: 'Easy Quote',
      shortLabel: '40-Question Property Application Fatigue',
      friction: 'A busy family buying home cover doesn’t know their exact carpet-vs-built-up rebuild rate or roof material, and fears accidental underinsurance penalties later.',
      howSolved: 'Entering just their apartment or house address lets Geospatial Property UW inspect roof/location risk automatically and recommend an inflation-protected sum insured in 60 seconds.',
      agentId: '#05',
      agentLabel: 'Geospatial Property UW',
      valueHighlight: '60-sec pre-filled bind',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Leak Guard',
      shortLabel: 'Hidden Pipe Burst While Traveling',
      friction: 'A slow under-sink pipe leak starts while the family is away on vacation, ruining wooden flooring, furniture, and neighbor ceilings before anyone notices.',
      howSolved: 'Smart Home Prevention detects abnormal continuous water flow, alerts the homeowner on WhatsApp, shuts the smart valve with 1-click approval, and dispatches a vetted plumber before damage spreads.',
      agentId: '#06',
      agentLabel: 'Smart Home Prevention',
      valueHighlight: 'Disaster stopped early',
      autonomy: 'L4'
    },
    {
      step: 3,
      stage: 'Storm Alert',
      shortLabel: 'Blindsided by Urban Flood & Cyclone',
      friction: 'Severe monsoon warnings arrive without actionable help, leaving homeowners unsure how to document valuables or protect ground-floor appliances.',
      howSolved: 'The Household Super-App pushes hyper-local flood alerts 24 hours ahead and guides a 2-minute smartphone video inventory of rooms and appliances so proof of contents is effortlessly pre-logged.',
      agentId: '#08',
      agentLabel: 'Household & CAT Surge',
      valueHighlight: 'Proactive 2-min inventory',
      autonomy: 'L3–L4'
    },
    {
      step: 4,
      stage: 'CAT Relief',
      shortLabel: 'Stranded Without Shelter After Flood',
      friction: 'Water enters the ground floor overnight; helplines are jammed and the family has to pay out of pocket for a hotel while waiting days for an inspection.',
      howSolved: 'The family speaks in their own language on Gemini Live; the agent verifies their address inside the official flood zone, books a nearby hotel automatically, and pushes instant UPI emergency funds.',
      agentId: '#08',
      agentLabel: 'Household & CAT Surge',
      valueHighlight: 'Hotel + UPI in minutes',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Restore Home',
      shortLabel: 'Chasing Contractors & Repair Bills',
      friction: 'After the water recedes, homeowners struggle to find trustworthy drying/electrical contractors and reconcile dozens of manual repair estimates.',
      howSolved: 'The Omnichannel Fabric dispatches pre-vetted restoration partners, tracks repair milestones on WhatsApp, and settles verified invoices directly without reimbursement hassle.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: 'Managed cashless restore',
      autonomy: 'L3–L4'
    }
  ],

  'property-cx-2': [
    {
      step: 1,
      stage: 'OTA Connect',
      shortLabel: 'Standard Home Policies Exclude Guests',
      friction: 'A vacation-villa or homestay host discovers too late that regular home insurance voids claims whenever paying short-term guests occupy the property.',
      howSolved: 'StaySure Host Infrastructure connects directly to the host’s OTA calendar via API, automatically toggling commercial-grade host protection on for every confirmed guest booking.',
      agentId: '#07',
      agentLabel: 'Sharing-Economy Host',
      valueHighlight: 'Zero-gap per-stay cover',
      autonomy: 'L4'
    },
    {
      step: 2,
      stage: 'Baseline Scan',
      shortLabel: 'Disputes Over Pre-Existing Wear vs. Damage',
      friction: 'Proving that a shattered glass dining table or damaged AC unit happened during a specific guest stay takes tedious emails and often fails without timestamped proof.',
      howSolved: 'The host captures quick baseline room snapshots once; Gemini Vision stores an indexed furnishing profile automatically for instant before-and-after comparison.',
      agentId: '#07',
      agentLabel: 'Sharing-Economy Host',
      valueHighlight: 'AI furnishing baseline',
      autonomy: 'L4'
    },
    {
      step: 3,
      stage: 'Remote Guard',
      shortLabel: 'Unmonitored Leak or Power Fault Between Stays',
      friction: 'Empty vacation homes between guest check-outs are vulnerable to unnoticed geyser leaks, left-on AC units, or monsoon seepage.',
      howSolved: 'Smart Home Prevention monitors remote water and electrical sensors continuously and dispatches local maintenance crews before the next guest arrives.',
      agentId: '#06',
      agentLabel: 'Smart Home Prevention',
      valueHighlight: 'Protected remote property',
      autonomy: 'L4'
    },
    {
      step: 4,
      stage: 'Checkout Claim',
      shortLabel: 'Slow Deposit & Furnishing Damage Payouts',
      friction: 'Waiting 2 weeks for an insurer to approve a ₹14,000 broken appliance claim forces the host to cancel upcoming bookings and lose peak-weekend revenue.',
      howSolved: 'The host uploads checkout damage photos in the app; Gemini Vision compares them against baseline room photos, verifies replacement cost, and pushes instant UPI payout in under 10 minutes.',
      agentId: '#07',
      agentLabel: 'Sharing-Economy Host',
      valueHighlight: '<10m micro-damage payout',
      autonomy: 'L4'
    },
    {
      step: 5,
      stage: 'Weather Cover',
      shortLabel: 'Monsoon Cancellation Revenue Shock',
      friction: 'Sudden red-alert cloudbursts or highway landslides wipe out weekend bookings with zero income protection for small homestay owners.',
      howSolved: 'Parametric weather triggers linked to IMD rainfall alerts automatically disburse instant host-interruption payouts via UPI whenever severe weather shuts down access.',
      agentId: '#23',
      agentLabel: 'Zero-Claim Parametric',
      valueHighlight: 'Auto monsoon income cover',
      autonomy: 'L4–L5'
    }
  ],

  'property-ex-1': [
    {
      step: 1,
      stage: 'Surge Prep',
      shortLabel: 'Blindsided by Catastrophe Claim Spikes',
      friction: 'CAT claims leaders only discover how many policyholders live inside a storm’s path after thousands of panicked calls flood the helpline.',
      howSolved: 'Google Maps weather/flood polygons automatically intersect with active Customer 360 addresses 24 hours ahead, pre-staging hotel blocks, contractors, and surge capacity before landfall.',
      agentId: '#08',
      agentLabel: 'Household & CAT Surge',
      valueHighlight: '24-hr pre-landfall staging',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'AI Triage',
      shortLabel: 'Drowning in Minor Fence & Roof Claims',
      friction: 'During a cyclone, senior CAT adjusters get buried under thousands of routine minor claims, starving families who suffered total structural loss of human attention.',
      howSolved: 'Multilingual Gemini Live handles 95% of routine intake, photo capture, and emergency stipends autonomously—triaging severe, elderly, and total-loss households straight to human Controllers.',
      agentId: '#08',
      agentLabel: 'Household & CAT Surge',
      valueHighlight: '95% surge auto-triaged',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Aerial Assess',
      shortLabel: 'Inaccessible Flooded Neighborhoods',
      friction: 'Field adjusters cannot drive into waterlogged or cyclone-blocked areas for days, freezing damage estimates and restoration approvals.',
      howSolved: 'Post-event satellite/aerial imagery is compared automatically against pre-event baselines by Geospatial Vision to verify roof and flood-line damage remotely on Day 1.',
      agentId: '#05',
      agentLabel: 'Geospatial Property UW',
      valueHighlight: 'Day-1 remote aerial triage',
      autonomy: 'L3–L4'
    },
    {
      step: 4,
      stage: 'Human VIP',
      shortLabel: 'No Context When Distressed Families Escalate',
      friction: 'When an overwhelmed homeowner reaches a human specialist, they must repeat their story and re-upload photos all over again.',
      howSolved: 'Agent Assist pops up a 1-screen empathy dossier showing family members, already-booked hotel, advance stipend paid, and aerial damage photos so the Controller leads with immediate warmth.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: '95/5 Dreamweaver handoff',
      autonomy: 'L3–L4'
    },
    {
      step: 5,
      stage: 'Fraud Guard',
      shortLabel: 'Opportunistic Post-Storm Repair Inflation',
      friction: 'Unscrupulous contractors inflate post-CAT repair scopes by 40% during surge chaos when manual audit bandwidth disappears.',
      howSolved: 'Automated photo-to-scope benchmarking flags anomalous contractor quotes silently for targeted review without slowing down genuine family payouts.',
      agentId: '#04',
      agentLabel: 'Voice Trust & SIU Guard',
      valueHighlight: 'Clean surge cost control',
      autonomy: 'L3'
    }
  ],

  'property-ex-2': [
    {
      step: 1,
      stage: 'Aerial Inspect',
      shortLabel: 'Slow Physical Pre-Bind Site Surveys',
      friction: 'Scheduling physical inspectors for residential complexes and high-value villas delays binding by 10–14 days and misses rooftop deterioration.',
      howSolved: 'Geospatial Property UW pulls high-res aerial roof imagery, thermal/drainage clues, and historical flood elevation instantly inside the underwriter workbench.',
      agentId: '#05',
      agentLabel: 'Geospatial Property UW',
      valueHighlight: '10-day survey → 10 sec',
      autonomy: 'L3–L4'
    },
    {
      step: 2,
      stage: 'Mitigation',
      shortLabel: 'Binary Decline Instead of Guided Fix',
      friction: 'Borderline properties with overhanging trees or aging terrace waterproofing get flatly declined, losing winnable business and angering brokers.',
      howSolved: 'Gemini generates a visual, photo-backed mitigation checklist (e.g., trim branches + install smart water sensor) that lets the homeowner unlock instant coverage and a discount upon photo proof.',
      agentId: '#05',
      agentLabel: 'Geospatial Property UW',
      valueHighlight: '+22% bindable conversion',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Rebuild Value',
      shortLabel: 'Chronic Sum-Insured Undervaluation',
      friction: 'Rising material and labor inflation leaves older policies underinsured by 30%, causing painful average-clause deductions at claim time.',
      howSolved: 'The Policy Intelligence Layer cross-checks local construction cost indices and parcel square footage automatically at renewal, proposing accurate replacement-cost updates cleanly.',
      agentId: 'E2',
      agentLabel: 'Policy Intelligence Layer',
      valueHighlight: 'Zero underinsurance shock',
      autonomy: 'L2–L3'
    },
    {
      step: 4,
      stage: 'IoT Credits',
      shortLabel: 'Manual Sensor Discount Verification',
      friction: 'Underwriters cannot verify whether homeowners actually keep smart water shut-off valves or fire alarms active after receiving a policy discount.',
      howSolved: 'Live IoT heartbeat status streams cleanly from Smart Home Prevention, applying verified continuous prevention credits automatically at renewal.',
      agentId: '#06',
      agentLabel: 'Smart Home Prevention',
      valueHighlight: 'Verified IoT rate credits',
      autonomy: 'L4'
    },
    {
      step: 5,
      stage: 'Renewal Re-UW',
      shortLabel: 'Blind Annual Book Renewals',
      friction: 'Underwriters renew thousands of properties blindly without spotting newly built basements, roof wear, or updated urban flood zones.',
      howSolved: 'Automated annual geospatial change-detection flags only the 6% of properties with material physical changes for targeted human review.',
      agentId: '#05',
      agentLabel: 'Geospatial Property UW',
      valueHighlight: '94% clean auto-renewal',
      autonomy: 'L3–L4'
    }
  ],

  'property-px-1': [
    {
      step: 1,
      stage: 'Auto Dispatch',
      shortLabel: 'Chaotic Phone-Tree Emergency Dispatch',
      friction: 'Plumbing, electrical, and flood-mitigation contractors receive fragmented phone calls without addresses, damage photos, or coverage confirmation.',
      howSolved: 'IoT leak sensors and CAT surge agents dispatch structured MCP work orders directly to the nearest vetted contractor with GPS pin, homeowner consent, and pre-approved diagnostic scope.',
      agentId: '#06',
      agentLabel: 'Smart Home Prevention',
      valueHighlight: 'Instant pre-scoped jobs',
      autonomy: 'L4'
    },
    {
      step: 2,
      stage: 'Scope Verify',
      shortLabel: 'Multi-Day Repair Estimate Sign-Off Wait',
      friction: 'Crews stand idle on-site for 48 hours waiting for an insurer desk adjuster to approve drywall, flooring, or electrical panel replacement quotes.',
      howSolved: 'Contractors capture a 30-second site walkaround video; Gemini Vision maps damaged square footage against regional rate cards and issues immediate bounded work authorization.',
      agentId: '#08',
      agentLabel: 'Household & CAT Surge',
      valueHighlight: 'Same-hour scope approval',
      autonomy: 'L3–L4'
    },
    {
      step: 3,
      stage: 'Live ETA',
      shortLabel: 'Missed Homeowner Appointments',
      friction: 'Displaced or stressed homeowners miss contractor arrival windows due to disconnected SMS/call coordination.',
      howSolved: 'The Omnichannel Claims Fabric syncs live technician ETA, crew ID verification, and daily drying/repair photo progress straight to the homeowner’s WhatsApp.',
      agentId: 'E3',
      agentLabel: 'Omnichannel Claims Fabric',
      valueHighlight: 'Zero missed site visits',
      autonomy: 'L3–L4'
    },
    {
      step: 4,
      stage: 'Quality Proof',
      shortLabel: 'Paper Sign-Offs & Completion Disputes',
      friction: 'Missing paper completion certificates delay invoice acceptance and create disputes over whether moisture levels fully dried.',
      howSolved: 'Post-repair photos and moisture-meter readings are validated automatically by Gemini Vision alongside 1-tap homeowner digital sign-off.',
      agentId: '#06',
      agentLabel: 'Smart Home Prevention',
      valueHighlight: 'Digital visual sign-off',
      autonomy: 'L4'
    },
    {
      step: 5,
      stage: 'Rapid Pay',
      shortLabel: '45-Day Contractor Invoice Payment Lag',
      friction: 'Small restoration partners refuse priority CAT callouts because insurer invoice payouts take 45–60 days.',
      howSolved: 'Once visual completion QA passes, the Action-Ready Product Core triggers instant API invoice settlement in 24 hours—locking in top-tier contractor loyalty during major storms.',
      agentId: 'E1',
      agentLabel: 'Action-Ready Product Core',
      valueHighlight: '24-hr contractor payout',
      autonomy: 'L4'
    }
  ]
};
