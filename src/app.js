import { STORY_DATA } from './data/story.js';
import { PERIODIC_AGENTS } from './data/agents.js';
import { renderStorySection } from './components/storyView.js';
import { renderCapabilitiesSection } from './components/capabilitiesView.js';
import { renderSegmentsSection } from './components/segmentsView.js';
import { renderPeriodicTableSection } from './components/periodicTableView.js';
import { renderDemosSection, renderWhyGoogleAndL300Section } from './components/demosAndL300View.js';
import {
  renderTruthInfographic,
  renderShiftInfographic,
  renderCapabilityShowcase,
  renderAgentBlueprintInfographic
} from './components/infographics.js';
import { geminiSparkleSvg, googleChipHtml, googleCloudLogoSvg } from './components/googleIcons.js';

const drawer = document.getElementById('detail-drawer');
const scrim = document.getElementById('drawer-scrim');
const drawerMeta = document.getElementById('drawer-header-meta');
const drawerBody = document.getElementById('drawer-body');
const drawerCloseBtn = document.getElementById('drawer-close-btn');

function getSceneImageForAgent(agent, segment = null) {
  const seg = segment?.id || agent.segment;
  if (seg === 'health') return './images/scene-hospital.jpg';
  if (seg === 'auto') return './images/scene-motor.jpg';
  if (seg === 'property') return './images/scene-smarthome.jpg';
  if (seg === 'life') return './images/scene-advisor.jpg';
  if (seg === 'commercial') return './images/scene-underwriter.jpg';
  if (seg === 'embedded') return './images/scene-travel.jpg';
  if (agent.id === 'E4' || agent.id === 'E5') return './images/scene-advisor.jpg';
  if (agent.id === 'E2' || agent.id === 'E1') return './images/scene-underwriter.jpg';
  return './images/scene-hospital.jpg';
}

function openModal(headerHtml, bodyHtml) {
  drawerMeta.innerHTML = headerHtml;
  drawerBody.innerHTML = bodyHtml;
  drawerBody.scrollTop = 0;
  drawer.classList.add('open');
  scrim.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  drawerBody.querySelectorAll('[data-drawer-agent]').forEach((btn) => {
    btn.addEventListener('click', () => openAgentById(btn.dataset.drawerAgent));
  });

  drawerBody.querySelectorAll('[data-jump-periodic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.jumpPeriodic;
      closeModal();
      window.dispatchEvent(new CustomEvent('cx:focus-periodic-agent', { detail: { agentId: targetId } }));
    });
  });
}

function closeModal() {
  drawer.classList.remove('open');
  scrim.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function renderMappedAgentPills(agentIds) {
  if (!agentIds || !agentIds.length) return '';
  return `
    <div class="drawer-block">
      <h4>Mapped Periodic Table Agents</h4>
      <div class="chip-row" style="margin-top:8px;">
        ${agentIds
          .map((aid) => {
            const ag = PERIODIC_AGENTS.find((a) => a.id === aid);
            return `<button type="button" class="m3-chip active" data-drawer-agent="${aid}">${geminiSparkleSvg(13)} <span>${aid} · ${ag ? ag.name : aid}</span></button>`;
          })
          .join('')}
      </div>
    </div>
  `;
}

// 1. TRUTH MODAL: Iconic Photo + Animated Data Infographic + 3 Stat Pills (ZERO Presenter Notes Clutter)
function openTruthModal(truth) {
  const headerHtml = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
      ${googleCloudLogoSvg(20)}
      <span class="m3-chip-static">Insurance CX 3.0</span>
    </div>
    <h3 id="drawer-title" style="font-size:23px;font-weight:800;line-height:1.2;">${truth.title}</h3>
  `;

  const bodyHtml = `
    <div class="iconic-visual-hero compact">
      <img src="${truth.modalImage || truth.image}" alt="${truth.title}" class="iconic-hero-photo" />
      <div class="iconic-hero-scrim"></div>
      <div class="iconic-hero-overlay">
        <div class="iconic-punchline">${truth.punchline || truth.body}</div>
        ${
          truth.heroStats
            ? `
          <div class="iconic-stat-row">
            ${truth.heroStats
              .map(
                (st) => `
              <div class="iconic-stat-pill">
                <strong>${st.val}</strong>
                <span>${st.lbl}</span>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }
      </div>
    </div>

    <div class="infographic-frame">
      <div class="infographic-caption-row">
        <span class="infographic-label">LIVE ARCHITECTURAL MODEL</span>
        <span class="m3-chip-static">Data &amp; Flow View</span>
      </div>
      ${renderTruthInfographic(truth.id)}
    </div>
  `;

  openModal(headerHtml, bodyHtml);
}

// 2. SHIFT MODAL: Varied Real-World Photo + Animated Infographic + Executive Question + Our Point of View
function openShiftModal(shift, idx) {
  const headerHtml = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
      ${geminiSparkleSvg(17)}
      <span class="m3-chip-static">${shift.num}</span>
      <span class="m3-chip-static">Global &amp; India Proof</span>
    </div>
    <h3 id="drawer-title" style="font-size:22px;font-weight:800;line-height:1.25;">${shift.storyTitle || shift.title}</h3>
  `;

  const bodyHtml = `
    <div class="iconic-visual-hero compact">
      <img src="${shift.image}" alt="${shift.title}" class="iconic-hero-photo" />
      <div class="iconic-hero-scrim"></div>
      <div class="iconic-hero-overlay">
        <span class="shift-myth-badge">${shift.myth}</span>
        <div class="iconic-punchline" style="font-size:19px;">${shift.proof}</div>
      </div>
    </div>

    <div class="infographic-frame">
      ${renderShiftInfographic(idx)}
    </div>

    <div class="shift-qa-stack">
      <div class="boardroom-q-card">
        <div class="qa-eyebrow">
          <span class="material-symbols-rounded filled-icon" style="font-size:17px;">forum</span>
          <span>Executive Question</span>
        </div>
        <div class="qa-question-text">${shift.boardroomQuestion}</div>
      </div>

      ${
        shift.pointOfView
          ? `
        <div class="pov-answer-card">
          <div class="qa-eyebrow pov">
            ${geminiSparkleSvg(16)}
            <span>Google Cloud CX 3.0 Point of View</span>
          </div>
          <div class="qa-answer-text">${shift.pointOfView}</div>
        </div>
      `
          : ''
      }
    </div>
  `;

  openModal(headerHtml, bodyHtml);
}

// 3. JOURNEY MILESTONE & AGENT MODAL: Scene Photo + Before/After + Loop + Direct Periodic Table Jump
function openAgentBlueprint(agent, context = null) {
  const stop = context?.stop || null;
  const persona = context?.persona || null;
  const segment = context?.segment || null;
  const sceneImg = getSceneImageForAgent(agent, segment);

  const headerHtml = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
      <span class="m3-chip-static ${agent.colorClass}" style="font-size:12px;">${agent.id} · ${agent.symbol}</span>
      <span class="m3-chip-static gm3e-chip-cobalt">${segment ? segment.name : agent.segmentLabel}</span>
      <span class="m3-chip-static gm3e-chip-iris">${agent.autonomy} · ${agent.horizon}</span>
      ${persona ? `<span class="tri-badge tri-${persona.tag.toLowerCase()}">${persona.tag} · ${persona.name}</span>` : ''}
    </div>
    <h3 id="drawer-title" style="font-size:22px;font-weight:800;line-height:1.25;">${agent.fullName}</h3>
  `;

  const bodyHtml = `
    <div class="infographic-frame">
      <div class="infographic-caption-row">
        <span class="infographic-label">${stop ? `JOURNEY MILESTONE 0${stop.step} · VISUAL BLUEPRINT` : 'AGENTIC BLUEPRINT VISUAL'}</span>
        <span class="m3-chip-static gm3e-chip-cobalt">${agent.lever}</span>
      </div>
      ${renderAgentBlueprintInfographic(agent, stop, sceneImg, persona)}
    </div>

    <div class="drawer-block gm3e-drawer-block">
      <h4>Google Cloud &amp; Gemini Bill of Materials (BoM)</h4>
      <div class="chip-row" style="margin-top:8px;">
        ${agent.bom.map((item) => googleChipHtml(item)).join('')}
      </div>
    </div>

    ${
      stop
        ? `
      <div class="periodic-jump-bar">
        <div>
          <div style="font-family:var(--font-mono);font-size:10.5px;font-weight:800;color:var(--md-sys-color-primary);letter-spacing:0.05em;">CANONICAL PORTFOLIO MAPPING</div>
          <div style="font-size:13.5px;font-weight:600;color:var(--md-sys-color-on-surface);margin-top:2px;">Inspect <strong>${agent.id} (${agent.symbol}) · ${agent.name}</strong> inside the 30-Agent Periodic Table</div>
        </div>
        <button type="button" class="m3-btn m3-btn-filled" data-jump-periodic="${agent.id}" style="padding:10px 18px;font-size:13px;white-space:nowrap;">
          <span class="material-symbols-rounded" style="font-size:17px;">grid_view</span>
          <span>Locate ${agent.id} in Periodic Table</span>
        </button>
      </div>
    `
        : ''
    }
  `;

  openModal(headerHtml, bodyHtml);
}

function openAgentById(id, context = null) {
  const agent = PERIODIC_AGENTS.find((a) => a.id === id);
  if (agent) openAgentBlueprint(agent, context);
}

// 4. 18 CAPABILITIES MODAL: Photo Hero + What It Solves + How It Solves It + Google Stack + Mapped Periodic Table
function openCapabilityDetail(cap) {
  const headerHtml = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
      ${googleCloudLogoSvg(20)}
      <span class="m3-chip-static gm3e-chip-cobalt">${cap.id}</span>
      <span class="m3-chip-static gm3e-chip-iris">${cap.domainLabel}</span>
    </div>
    <h3 id="drawer-title" style="font-size:22px;font-weight:800;line-height:1.25;">${cap.name}</h3>
  `;

  const bodyHtml = `
    ${renderCapabilityShowcase(cap)}

    <div class="cap-solve-grid">
      <div class="cap-solve-card solve-what">
        <div class="cap-solve-head">
          <span class="material-symbols-rounded" style="font-size:17px;" aria-hidden="true">bolt</span>
          <span>What It Solves</span>
        </div>
        <p>${cap.whatItSolves || cap.summary}</p>
      </div>
      <div class="cap-solve-card solve-how">
        <div class="cap-solve-head">
          ${geminiSparkleSvg(16)}
          <span>How It Solves It</span>
        </div>
        <p>${cap.howItSolves || cap.insuranceImpact}</p>
      </div>
    </div>

    <div class="drawer-block gm3e-drawer-block">
      <h4>Google Cloud &amp; Gemini Stack</h4>
      <div class="chip-row" style="margin-top:8px;">
        ${cap.stack.map((s) => googleChipHtml(s)).join('')}
      </div>
    </div>

    ${renderMappedAgentPills(cap.agents)}
  `;

  openModal(headerHtml, bodyHtml);
}

// SINGLE SUBTLE TOP-BAR PRESENTATION PLAYBOOK (The ONLY place the full talk track lives!)
function openFullPlaybook() {
  const { audience, paragraphs } = STORY_DATA.openerScript;
  const headerHtml = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
      ${googleCloudLogoSvg(20)}
      <span class="m3-chip-static">Master Playbook</span>
      <span class="m3-chip-static">20-Min Executive Flow</span>
    </div>
    <h3 id="drawer-title" style="font-size:22px;font-weight:800;">How to Present This Insurance CX 3.0 Canvas</h3>
  `;

  const bodyHtml = `
    <div class="drawer-block">
      <h4>Recommended 20-Minute Run-of-Show (${audience})</h4>
      <ul style="margin-top:6px;">
        <li style="margin-bottom:6px;"><strong>Min 0–3 · CX Story Carousel:</strong> Open with the Paradox (+112% spend, 4-yr CSAT drop) and India’s 10-Min Patience Cliff. Click 1 Truth tile + 1 Shift tile most relevant to the buyer.</li>
        <li style="margin-bottom:6px;"><strong>Min 3–9 · Segments &amp; Zero-Scroll Persona Cockpit:</strong> Pick their line (Health / Auto / Property / Life / Commercial / Embedded), click CXO → CX → EX → PX in the left rail to show live journey morphing, and open 1 milestone visual.</li>
        <li style="margin-bottom:6px;"><strong>Min 9–13 · 18 Superpowers &amp; Periodic Table:</strong> Show the full-stack capabilities beyond GECX, then filter the single-page Periodic Table to Horizon 1 quick wins.</li>
        <li style="margin-bottom:6px;"><strong>Min 13–17 · Live Glass-Box Demo Studio:</strong> Click <em>Replay Live Run</em> on Health Cashless Discharge or Motor Hinglish Video FNOL with Glass-Box ON.</li>
        <li><strong>Min 17–20 · Why Google &amp; L300 Stack:</strong> Close on ICICI Lombard proof, Core-Safe 5-Layer wrapping (zero rip-and-replace), and DPDP/IRDAI compliance.</li>
      </ul>
    </div>
    <div class="drawer-block">
      <h4>Verbatim 3-Minute Boardroom Opener</h4>
      ${paragraphs
        .map((p) => `<p style="color:var(--md-sys-color-on-surface);font-size:14px;line-height:1.68;margin-bottom:10px;">${p}</p>`)
        .join('')}
    </div>
  `;

  openModal(headerHtml, bodyHtml);
}

// Theme Toggle (Synchronizes CSS color-scheme with data-theme per AM3 M3 Rule #4)
const themeBtn = document.getElementById('theme-toggle-btn');
const themeIcon = document.getElementById('theme-icon');

function applyTheme(mode) {
  const html = document.documentElement;
  html.setAttribute('data-theme', mode);
  html.style.colorScheme = mode;
  if (themeIcon) {
    themeIcon.textContent = mode === 'light' ? 'dark_mode' : 'light_mode';
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(current === 'light' ? 'dark' : 'light');
}

applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
themeBtn?.addEventListener('click', toggleTheme);
document.getElementById('opener-script-btn')?.addEventListener('click', openFullPlaybook);
drawerCloseBtn?.addEventListener('click', closeModal);
scrim?.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
  if (
    (e.key === 't' || e.key === 'T') &&
    document.activeElement?.tagName !== 'INPUT' &&
    document.activeElement?.tagName !== 'TEXTAREA'
  ) {
    toggleTheme();
  }
});

// Scroll Progress & Active Section Nav Highlight
const progressBar = document.getElementById('scroll-progress-bar');
window.addEventListener(
  'scroll',
  () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
  },
  { passive: true }
);

const sections = document.querySelectorAll('main > section[id]');
const navPills = document.querySelectorAll('.nav-pill');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navPills.forEach((pill) => {
          pill.classList.toggle('active', pill.dataset.section === id);
        });
      }
    });
  },
  { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
);
sections.forEach((s) => observer.observe(s));

// Hydrate All 6 Acts
renderStorySection(document.getElementById('story'), {
  onOpenOpenerScript: openFullPlaybook,
  onOpenTruth: openTruthModal,
  onOpenShift: openShiftModal
});
renderSegmentsSection(document.getElementById('personas'), { onOpenAgentById: openAgentById });
renderCapabilitiesSection(document.getElementById('capabilities'), {
  onOpenCapability: openCapabilityDetail
});
renderPeriodicTableSection(document.getElementById('periodic-table'), {
  onOpenAgent: (agent) => openAgentBlueprint(agent, null)
});
renderDemosSection(document.getElementById('demos'));
renderWhyGoogleAndL300Section(document.getElementById('why-google'));

// Smooth Scroll-Reveal Motion
document.documentElement.classList.add('js-ready');
const revealEls = document.querySelectorAll('.reveal-on-scroll');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach((el) => revealObserver.observe(el));
