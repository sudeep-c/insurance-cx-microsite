import { PERIODIC_AGENTS } from '../data/agents.js';
import { geminiSparkleSvg } from './googleIcons.js';

const LEGEND_ITEMS = [
  { id: 'auto', label: 'Auto & Mobility (#01–04)', swatch: 'var(--seg-auto-fg)' },
  { id: 'property', label: 'Property & Home (#05–08)', swatch: 'var(--seg-property-fg)' },
  { id: 'health', label: 'Health & Benefits (#09–13)', swatch: 'var(--seg-health-fg)' },
  { id: 'life', label: 'Life & Annuities (#14–16)', swatch: 'var(--seg-life-fg)' },
  { id: 'commercial', label: 'Commercial & WC (#17–21)', swatch: 'var(--seg-commercial-fg)' },
  { id: 'embedded', label: 'Embedded & Banca (#22–25)', swatch: 'var(--seg-embedded-fg)' },
  { id: 'enabler', label: 'Horizontal Enablers (E1–E5)', swatch: 'var(--seg-enabler-fg)' }
];

export function renderPeriodicTableSection(container, { onOpenAgent }) {
  let filterSegment = 'all';
  let filterHorizon = 'all';
  let filterPersona = 'all';
  let searchQuery = '';

  const segmentAgents = PERIODIC_AGENTS.filter((a) => a.segment !== 'enabler');
  const enablerAgents = PERIODIC_AGENTS.filter((a) => a.segment === 'enabler');

  function matches(agent) {
    if (filterSegment !== 'all' && agent.segment !== filterSegment) return false;
    if (filterHorizon !== 'all' && !agent.horizon.includes(filterHorizon)) return false;
    if (filterPersona !== 'all' && !agent.personas.includes(filterPersona)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = `${agent.id} ${agent.symbol} ${agent.name} ${agent.fullName} ${agent.segmentLabel} ${agent.lever} ${agent.bom.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function renderTile(agent) {
    const isMatch = matches(agent);
    return `
      <button
        type="button"
        class="element-tile ${agent.colorClass} ${isMatch ? '' : 'dimmed'}"
        data-agent-id="${agent.id}"
        title="${agent.fullName}"
      >
        <div class="element-tile-top">
          <span class="element-num">${agent.num}</span>
          <span class="element-autonomy" style="display:inline-flex;align-items:center;gap:3px;">
            ${agent.autonomy.includes('L4') || agent.autonomy.includes('L5') ? geminiSparkleSvg(11) : ''}
            <span>${agent.autonomy}</span>
          </span>
        </div>
        <div>
          <div class="element-symbol">${agent.symbol}</div>
          <div class="element-name">${agent.name}</div>
        </div>
        <div class="element-bottom">
          <span>${agent.personas.join('·')}</span>
          <span>${agent.horizon}</span>
        </div>
      </button>
    `;
  }

  function updateGridOnly() {
    const matchCount = PERIODIC_AGENTS.filter(matches).length;
    const countEl = container.querySelector('#periodic-match-count');
    if (countEl) countEl.textContent = `${matchCount} / 30 Agents Highlighted`;

    container.querySelectorAll('.element-tile').forEach((tile) => {
      const ag = PERIODIC_AGENTS.find((a) => a.id === tile.dataset.agentId);
      if (!ag) return;
      tile.classList.toggle('dimmed', !matches(ag));
    });
  }

  function render() {
    const matchCount = PERIODIC_AGENTS.filter(matches).length;

    container.innerHTML = `
      <div class="m3-container">
        <div class="section-header">
          <h2 class="section-title" id="periodic-heading">Periodic Table of Insurance Agents</h2>
          <p class="section-lead">
            All <strong>30 canonical CX 3.0 Insurance Agents</strong> in one view—25 segment-specific autonomous agents across six lines of business plus five horizontal platform enablers (<code>E1–E5</code>). Filter by segment, horizon or persona, and select any element to inspect its blueprint and Google Cloud Bill of Materials.
          </p>
        </div>

        <!-- Controls Bar -->
        <div class="periodic-controls">
          <div class="chip-row" aria-label="Filter by segment">
            <button type="button" class="m3-chip ${filterSegment === 'all' ? 'active' : ''}" data-pseg="all">All Segments</button>
            ${LEGEND_ITEMS.map(
              (l) => `
              <button type="button" class="m3-chip ${filterSegment === l.id ? 'active' : ''}" data-pseg="${l.id}">
                <span class="legend-swatch" style="background:${l.swatch};width:9px;height:9px;border-radius:99px;"></span>
                <span>${l.label.split(' (')[0]}</span>
              </button>
            `
            ).join('')}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
            <div class="chip-row" aria-label="Filter by horizon">
              ${['all', 'H1', 'H2', 'H3']
                .map(
                  (h) => `
                <button type="button" class="m3-chip ${filterHorizon === h ? 'active' : ''}" data-phor="${h}">
                  ${h === 'all' ? 'All Horizons' : h}
                </button>
              `
                )
                .join('')}
            </div>

            <div class="chip-row" aria-label="Filter by persona">
              ${['all', 'CX', 'EX', 'PX']
                .map(
                  (p) => `
                <button type="button" class="m3-chip ${filterPersona === p ? 'active' : ''}" data-pper="${p}">
                  ${p === 'all' ? 'CX+EX+PX' : p}
                </button>
              `
                )
                .join('')}
            </div>

            <div class="periodic-search">
              <span class="material-symbols-rounded" style="font-size:18px;color:var(--md-sys-color-on-surface-variant);">search</span>
              <input type="text" id="periodic-search-input" value="${searchQuery}" placeholder="Search agent, SKU, or lever..." aria-label="Search Insurance Agents" />
            </div>
          </div>
        </div>

        <!-- Periodic Table Board -->
        <div class="periodic-board">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px;">
            <div class="periodic-legend" style="margin-bottom:0;">
              ${LEGEND_ITEMS.map(
                (l) => `
                <span class="legend-item">
                  <span class="legend-swatch" style="background:${l.swatch};"></span>
                  <span>${l.label}</span>
                </span>
              `
              ).join('')}
            </div>
            <span class="m3-chip-static" id="periodic-match-count">${matchCount} / 30 Agents Highlighted</span>
          </div>

          <!-- 25 Segment Agents (5 x 5 Periodic Grid) -->
          <div class="periodic-main-grid">
            ${segmentAgents.map(renderTile).join('')}
          </div>

          <!-- Horizontal Enablers (Lanthanide-style Core Backbone Row) -->
          <div class="periodic-divider">
            <span>Core-Safe Horizontal Enterprise Enablers (Build Once · Plug Into All 6 Insurance Segments)</span>
          </div>
          <div class="periodic-enabler-grid">
            ${enablerAgents.map(renderTile).join('')}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-pseg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterSegment = btn.dataset.pseg;
        render();
      });
    });

    container.querySelectorAll('[data-phor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterHorizon = btn.dataset.phor;
        render();
      });
    });

    container.querySelectorAll('[data-pper]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterPersona = btn.dataset.pper;
        render();
      });
    });

    const searchInput = container.querySelector('#periodic-search-input');
    searchInput?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      updateGridOnly();
    });

    container.querySelectorAll('.element-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        const agent = PERIODIC_AGENTS.find((a) => a.id === tile.dataset.agentId);
        if (agent) onOpenAgent(agent);
      });
    });
  }

  // Allow direct jumps from Journey Milestone modals to highlight a specific agent tile
  window.addEventListener('cx:focus-periodic-agent', (e) => {
    const targetId = e.detail?.agentId;
    if (!targetId) return;
    filterSegment = 'all';
    filterHorizon = 'all';
    filterPersona = 'all';
    searchQuery = '';
    render();

    const sectionEl = document.getElementById('periodic-table');
    sectionEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    setTimeout(() => {
      const tile = container.querySelector(`.element-tile[data-agent-id="${targetId}"]`);
      if (!tile) return;
      tile.scrollIntoView({ behavior: 'smooth', block: 'center' });
      tile.classList.remove('tile-highlight-pulse');
      void tile.offsetWidth;
      tile.classList.add('tile-highlight-pulse');
      setTimeout(() => tile.classList.remove('tile-highlight-pulse'), 3600);
    }, 420);
  });

  render();
}
