import { INSURANCE_SEGMENTS } from '../data/segments.js';
import { PERSONA_JOURNEYS } from '../data/personaJourneys.js';
import { geminiSparkleSvg } from './googleIcons.js';

export function renderSegmentsSection(container, { onOpenAgentById }) {
  let activeSegId = INSURANCE_SEGMENTS[0].id;
  let selectedPersona = null;

  function getDefaultPersona(seg) {
    return seg.deptPersonas.find((p) => p.tag === 'CX') || seg.deptPersonas[0];
  }

  function getActiveJourney(seg, persona) {
    if (persona && persona.id && PERSONA_JOURNEYS[persona.id]) {
      return PERSONA_JOURNEYS[persona.id];
    }
    const firstId = seg.deptPersonas[0]?.id || seg.cxoPersonas[0]?.id;
    return (firstId && PERSONA_JOURNEYS[firstId]) || seg.journey || [];
  }

  function buildSinusoidalJourneyHtml(seg, persona, stops) {
    const coords = [
      { x: 112, y: 92, cardPos: 'bottom' },
      { x: 336, y: 208, cardPos: 'top' },
      { x: 560, y: 92, cardPos: 'bottom' },
      { x: 784, y: 208, cardPos: 'top' },
      { x: 1008, y: 92, cardPos: 'bottom' }
    ];

    const sinePath =
      'M 32 150 ' +
      'C 62 112, 84 92, 112 92 ' +
      'C 196 92, 252 208, 336 208 ' +
      'C 420 208, 476 92, 560 92 ' +
      'C 644 92, 700 208, 784 208 ' +
      'C 868 208, 924 92, 1008 92 ' +
      'C 1044 92, 1068 118, 1094 150';

    const svgNodes = stops
      .map((stop, idx) => {
        const pt = coords[idx];
        const stemY2 = pt.cardPos === 'bottom' ? pt.y + 44 : pt.y - 44;
        return `
          <g class="sine-svg-node" data-stop-idx="${idx}" style="cursor:pointer;">
            <line x1="${pt.x}" y1="${pt.y}" x2="${pt.x}" y2="${stemY2}" stroke="${seg.accent}" stroke-width="1.8" stroke-dasharray="3 3" opacity="0.65" />
            <circle cx="${pt.x}" cy="${pt.y}" r="22" fill="${seg.accent}" class="sine-node-pulse" />
            <circle cx="${pt.x}" cy="${pt.y}" r="14" fill="var(--md-sys-color-surface-container-lowest)" stroke="${seg.accent}" stroke-width="3.2" />
            <circle cx="${pt.x}" cy="${pt.y}" r="6.5" fill="${seg.accent}" />
            <text x="${pt.x}" y="${pt.cardPos === 'bottom' ? pt.y - 23 : pt.y + 30}" text-anchor="middle" fill="var(--md-sys-color-on-surface-variant)" font-size="11" font-weight="800" font-family="var(--font-mono)">0${stop.step} · ${stop.stage.toUpperCase()}</text>
          </g>
        `;
      })
      .join('');

    const htmlCards = stops
      .map((stop, idx) => {
        const pt = coords[idx];
        const leftPct = (pt.x / 1120) * 100;
        const topStyle = pt.cardPos === 'bottom' ? 'top: 52%;' : 'top: 3%;';
        return `
          <button type="button" class="sine-stop-card" data-stop-idx="${idx}" style="left:${leftPct.toFixed(2)}%; ${topStyle}">
            <div class="sine-card-top">
              <span style="color:${seg.accent};">0${stop.step} · ${stop.stage.toUpperCase()}</span>
              <span class="sine-autonomy-tag">${stop.autonomy}</span>
            </div>
            <div class="sine-friction-pill">
              <span class="material-symbols-rounded" style="font-size:13px;" aria-hidden="true">bolt</span>
              <span>${stop.shortLabel}</span>
            </div>
            <div class="sine-agent-chip">
              ${geminiSparkleSvg(13)}
              <span>${stop.agentId} · ${stop.agentLabel}</span>
            </div>
            <div class="sine-value-row">
              <span>${stop.valueHighlight}</span>
              <span class="material-symbols-rounded" style="font-size:14px;" aria-hidden="true">open_in_full</span>
            </div>
          </button>
        `;
      })
      .join('');

    const gradId = `sineGrad-${persona.id}`;

    return `
      <div class="cockpit-journey-stage" id="sinusoid-journey-box">
        <div class="active-persona-banner">
          <img src="${persona.avatar}" alt="${persona.name}" class="sinusoid-persona-mini" />
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${geminiSparkleSvg(16)}
              <h4 style="font-size:16.5px;font-weight:800;">${persona.name} &mdash; ${persona.role}</h4>
              <span class="tri-badge tri-${persona.tag.toLowerCase()}">${persona.tag}</span>
            </div>
            <p style="font-size:13px;color:var(--md-sys-color-on-surface-variant);margin-top:3px;">${persona.focus}</p>
          </div>
          <span class="m3-chip-static gm3e-chip-cobalt" style="flex-shrink:0;">Click any stop for Case &amp; Loop</span>
        </div>

        <div class="sinusoid-svg-stage sine-morph-in">
          <svg viewBox="0 0 1120 300" preserveAspectRatio="none" class="sinusoid-svg">
            <defs>
              <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#1473F2"/>
                <stop offset="35%" stop-color="#5B4CC4"/>
                <stop offset="70%" stop-color="#0D9488"/>
                <stop offset="100%" stop-color="${seg.accent}"/>
              </linearGradient>
            </defs>
            <path d="${sinePath}" fill="none" stroke="url(#${gradId})" stroke-width="11" opacity="0.14" stroke-linecap="round" />
            <path d="${sinePath}" fill="none" stroke="url(#${gradId})" stroke-width="3.5" stroke-linecap="round" />
            <path d="${sinePath}" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity="0.82" class="sine-flow-dash" stroke-linecap="round" />
            ${svgNodes}
          </svg>
          ${htmlCards}
        </div>

        <div class="sinusoid-mobile-fallback">
          ${stops
            .map(
              (stop, idx) => `
              <button type="button" class="agent-fix-btn" data-stop-idx="${idx}">
                <div class="agent-fix-head">
                  <span>0${stop.step} · ${stop.stage.toUpperCase()} · AGENT ${stop.agentId}</span>
                  <span>${stop.autonomy}</span>
                </div>
                <div style="font-weight:700;margin-bottom:4px;">Friction: ${stop.shortLabel}</div>
                <div style="font-size:12px;">Fix: ${stop.agentLabel} (${stop.valueHighlight})</div>
              </button>
            `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderCompactRailItem(p, activePersona) {
    const isSelected = activePersona && activePersona.id === p.id;
    return `
      <button type="button" class="rail-persona-item ${isSelected ? 'active' : ''}" data-persona-id="${p.id}">
        <img src="${p.avatar}" alt="${p.name}" class="rail-avatar" loading="lazy" />
        <div class="rail-persona-meta">
          <div class="rail-persona-name">${p.name}</div>
          <div class="rail-persona-role">${p.role}</div>
        </div>
        <span class="tri-badge tri-${p.tag.toLowerCase()}" style="font-size:10px;padding:2px 7px;">${p.tag}</span>
      </button>
    `;
  }

  function render() {
    const seg = INSURANCE_SEGMENTS.find((s) => s.id === activeSegId) || INSURANCE_SEGMENTS[0];
    const allPersonas = [...seg.cxoPersonas, ...seg.deptPersonas];
    if (!selectedPersona || !allPersonas.some((p) => p.id === selectedPersona.id)) {
      selectedPersona = getDefaultPersona(seg);
    }
    const activeStops = getActiveJourney(seg, selectedPersona);
    const externalCx = seg.deptPersonas.filter((p) => p.tag === 'CX');
    const internalExPx = seg.deptPersonas.filter((p) => p.tag === 'EX' || p.tag === 'PX');

    container.innerHTML = `
      <div class="m3-container">
        <div class="section-header reveal-on-scroll" style="margin-bottom:24px;">
          <h2 class="section-title" id="personas-heading">Six Insurance Segments &amp; Live Persona Journeys</h2>
          <p class="section-lead">
            Select a segment, then pick any of the <strong>7 distinct, non-overlapping personas</strong> across <strong>Executive (CXO)</strong>, <strong>External (CX)</strong>, and <strong>Internal (EX / PX)</strong> to inspect their dedicated 5-step journey and click any stop for the full case explanation and bespoke agent loop.
          </p>
        </div>

        <!-- 6 Segment Switcher Tabs -->
        <div class="segment-tabs" role="tablist" aria-label="Select Insurance Segment">
          ${INSURANCE_SEGMENTS.map(
            (s) => `
            <button
              type="button"
              role="tab"
              aria-selected="${s.id === activeSegId}"
              class="segment-tab ${s.id === activeSegId ? 'active' : ''}"
              data-seg-id="${s.id}"
            >
              <span class="material-symbols-rounded ${s.id === activeSegId ? 'filled-icon' : ''}" aria-hidden="true">${s.icon}</span>
              <span>${s.name}</span>
            </button>
          `
          ).join('')}
        </div>

        <!-- Zero-Scroll Master-Detail Cockpit -->
        <div class="segment-cockpit">
          <!-- Compact Segment KPI Header Bar -->
          <div class="cockpit-top-strip">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <span class="m3-chip-static ${seg.colorClass}">${seg.name}</span>
                <h3 style="font-size:18px;font-weight:800;letter-spacing:-0.015em;">${seg.tagline}</h3>
              </div>
            </div>
            <div class="cockpit-kpi-pills">
              ${seg.kpis
                .map(
                  (k) => `
                  <div class="cockpit-kpi-chip">
                    <strong>${k.value}</strong>
                    <span>${k.label}</span>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>

          <!-- Left Rail (7 Non-Overlapping Personas) + Right Canvas (Animated Sinusoidal Journey) -->
          <div class="cockpit-body">
            <aside class="persona-left-rail" aria-label="Select persona">
              <div class="rail-group-label">
                <span class="material-symbols-rounded" style="font-size:15px;" aria-hidden="true">workspace_premium</span>
                <span>Executive (CXO)</span>
                <span class="rail-count-pill">${seg.cxoPersonas.length}</span>
              </div>
              <div class="rail-list">
                ${seg.cxoPersonas.map((p) => renderCompactRailItem(p, selectedPersona)).join('')}
              </div>

              <div class="rail-group-label" style="margin-top:12px;">
                <span class="material-symbols-rounded" style="font-size:15px;" aria-hidden="true">person</span>
                <span>External (CX)</span>
                <span class="rail-count-pill">${externalCx.length}</span>
              </div>
              <div class="rail-list">
                ${externalCx.map((p) => renderCompactRailItem(p, selectedPersona)).join('')}
              </div>

              <div class="rail-group-label" style="margin-top:12px;">
                <span class="material-symbols-rounded" style="font-size:15px;" aria-hidden="true">diversity_3</span>
                <span>Internal (EX / PX)</span>
                <span class="rail-count-pill">${internalExPx.length}</span>
              </div>
              <div class="rail-list">
                ${internalExPx.map((p) => renderCompactRailItem(p, selectedPersona)).join('')}
              </div>
            </aside>

            ${buildSinusoidalJourneyHtml(seg, selectedPersona, activeStops)}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-seg-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSegId = btn.dataset.segId;
        selectedPersona = null;
        render();
      });
    });

    container.querySelectorAll('[data-persona-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = allPersonas.find((p) => p.id === btn.dataset.personaId);
        if (found) {
          selectedPersona = found;
          render();
        }
      });
    });

    container.querySelectorAll('[data-stop-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.stopIdx);
        const stop = activeStops[idx];
        if (stop) {
          onOpenAgentById(stop.agentId, {
            stop,
            persona: selectedPersona,
            segment: seg
          });
        }
      });
    });
  }

  render();
}
