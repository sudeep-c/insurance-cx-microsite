# Insurance CX 3.0 — Principal Architect Microsite

An interactive, Material Design 3 (M3 Expressive) executive microsite for **Customer Experience 3.0 in the Insurance Industry** (India + Global), built on the full Google Cloud & Gemini Enterprise stack.

## Architecture & Highlights
- **Google Material Design 3 (M3 Expressive):** Semantic tonal surface tokens (`--md-sys-color-surface*`), Light & Dark theme toggle, 8dp baseline spacing grid, M3 shape scale, and variable **Google Material Symbols Rounded** icons.
- **6-Part Executive Narrative Flow:**
  1. **The CX 3.0 Hook & Story** — The Great CX Paradox, India's 10-Minute Patience Cliff, Three Insurance-Native Truths, and 6 Contrarian Shifts.
  2. **Lens 1: 18 CX Superpowers** — Full-stack capabilities across 5 domains (far beyond GECX).
  3. **Lens 2: 6 Insurance Segments & Hybrid Personas** — Auto & Mobility, Property & Home, Health & Benefits, Life & Annuities, Commercial & WC, and Embedded/Parametric/Bancassurance with CXO + Department/Tri-Persona (`CX · EX · PX`) friction-to-agent journey maps.
  4. **Single-Page Canvas: Periodic Table of 30 Insurance Agents** — Interactive snapshot of `#01–#25` segment agents + `E1–E5` horizontal enablers with Autonomy (`L2–L5`), Horizon (`H1–H3`), and Segment filtering plus full Blueprint & BoM drawers.
  5. **Interactive Insurance Demo Studio** — Hands-on simulations with a toggleable **Glass-Box Control Plane** (reasoning traces, tool calls, HITL Smart Friction branches, DPDP/IRDAI guardrails).
  6. **Why Google Cloud + L300 Architecture** — Interactive Core-Safe 5-Layer Stack, HITL Smart Friction Decision Engine, Open M2M Protocols (MCP/UCP/ACP/AP2 & UPI Reserve Pay), and Regulatory Compliance Matrix.

## Local Preview
```bash
python3 -m http.server 8095
```
Open `http://localhost:8095` (or `http://<cloudtop-hostname>:8095`).

## Deploy to Google Cloud Run (Argolis)
```bash
chmod +x deploy-cloudrun.sh
./deploy-cloudrun.sh <YOUR_ARGOLIS_PROJECT_ID> asia-south1
```
