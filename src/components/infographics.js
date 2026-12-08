// GM3 Expressive Interactive Visual Infographics (100% Unified GM3E Palette)

export function renderParadigmInfographicSvg() {
  return `
    <div class="infographic-frame">
      <div class="infographic-caption-row">
        <span class="infographic-label">EXECUTIVE VISUAL MODEL · VALUE INFLECTION &amp; EARNED GROWTH</span>
        <span class="m3-chip-static gm3e-chip-iris">Customer Equity Architecture</span>
      </div>
      <div class="paradigm-infographic-grid">
        <div class="infographic-panel">
          <div class="infographic-panel-title">From Cost-Center Deflection to Autonomous Intent</div>
          <svg viewBox="0 0 540 206" class="m3-svg-diagram" role="img" aria-label="CX 1.0 to 3.0 Value Curve">
            <defs>
              <linearGradient id="cxCurveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#EA580C"/>
                <stop offset="48%" stop-color="#5B4CC4"/>
                <stop offset="100%" stop-color="#1473F2"/>
              </linearGradient>
              <linearGradient id="cxAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#1473F2" stop-opacity="0.22"/>
                <stop offset="100%" stop-color="#1473F2" stop-opacity="0.01"/>
              </linearGradient>
            </defs>
            <line x1="42" y1="168" x2="515" y2="168" stroke="var(--md-sys-color-outline-variant)" stroke-width="1.2"/>
            <line x1="42" y1="20" x2="42" y2="168" stroke="var(--md-sys-color-outline-variant)" stroke-width="1.2"/>
            <text x="16" y="96" fill="var(--md-sys-color-on-surface-variant)" font-size="10" font-family="var(--font-mono)" transform="rotate(-90 16 96)" text-anchor="middle">CUSTOMER EQUITY</text>
            <path d="M 65 150 C 155 148, 210 128, 278 114 C 350 100, 415 50, 488 32 L 488 168 L 65 168 Z" fill="url(#cxAreaGrad)"/>
            <path d="M 65 150 C 155 148, 210 128, 278 114 C 350 100, 415 50, 488 32" fill="none" stroke="url(#cxCurveGrad)" stroke-width="4" stroke-linecap="round"/>
            <path d="M 65 150 C 155 148, 210 128, 278 114 C 350 100, 415 50, 488 32" fill="none" stroke="#FFFFFF" stroke-width="2" class="sine-flow-dash" opacity="0.8"/>
            <circle cx="88" cy="148" r="8" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--gm3e-coral-accent)" stroke-width="3"/>
            <text x="88" y="186" text-anchor="middle" fill="var(--md-sys-color-on-surface)" font-size="11" font-weight="700" font-family="var(--font-mono)">CX 1.0</text>
            <text x="88" y="130" text-anchor="middle" fill="var(--md-sys-color-on-surface-variant)" font-size="10">IVR &amp; AHT</text>
            <circle cx="272" cy="115" r="8" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--gm3e-iris-accent)" stroke-width="3"/>
            <text x="272" y="186" text-anchor="middle" fill="var(--md-sys-color-on-surface)" font-size="11" font-weight="700" font-family="var(--font-mono)">CX 2.0</text>
            <text x="272" y="96" text-anchor="middle" fill="var(--md-sys-color-on-surface-variant)" font-size="10">Deflection Wall</text>
            <circle cx="476" cy="35" r="15" fill="var(--gm3e-cobalt-accent)" class="sine-node-pulse"/>
            <circle cx="476" cy="35" r="9" fill="var(--gm3e-cobalt-accent)" stroke="#FFFFFF" stroke-width="2.5"/>
            <text x="476" y="186" text-anchor="middle" fill="var(--md-sys-color-primary)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">CX 3.0</text>
            <text x="434" y="22" text-anchor="middle" fill="var(--md-sys-color-primary)" font-size="10.5" font-weight="800">Autonomous Intent</text>
          </svg>
        </div>

        <div class="infographic-panel">
          <div class="infographic-panel-title">CFO Lens: Bought Growth (Leaky) vs. Earned Growth (EGR)</div>
          <svg viewBox="0 0 460 206" class="m3-svg-diagram" role="img" aria-label="Bought Growth vs Earned Growth comparison">
            <text x="12" y="32" fill="var(--md-sys-color-on-surface)" font-size="12" font-weight="700">Legacy Carrier (“Bought Growth” · EGR −10%)</text>
            <rect x="12" y="44" width="160" height="28" rx="8" fill="var(--md-sys-color-surface-container-highest)"/>
            <text x="92" y="62" text-anchor="middle" fill="var(--md-sys-color-on-surface)" font-size="11" font-weight="700">Base 100%</text>
            <rect x="178" y="44" width="90" height="28" rx="8" fill="#D91E63"/>
            <text x="223" y="62" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">−40% Churn</text>
            <rect x="274" y="44" width="168" height="28" rx="8" fill="#EA580C"/>
            <text x="358" y="62" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">+70% Paid CAC</text>
            <line x1="12" y1="94" x2="444" y2="94" stroke="var(--md-sys-color-outline-variant)" stroke-dasharray="4 4"/>
            <text x="12" y="120" fill="var(--md-sys-color-primary)" font-size="12" font-weight="800">CX 3.0 Carrier (“Earned Growth” · EGR +30%)</text>
            <rect x="12" y="132" width="248" height="30" rx="8" fill="#1473F2"/>
            <text x="136" y="151" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="700">115% NRR (Retention &amp; Cross-Sell)</text>
            <rect x="266" y="132" width="176" height="30" rx="8" fill="#0D9488"/>
            <text x="354" y="151" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="700">+15% Organic Advocacy</text>
            <text x="12" y="188" fill="var(--md-sys-color-on-surface-variant)" font-size="11" font-family="var(--font-mono)">Same +30% topline — radically higher margin &amp; persistency.</text>
          </svg>
        </div>
      </div>
    </div>
  `;
}

// INTERACTIVE AGENTIC CX MATURITY CURVE (GM3 Expressive Chromatic Progression)
export function renderAgenticMaturitySvg(activeIdx, stages) {
  const xs = [95, 275, 455, 635, 815, 995];
  const ys = [220, 192, 160, 120, 82, 46];
  const cols = ['#64748B', '#0284C7', '#1473F2', '#0D9488', '#5B4CC4', '#005AC4'];
  const curve = `M ${xs[0]} ${ys[0]} C 160 ${ys[0]}, 210 ${ys[1]}, ${xs[1]} ${ys[1]} C 340 ${ys[1]}, 390 ${ys[2]}, ${xs[2]} ${ys[2]} C 520 ${ys[2]}, 570 ${ys[3]}, ${xs[3]} ${ys[3]} C 700 ${ys[3]}, 750 ${ys[4]}, ${xs[4]} ${ys[4]} C 880 ${ys[4]}, 930 ${ys[5]}, ${xs[5]} ${ys[5]}`;
  const area = `${curve} L ${xs[5]} 248 L ${xs[0]} 248 Z`;

  return `
    <svg viewBox="0 0 1090 266" class="m3-svg-diagram" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CX Maturity in the Age of Agentic AI from L0 to L5">
      <defs>
        <linearGradient id="matCurveGrad" x1="95" y1="0" x2="995" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#64748B"/>
          <stop offset="34%" stop-color="#1473F2"/>
          <stop offset="68%" stop-color="#0D9488"/>
          <stop offset="100%" stop-color="#5B4CC4"/>
        </linearGradient>
        <linearGradient id="matAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1473F2" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#1473F2" stop-opacity="0.01"/>
        </linearGradient>
      </defs>

      ${[58, 110, 162, 214].map((y) => `<line x1="36" y1="${y}" x2="1058" y2="${y}" stroke="var(--md-sys-color-outline-variant)" stroke-opacity="0.45" stroke-dasharray="3 5"/>`).join('')}

      <!-- 2026 Enterprise Sweet Spot Highlight Band (L3-L4 GM3E Teal) -->
      <rect x="554" y="16" width="342" height="236" rx="16" fill="var(--gm3e-teal-bg)" fill-opacity="0.72" stroke="var(--gm3e-teal-accent)" stroke-width="1.4" stroke-dasharray="5 4"/>
      <rect x="614" y="6" width="222" height="22" rx="999" fill="var(--gm3e-teal-accent)"/>
      <text x="725" y="20.5" text-anchor="middle" fill="#FFFFFF" font-family="var(--font-mono)" font-size="9.5" font-weight="800">2026 ENTERPRISE SWEET SPOT (L3–L4)</text>

      <text x="36" y="24" fill="var(--md-sys-color-on-surface-variant)" font-family="var(--font-mono)" font-size="9.5" font-weight="700">AUTONOMOUS AGENCY &amp; EARNED GROWTH ↑</text>
      <text x="36" y="258" fill="var(--md-sys-color-on-surface-variant)" font-family="var(--font-mono)" font-size="9.5" font-weight="700">REACTIVE DEFLECTION → PROACTIVE ORCHESTRATION → SELF-HEALING ECOSYSTEM →</text>

      <path d="${area}" fill="url(#matAreaGrad)"/>
      <path d="${curve}" stroke="url(#matCurveGrad)" stroke-width="4" stroke-linecap="round"/>
      <path d="${curve}" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="1.6" stroke-linecap="round" class="sine-flow-dash"/>

      ${stages
        .map((st, i) => {
          const x = xs[i];
          const y = ys[i];
          const col = cols[i];
          const isAct = i === activeIdx;
          const labelY = i === 5 ? y + 20 : y - 50;
          return `
            <g class="mat-svg-node" data-mat-idx="${i}" style="cursor:pointer;">
              <line x1="${x}" y1="${y + 12}" x2="${x}" y2="238" stroke="${isAct ? col : 'var(--md-sys-color-outline-variant)'}" stroke-dasharray="${isAct ? 'none' : '2 4'}" stroke-width="${isAct ? 2 : 1}"/>
              <circle cx="${x}" cy="${y}" r="${isAct ? 22 : 15}" fill="${col}" opacity="${isAct ? 0.28 : 0.14}" class="${isAct ? 'sine-node-pulse' : ''}"/>
              <circle cx="${x}" cy="${y}" r="${isAct ? 12.5 : 10}" fill="${col}" stroke="var(--md-sys-color-surface-container-lowest)" stroke-width="2.5"/>
              <text x="${x}" y="${y + 3.5}" text-anchor="middle" fill="#FFFFFF" font-family="var(--font-mono)" font-size="9" font-weight="800">${st.lv}</text>

              <rect x="${x - 76}" y="${labelY}" width="152" height="36" rx="12"
                fill="var(--md-sys-color-surface-container-lowest)"
                stroke="${isAct ? col : 'var(--md-sys-color-outline-variant)'}" stroke-width="${isAct ? 2 : 1}"/>
              <text x="${x}" y="${labelY + 14}" text-anchor="middle" fill="${col}" font-family="var(--font-mono)" font-size="8.8" font-weight="700">${st.stage.toUpperCase()} · ${st.lv}</text>
              <text x="${x}" y="${labelY + 28}" text-anchor="middle" fill="var(--md-sys-color-on-surface)" font-family="var(--font-display)" font-size="11.5" font-weight="700">“${st.mantra}”</text>
            </g>
          `;
        })
        .join('')}
    </svg>
  `;
}

// ANIMATED 6-LAYER FIRST-PARTY GOOGLE CLOUD AI STACK (GM3E Aurora Glass Slabs)
export function renderAnimated6LayerStackSvg(activeLayer, layers) {
  return `
    <svg viewBox="0 0 680 356" class="m3-svg-diagram" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Google Cloud 6-Layer First-Party AI Stack">
      <defs>
        <radialGradient id="stackCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#1473F2" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#1473F2" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="slabActiveGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1473F2"/>
          <stop offset="55%" stop-color="#5B4CC4"/>
          <stop offset="100%" stop-color="#0D9488"/>
        </linearGradient>
      </defs>

      <ellipse cx="145" cy="180" rx="122" ry="152" fill="url(#stackCoreGlow)"/>
      <line x1="145" y1="36" x2="145" y2="318" stroke="var(--gm3e-cobalt-accent)" stroke-opacity="0.38" stroke-width="2" class="sine-flow-dash"/>

      ${layers
        .map((L, i) => {
          const y = 20 + i * 52;
          const isAct = i === activeLayer;
          return `
            <g class="g-stack-layer" data-glayer="${i}" style="cursor:pointer;">
              <g style="animation:floatSlab ${2.8 + i * 0.18}s ease-in-out infinite alternate;">
                <polygon points="36,${y + 22} 145,${y} 254,${y + 22} 145,${y + 44}"
                  fill="${isAct ? 'url(#slabActiveGrad)' : 'var(--md-sys-color-surface-container-lowest)'}"
                  stroke="${isAct ? '#AEC6FF' : L.col}" stroke-width="${isAct ? 2.2 : 1.5}" fill-opacity="0.96"/>
                <polygon points="36,${y + 22} 145,${y + 44} 145,${y + 51} 36,${y + 29}"
                  fill="${L.col}" fill-opacity="${isAct ? 0.85 : 0.42}"/>
                <polygon points="254,${y + 22} 145,${y + 44} 145,${y + 51} 254,${y + 29}"
                  fill="${L.col}" fill-opacity="${isAct ? 0.62 : 0.25}"/>
                <circle cx="145" cy="${y + 22}" r="${isAct ? 5.5 : 4}" fill="${isAct ? '#FFFFFF' : L.col}"/>
              </g>

              <line x1="258" y1="${y + 22}" x2="292" y2="${y + 22}"
                stroke="${isAct ? L.col : 'var(--md-sys-color-outline-variant)'}" stroke-width="${isAct ? 2.2 : 1.2}"
                stroke-dasharray="${isAct ? 'none' : '3 3'}"/>

              <rect x="296" y="${y + 1}" width="372" height="42" rx="14"
                fill="${isAct ? 'var(--gm3e-cobalt-bg)' : 'var(--md-sys-color-surface-container-lowest)'}"
                stroke="${isAct ? L.col : 'var(--md-sys-color-outline-variant)'}" stroke-width="${isAct ? 1.8 : 1}"/>
              <rect x="296" y="${y + 9}" width="4" height="26" rx="2" fill="${L.col}"/>
              <text x="312" y="${y + 18}" fill="${isAct ? 'var(--gm3e-cobalt-fg)' : 'var(--md-sys-color-on-surface)'}" font-family="var(--font-display)" font-size="13.2" font-weight="700">${L.title}</text>
              <text x="312" y="${y + 34}" fill="${isAct ? 'var(--gm3e-cobalt-fg)' : 'var(--md-sys-color-on-surface-variant)'}" font-family="var(--font-body)" font-size="10.8" opacity="${isAct ? 0.88 : 1}">${L.sub}</text>
            </g>
          `;
        })
        .join('')}
    </svg>
  `;
}

// Animated Data Infographics inside the 3 Insurance-Native Truth Modals (100% GM3 Expressive)
export function renderTruthInfographic(truthId) {
  if (truthId === 'adversarial') {
    return `
      <svg viewBox="0 0 760 205" class="m3-svg-diagram" role="img" aria-label="95% Honest Fast-Track vs 5% Silent SIU">
        <rect x="14" y="54" width="160" height="94" rx="18" fill="var(--gm3e-sky-bg)" stroke="var(--gm3e-sky-border)" stroke-width="1.2"/>
        <text x="94" y="88" text-anchor="middle" fill="var(--md-sys-color-on-surface)" font-size="14" font-weight="800">100% Claims</text>
        <text x="94" y="109" text-anchor="middle" fill="var(--md-sys-color-on-surface-variant)" font-size="11">Voice · Video · Bills</text>
        <text x="94" y="130" text-anchor="middle" fill="var(--gm3e-sky-fg)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">&lt;2s Silent Verify</text>

        <path d="M 174 88 C 242 88, 254 52, 326 52" fill="none" stroke="var(--gm3e-teal-accent)" stroke-width="4" stroke-linecap="round"/>
        <path d="M 174 88 C 242 88, 254 52, 326 52" fill="none" stroke="#FFFFFF" stroke-width="2" class="sine-flow-dash"/>
        <path d="M 174 114 C 242 114, 254 152, 326 152" fill="none" stroke="var(--gm3e-coral-accent)" stroke-width="2.5" stroke-dasharray="6 5"/>

        <rect x="326" y="14" width="420" height="78" rx="18" fill="var(--gm3e-teal-bg)" stroke="var(--gm3e-teal-border)" stroke-width="1.2"/>
        <text x="348" y="42" fill="var(--gm3e-teal-fg)" font-size="14.5" font-weight="800">95% Honest Policyholders → Instant Green Lane</text>
        <text x="348" y="63" fill="var(--md-sys-color-on-surface-variant)" font-size="12">Acoustic trust + pixel liveness + NHCX/VIN match verified silently.</text>
        <text x="348" y="81" fill="var(--gm3e-teal-fg)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">OUTCOME: &lt;15m Motor / &lt;60m Health · −35% LAE</text>

        <rect x="326" y="110" width="420" height="78" rx="18" fill="var(--gm3e-coral-bg)" stroke="var(--gm3e-coral-border)" stroke-width="1.2"/>
        <text x="348" y="138" fill="var(--gm3e-coral-fg)" font-size="14.5" font-weight="800">5% Synthetic / Anomaly Tail → Silent SIU Brief</text>
        <text x="348" y="159" fill="var(--md-sys-color-on-surface-variant)" font-size="12">Deepfake bill edits &amp; syndicate rings routed to specialists without accusing.</text>
        <text x="348" y="177" fill="var(--gm3e-coral-fg)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">OUTCOME: Zero Auto-Accusations · Protects Risk Pool</text>
      </svg>
    `;
  }

  if (truthId === 'boundary') {
    return `
      <svg viewBox="0 0 760 225" class="m3-svg-diagram" role="img" aria-label="Autonomy Boundary Matrix">
        <rect x="54" y="12" width="336" height="90" rx="18" fill="var(--gm3e-coral-bg)" stroke="var(--gm3e-coral-border)" stroke-width="1.2"/>
        <rect x="404" y="12" width="342" height="90" rx="18" fill="var(--gm3e-iris-bg)" stroke="var(--gm3e-iris-border)" stroke-width="1.2"/>
        <rect x="54" y="114" width="336" height="90" rx="18" fill="var(--gm3e-teal-bg)" stroke="var(--gm3e-teal-border)" stroke-width="1.2"/>
        <rect x="404" y="114" width="342" height="90" rx="18" fill="var(--gm3e-sky-bg)" stroke="var(--gm3e-sky-border)" stroke-width="1.2"/>

        <text x="22" y="108" fill="var(--md-sys-color-on-surface-variant)" font-size="10.5" font-weight="800" font-family="var(--font-mono)" transform="rotate(-90 22 108)" text-anchor="middle">EMOTIONAL STAKES ↑</text>
        <text x="400" y="220" fill="var(--md-sys-color-on-surface-variant)" font-size="10.5" font-weight="800" font-family="var(--font-mono)" text-anchor="middle">PROCESS COMPLEXITY →</text>

        <text x="74" y="40" fill="var(--gm3e-coral-fg)" font-size="13.5" font-weight="800">Human Empathy First (Branch C)</text>
        <text x="74" y="61" fill="var(--md-sys-color-on-surface)" font-size="11.5">Bereavement · ICU Family Distress</text>
        <text x="74" y="82" fill="var(--gm3e-coral-fg)" font-size="10.5" font-family="var(--font-mono)">AI handles 100% docs silently; human cares</text>

        <text x="424" y="40" fill="var(--gm3e-iris-fg)" font-size="13.5" font-weight="800">95/5 Dreamweaver Hybrid (L3)</text>
        <text x="424" y="61" fill="var(--md-sys-color-on-surface)" font-size="11.5">CAT Floods · Oncology · Major Crash</text>
        <text x="424" y="82" fill="var(--gm3e-iris-fg)" font-size="10.5" font-family="var(--font-mono)">AI books hotel/tow; Controller leads care</text>

        <text x="74" y="142" fill="var(--gm3e-teal-fg)" font-size="13.5" font-weight="800">Zero-Touch Autonomous (L4–L5)</text>
        <text x="74" y="163" fill="var(--md-sys-color-on-surface)" font-size="11.5">Smart COI · Endorsements · Parametric UPI</text>
        <text x="74" y="184" fill="var(--gm3e-teal-fg)" font-size="10.5" font-family="var(--font-mono)">&lt;5 sec instant resolution · Zero queue</text>

        <text x="424" y="142" fill="var(--gm3e-sky-fg)" font-size="13.5" font-weight="800">Smart Friction HITL (Branch B)</text>
        <text x="424" y="163" fill="var(--md-sys-color-on-surface)" font-size="11.5">Commercial Quotes · Policy Changes</text>
        <text x="424" y="184" fill="var(--gm3e-sky-fg)" font-size="10.5" font-family="var(--font-mono)">AI prepares dossier; 1-click sign-off</text>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 760 205" class="m3-svg-diagram" role="img" aria-label="Tri-Persona Multiplier EX + PX = CX squared">
      <defs>
        <linearGradient id="meshGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1473F2"/>
          <stop offset="100%" stop-color="#5B4CC4"/>
        </linearGradient>
      </defs>
      <circle cx="380" cy="102" r="52" fill="url(#meshGrad)"/>
      <circle cx="380" cy="102" r="64" fill="none" stroke="var(--gm3e-cobalt-accent)" stroke-width="1.8" opacity="0.34" class="sine-node-pulse"/>
      <text x="380" y="98" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">GEMINI</text>
      <text x="380" y="114" text-anchor="middle" fill="#D8E2FF" font-size="10" font-family="var(--font-mono)">SHARED MESH</text>

      <line x1="204" y1="54" x2="328" y2="88" stroke="var(--gm3e-cobalt-accent)" stroke-width="3" class="sine-flow-dash"/>
      <line x1="204" y1="150" x2="328" y2="116" stroke="var(--gm3e-teal-accent)" stroke-width="3" class="sine-flow-dash"/>
      <line x1="556" y1="102" x2="432" y2="102" stroke="var(--gm3e-coral-accent)" stroke-width="3" class="sine-flow-dash"/>

      <rect x="18" y="16" width="186" height="76" rx="18" fill="var(--gm3e-cobalt-bg)" stroke="var(--gm3e-cobalt-border)" stroke-width="1.2"/>
      <text x="34" y="42" fill="var(--gm3e-cobalt-fg)" font-size="13" font-weight="800">CX · External</text>
      <text x="34" y="62" fill="var(--md-sys-color-on-surface)" font-size="11.5">Policyholders, Families,</text>
      <text x="34" y="78" fill="var(--md-sys-color-on-surface)" font-size="11.5">SMEs &amp; Custobots</text>

      <rect x="18" y="112" width="186" height="76" rx="18" fill="var(--gm3e-teal-bg)" stroke="var(--gm3e-teal-border)" stroke-width="1.2"/>
      <text x="34" y="138" fill="var(--gm3e-teal-fg)" font-size="13" font-weight="800">EX · Internal (+34%)</text>
      <text x="34" y="158" fill="var(--md-sys-color-on-surface)" font-size="11.5">Underwriters, Adjusters,</text>
      <text x="34" y="174" fill="var(--md-sys-color-on-surface)" font-size="11.5">UM Nurses &amp; SIU</text>

      <rect x="556" y="50" width="186" height="104" rx="18" fill="var(--gm3e-coral-bg)" stroke="var(--gm3e-coral-border)" stroke-width="1.2"/>
      <text x="572" y="76" fill="var(--gm3e-coral-fg)" font-size="13" font-weight="800">PX · Partner Seams</text>
      <text x="572" y="96" fill="var(--md-sys-color-on-surface)" font-size="11.5">Hospitals, Garages,</text>
      <text x="572" y="113" fill="var(--md-sys-color-on-surface)" font-size="11.5">Brokers &amp; Banca RMs</text>
      <text x="572" y="138" fill="var(--gm3e-coral-fg)" font-size="10.5" font-family="var(--font-mono)" font-weight="800">&gt;70% Failures Live Here</text>
    </svg>
  `;
}

export function renderShiftInfographic(shiftIdx) {
  const svgs = [
    `<svg viewBox="0 0 680 148" class="m3-svg-diagram">
      <text x="14" y="18" fill="var(--md-sys-color-on-surface)" font-size="11" font-weight="800" font-family="var(--font-mono)">ZERO-CLICK DISCOVERY COLLAPSE (PEW + RETAIL BENCHMARKS)</text>
      <rect x="14" y="32" width="420" height="26" rx="8" fill="#1473F2"/>
      <text x="26" y="49" fill="#FFFFFF" font-size="11.5" font-weight="700">Traditional SERP Clicks: 15%</text>
      <rect x="14" y="66" width="236" height="26" rx="8" fill="#5B4CC4"/>
      <text x="26" y="83" fill="#FFFFFF" font-size="11.5" font-weight="700">With AI Overviews: 8% (−47%)</text>
      <rect x="14" y="100" width="146" height="26" rx="8" fill="#EA580C"/>
      <text x="24" y="117" fill="#FFFFFF" font-size="11" font-weight="700">Corner Bot Click: &lt;1%</text>
      <rect x="458" y="32" width="208" height="94" rx="16" fill="var(--gm3e-teal-bg)" stroke="var(--gm3e-teal-border)"/>
      <text x="474" y="60" fill="var(--gm3e-teal-fg)" font-size="13" font-weight="800">CX 3.0 Fix</text>
      <text x="474" y="82" fill="var(--md-sys-color-on-surface)" font-size="11.5">Expose MCP · UCP ·</text>
      <text x="474" y="100" fill="var(--md-sys-color-on-surface)" font-size="11.5">Bima Sugam + UPI Pay</text>
    </svg>`,

    `<svg viewBox="0 0 680 142" class="m3-svg-diagram">
      <text x="14" y="18" fill="var(--md-sys-color-on-surface)" font-size="11" font-weight="800" font-family="var(--font-mono)">THE 95/5 OPERATING RATIO (AI COMPETENCE FUNDS HUMAN LUXURY)</text>
      <rect x="14" y="34" width="514" height="42" rx="12" fill="#1473F2"/>
      <text x="270" y="59" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">95% Zero-Friction Agentic Execution (Sub-Minute Resolution)</text>
      <rect x="536" y="34" width="130" height="42" rx="12" fill="#0D9488"/>
      <text x="601" y="59" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="800">5% Human VIP</text>
      <rect x="14" y="88" width="652" height="42" rx="12" fill="var(--gm3e-iris-bg)" stroke="var(--gm3e-iris-border)"/>
      <text x="28" y="113" fill="var(--gm3e-iris-fg)" font-size="12" font-weight="700">Klarna U-Turn (2024→2026): Pure bot deflection hit a quality ceiling — Gartner projects 50% rehire human VIP care.</text>
    </svg>`,

    `<svg viewBox="0 0 680 142" class="m3-svg-diagram">
      <text x="14" y="18" fill="var(--md-sys-color-on-surface)" font-size="11" font-weight="800" font-family="var(--font-mono)">EFFORT ANATOMY: EMOTIONAL STRESS VS. PHYSICAL CLICKS</text>
      <rect x="14" y="34" width="420" height="36" rx="10" fill="#EA580C"/>
      <text x="224" y="57" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="800">64.7% Emotional Stress (Repetition &amp; Channel Switches)</text>
      <rect x="442" y="34" width="224" height="36" rx="10" fill="#5B4CC4"/>
      <text x="554" y="57" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">35.3% Physical Clicks</text>
      <rect x="14" y="82" width="652" height="46" rx="12" fill="var(--gm3e-cobalt-bg)" stroke="var(--gm3e-cobalt-border)"/>
      <text x="28" y="110" fill="var(--gm3e-cobalt-fg)" font-size="12.5" font-weight="800">Channel switching triples perceived effort → Sovereign Customer 360 Memory keeps context alive everywhere.</text>
    </svg>`,

    `<svg viewBox="0 0 680 146" class="m3-svg-diagram">
      <text x="14" y="18" fill="var(--md-sys-color-on-surface)" font-size="11" font-weight="800" font-family="var(--font-mono)">MCKINSEY SURVEY CRISIS VS. 100% LIVE CALL TELEMETRY</text>
      <rect x="14" y="32" width="150" height="100" rx="16" fill="var(--gm3e-sky-bg)" stroke="var(--gm3e-sky-border)"/>
      <text x="89" y="76" text-anchor="middle" fill="var(--gm3e-sky-fg)" font-size="28" font-weight="800">93%</text>
      <text x="89" y="102" text-anchor="middle" fill="var(--md-sys-color-on-surface-variant)" font-size="11">Rely on Surveys</text>
      <rect x="178" y="32" width="150" height="100" rx="16" fill="var(--gm3e-iris-bg)" stroke="var(--gm3e-iris-border)"/>
      <text x="253" y="76" text-anchor="middle" fill="var(--gm3e-iris-fg)" font-size="28" font-weight="800">&lt;7%</text>
      <text x="253" y="102" text-anchor="middle" fill="var(--md-sys-color-on-surface-variant)" font-size="11">Respond</text>
      <rect x="342" y="32" width="150" height="100" rx="16" fill="var(--gm3e-coral-bg)" stroke="var(--gm3e-coral-border)"/>
      <text x="417" y="76" text-anchor="middle" fill="var(--gm3e-coral-fg)" font-size="28" font-weight="800">4%</text>
      <text x="417" y="102" text-anchor="middle" fill="var(--md-sys-color-on-surface-variant)" font-size="11">Prove ROI</text>
      <rect x="506" y="32" width="160" height="100" rx="16" fill="var(--gm3e-teal-bg)" stroke="var(--gm3e-teal-border)"/>
      <text x="586" y="76" text-anchor="middle" fill="var(--gm3e-teal-fg)" font-size="28" font-weight="800">100%</text>
      <text x="586" y="102" text-anchor="middle" fill="var(--gm3e-teal-fg)" font-size="11" font-weight="700">Live Call CXI</text>
    </svg>`,

    `<svg viewBox="0 0 680 148" class="m3-svg-diagram">
      <text x="14" y="18" fill="var(--md-sys-color-on-surface)" font-size="11" font-weight="800" font-family="var(--font-mono)">QJE 2025 STUDY (N=5,179): FRONTLINE AI COPILOT UPLIFT BY SKILL</text>
      <rect x="36" y="34" width="84" height="88" rx="10" fill="#1473F2"/>
      <text x="78" y="68" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="800">+34%</text>
      <text x="78" y="140" text-anchor="middle" fill="var(--md-sys-color-on-surface)" font-size="11" font-weight="700">Q1 Novice</text>
      <rect x="148" y="56" width="84" height="66" rx="10" fill="#0D9488"/>
      <text x="190" y="86" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="800">+25%</text>
      <text x="190" y="140" text-anchor="middle" fill="var(--md-sys-color-on-surface-variant)" font-size="11">Q2</text>
      <rect x="260" y="82" width="84" height="40" rx="10" fill="#5B4CC4"/>
      <text x="302" y="106" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">+15%</text>
      <text x="302" y="140" text-anchor="middle" fill="var(--md-sys-color-on-surface-variant)" font-size="11">Q3</text>
      <rect x="372" y="100" width="84" height="22" rx="6" fill="#64748B"/>
      <text x="414" y="115" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">+7%</text>
      <text x="414" y="140" text-anchor="middle" fill="var(--md-sys-color-on-surface-variant)" font-size="11">Q4</text>
      <rect x="488" y="34" width="178" height="88" rx="16" fill="var(--gm3e-cobalt-bg)" stroke="var(--gm3e-cobalt-border)"/>
      <text x="504" y="62" fill="var(--gm3e-cobalt-fg)" font-size="12.5" font-weight="800">India Proof</text>
      <text x="504" y="84" fill="var(--md-sys-color-on-surface)" font-size="11">ICICI Lombard on Gemini:</text>
      <text x="504" y="102" fill="var(--md-sys-color-on-surface)" font-size="11">Medical bills in minutes.</text>
    </svg>`,

    `<svg viewBox="0 0 680 144" class="m3-svg-diagram">
      <text x="14" y="18" fill="var(--md-sys-color-on-surface)" font-size="11" font-weight="800" font-family="var(--font-mono)">2026–2027 REGULATORY LIABILITY &amp; TRUST LANDSCAPE</text>
      <rect x="14" y="32" width="152" height="98" rx="16" fill="var(--gm3e-coral-bg)" stroke="var(--gm3e-coral-border)"/>
      <text x="28" y="58" fill="var(--gm3e-coral-fg)" font-size="12" font-weight="800">India DPDP Act</text>
      <text x="28" y="84" fill="var(--gm3e-coral-accent)" font-size="22" font-weight="800">₹250 Cr</text>
      <text x="28" y="108" fill="var(--md-sys-color-on-surface-variant)" font-size="10.5">Deadline: May 2027</text>
      <rect x="180" y="32" width="152" height="98" rx="16" fill="var(--gm3e-iris-bg)" stroke="var(--gm3e-iris-border)"/>
      <text x="194" y="58" fill="var(--gm3e-iris-fg)" font-size="12" font-weight="800">IRDAI Cashless</text>
      <text x="194" y="84" fill="var(--gm3e-iris-accent)" font-size="22" font-weight="800">1h / 3h</text>
      <text x="194" y="108" fill="var(--md-sys-color-on-surface-variant)" font-size="10.5">NHCX &amp; Mis-Sell QA</text>
      <rect x="346" y="32" width="152" height="98" rx="16" fill="var(--gm3e-cobalt-bg)" stroke="var(--gm3e-cobalt-border)"/>
      <text x="360" y="58" fill="var(--gm3e-cobalt-fg)" font-size="12" font-weight="800">CCPA Dark UX</text>
      <text x="360" y="84" fill="var(--gm3e-cobalt-accent)" font-size="22" font-weight="800">13 Banned</text>
      <text x="360" y="108" fill="var(--md-sys-color-on-surface-variant)" font-size="10.5">Zero Drip Pricing</text>
      <rect x="512" y="32" width="154" height="98" rx="16" fill="var(--gm3e-teal-bg)" stroke="var(--gm3e-teal-border)"/>
      <text x="526" y="58" fill="var(--gm3e-teal-fg)" font-size="12" font-weight="800">EU AI Act / Case</text>
      <text x="526" y="84" fill="var(--gm3e-teal-accent)" font-size="20" font-weight="800">Art. 50</text>
      <text x="526" y="108" fill="var(--md-sys-color-on-surface-variant)" font-size="10.5">Air Canada Liability</text>
    </svg>`
  ];
  return svgs[shiftIdx] || svgs[0];
}

// CLEAN PHOTO HERO HEADER FOR ALL 18 FULL-STACK CX CAPABILITIES
export function renderCapabilityShowcase(cap) {
  const heroImg = cap.image || './images/hero-intent.jpg';
  return `
    <div class="cap-visual-shell">
      <div class="cap-visual-hero compact-cap">
        <img src="${heroImg}" alt="${cap.name}" class="cap-visual-hero-img" />
        <div class="cap-visual-hero-scrim"></div>
        <div class="cap-visual-hero-overlay">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="cap-hero-pill">${cap.id}</span>
            <span class="cap-hero-pill subtle">${cap.domainLabel}</span>
          </div>
          <div class="cap-hero-summary">${cap.summary}</div>
        </div>
      </div>
    </div>
  `;
}

export function renderAgentBlueprintInfographic(agent, stopContext = null, sceneImage = null, persona = null) {
  const levels = ['L0', 'L1', 'L2', 'L3', 'L4', 'L5'];
  const activeSet = new Set(agent.autonomy.match(/L\d/g) || ['L3']);
  const toneClasses = ['loop-sky', 'loop-iris', 'loop-teal', 'loop-coral'];
  const loopSteps = Array.isArray(agent.loop) && agent.loop.length === 4 ? agent.loop : [];

  const problemHeading = stopContext ? 'WHAT PROBLEM IT SOLVES (THE FRICTION)' : 'WHAT PROBLEM IT SOLVES';
  const problemCopy = stopContext ? stopContext.friction : agent.problem;
  const solutionHeading = stopContext ? `HOW GEMINI SOLVES IT (${agent.id} · ${agent.name})` : `HOW GEMINI SOLVES IT (${agent.id})`;
  const solutionCopy = stopContext && stopContext.howSolved ? stopContext.howSolved : agent.impact;
  const outcomeMetric = stopContext ? stopContext.valueHighlight : agent.lever;

  return `
    <div class="agent-infographic-box gm3e-blueprint">
      ${
        sceneImage
          ? `
        <div class="scene-banner-grid gm3e-scene-banner">
          <img src="${sceneImage}" alt="${stopContext ? stopContext.shortLabel : agent.name}" class="scene-banner-img" />
          <div class="scene-banner-copy">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="m3-chip-static gm3e-chip-iris">${stopContext ? `STAGE 0${stopContext.step} · ${stopContext.stage.toUpperCase()}` : agent.segmentLabel}</span>
              ${persona ? `<span class="m3-chip-static gm3e-chip-cobalt">${persona.role}</span>` : ''}
            </div>
            <div style="font-family:var(--font-display);font-size:18px;font-weight:800;line-height:1.25;margin-bottom:8px;color:var(--md-sys-color-on-surface);">
              ${stopContext ? stopContext.shortLabel : agent.fullName}
            </div>
            <div class="gm3e-outcome-pill">
              <span class="material-symbols-rounded filled-icon" style="font-size:15px;" aria-hidden="true">trending_up</span>
              <span><strong>Target Impact:</strong> ${outcomeMetric} &middot; ${agent.lever}</span>
            </div>
          </div>
        </div>
      `
          : ''
      }

      <!-- Clear Plain-English Case Explanation (What It Solves -> How Gemini Solves It) -->
      <div class="before-after-strip gm3e-case-explain">
        <div class="ba-col ba-before">
          <div class="ba-head">
            <span class="material-symbols-rounded" style="font-size:16px;" aria-hidden="true">bolt</span>
            <span>${problemHeading}</span>
          </div>
          <div class="ba-text">${problemCopy}</div>
        </div>
        <div class="ba-arrow" aria-hidden="true">
          <span class="material-symbols-rounded">arrow_forward</span>
        </div>
        <div class="ba-col ba-after">
          <div class="ba-head">
            <span class="material-symbols-rounded filled-icon" style="font-size:16px;" aria-hidden="true">verified</span>
            <span>${solutionHeading}</span>
          </div>
          <div class="ba-text">${solutionCopy}</div>
          <div class="gm3e-outcome-inline">
            <span class="material-symbols-rounded filled-icon" style="font-size:14px;" aria-hidden="true">check_circle</span>
            <span>Measured Outcome: ${outcomeMetric}</span>
          </div>
        </div>
      </div>

      <!-- Bespoke, Agent-Specific 4-Step Execution Loop (Zero Copy-Paste!) -->
      <div class="gm3e-loop-section">
        <div class="gm3e-loop-header">
          <span class="gm3e-loop-kicker">BESPOKE AGENTIC EXECUTION LOOP &middot; ${agent.id} (${agent.symbol}) &mdash; ${agent.name.toUpperCase()}</span>
        </div>
        <div class="gm3e-loop-grid">
          ${loopSteps
            .map(
              (st, idx) => `
              <div class="gm3e-loop-card ${toneClasses[idx % 4]}">
                <div class="gm3e-loop-bar" aria-hidden="true"></div>
                <div class="gm3e-loop-phase">${st.phase}</div>
                <div class="gm3e-loop-title">${st.title}</div>
                <p class="gm3e-loop-detail">${st.detail}</p>
              </div>
            `
            )
            .join('')}
        </div>
      </div>

      <!-- Human-in-the-Loop (HITL) Governance Guardrail -->
      <div class="gm3e-hitl-strip">
        <div class="gm3e-hitl-head">
          <span class="material-symbols-rounded" style="font-size:16px;" aria-hidden="true">shield_person</span>
          <span>HUMAN-IN-THE-LOOP (HITL) GUARDRAIL</span>
        </div>
        <p class="gm3e-hitl-text">${agent.hitlBranch}</p>
      </div>

      <div class="autonomy-scale-bar">
        <span style="font-family:var(--font-mono);font-size:11px;font-weight:800;color:var(--md-sys-color-on-surface-variant);">TARGET AUTONOMY:</span>
        <div class="autonomy-pills">
          ${levels.map((lv) => `<span class="autonomy-step ${activeSet.has(lv) ? 'active' : ''}">${lv}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}
