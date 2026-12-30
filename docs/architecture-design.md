# Architecture Design — Parsha Venkata Vas Portfolio

## Goal
Replace the overly complex, dark-gold terminal-heavy `New_portfolio` site with a fast, calm, gallery-grade software engineer portfolio that feels effortlessly expensive, scannable in under 30 seconds by recruiters, and memorably interactive for engineering managers.

## Audit Findings Addressed
- Removed 25KB `Preloader` (`ENTER` gate, globe/robot/scan panel), `CustomCursor`, `GrainBackground`, `SectionConnector` SVG wires, `OrbitalStatus`, `HeroProjectsPin` (duplicate hidden `<h1>`), and colliding sticky `Stack` legend.
- Reconciled `src/data/content.ts` with `public/resume.pdf` (Multiplier AI updated to verified Python REST APIs & **40% manual effort reduction**, **CGPA 7.9/10** surfaced, Freelance Java/Spring Boot clearly labeled contract support).
- Replaced root-profile GitHub links with real verified repositories (`AI-Analyst` + 2-min demo video, `EHR-dashboard`, `Markdown_renderer`, `Kanban-board`, `tiny`).

## Stack & Verified APIs (Context7)
- **React 19 + TypeScript + Vite 6/8** (fast static SPA for Netlify).
- **Tailwind CSS v4** via `@tailwindcss/vite` with `@custom-variant dark (&:where(.dark, .dark *));` and `@theme` mapping semantic tokens.
- **Motion (`motion/react`)** wrapped globally in `<MotionConfig reducedMotion="user">` with GPU-composited `transform`/`opacity` springs and `AnimatePresence` drawers/modals.
- **Lucide React** (uniform `1.5px` stroke vector icons).
- **Self-hosted fonts:** `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@fontsource/instrument-serif`.

## Three-Layer Token System (`src/styles/tokens.css`)
1. **Primitives:** Stone, Ink, Zinc, Cobalt, Emerald, Rose scales.
2. **Semantics:** `--bg-canvas`, `--bg-surface`, `--bg-subtle`, `--bg-elevated`, `--fg-primary`, `--fg-secondary`, `--fg-muted`, `--border-hairline`, `--border-strong`, `--accent`, `--accent-soft`, `--status-ok`, `--status-warn`, `--status-err` (switched cleanly by `.dark` class on `<html>`).
3. **Component / Motion tokens:** Shared spring curves, max width `1120px`, 4px/8px spacing rhythm, z-index scale (`base: 0`, `header: 40`, `drawer: 60`, `palette: 70`, `toast: 80`).

## Information Architecture & Components
1. **Header (`src/components/Header.tsx`)** — Sticky frosted hairline bar (`h-16`), wordmark `venkata.vas`, 4 concise links (`Work`, `Lab`, `Experience`, `About`), `⌘K` command button, Light/Dark toggle, `Resume ↗` CTA, accessible mobile drawer.
2. **Hero (`src/components/Hero.tsx`)** — Instant load, single `<h1>` (`Parsha Venkata Vas` eyebrow + editorial `Geist` + single italic `Instrument Serif` headline), concise 2-line proof summary, primary `Email me`, `Copy email` with live toast, `Resume PDF`, and a quiet 3-cell hairline proof strip (`40%`, `630+`, `15+`).
3. **Selected Work (`src/components/Projects.tsx` + `ProjectDrawer.tsx`)** — 4 flagship case-study cards in a clean 2×2 gallery grid with bespoke studio editorial artwork (`public/images/project-*.png`). Clicking opens a spring-animated slide-over Case Study Drawer (focus trap, Escape close, scroll lock, crisp hairline architecture diagram SVG, Problem → Engineering Decisions → Outcome → verified GitHub/Demo links). Followed by a compact typographic ledger table (**More shipped work**: `Movie Review System`, `Kanban Board`, `Tinypal`).
4. **Interactive Systems Lab (`src/components/SystemLab.tsx`)** — Clearly labeled *simulated interactive demo* proving backend intuition in one calm hairline card:
   - Tab 1: **Token Bucket Rate Limiter** — Fire single or burst (8x) requests, live token refill bar, real `200 OK` vs `429 Rate Limited` log with latency figures, adjustable refill rate slider.
   - Tab 2: **RTGS 6-Step ETL Trace** — Step-through simulation of the real `AI-Analyst` pipeline (`Ingest → Clean → Transform → AI Insights → Cluster → Outliers`) showing sample output shapes and fallback behavior.
5. **Experience (`src/components/Experience.tsx`)** — Clean Swiss typographic rows (date column left, role + org + crisp impact bullets right) for Multiplier AI, RCI DRDO, and Independent Freelance Java Support.
6. **About, Education & Capabilities (`src/components/About.tsx`)** — Concise engineering philosophy, Education (`GRIT`, B.Tech IT, `2021–2025`, `CGPA 7.9/10`), Leadership (`15-member teams`, `INR 25,000+ sponsorships`), and flat 4-column Stack index.
7. **Command Palette (`src/components/CommandPalette.tsx`)** — `⌘K` / `Ctrl+K` spotlight modal with live filtering, arrow-key navigation, Enter execution (jump sections, open any case study, toggle theme, copy email, open links/resume).
8. **Footer (`src/components/Footer.tsx`)** — High-craft closing CTA (*"Let's build something reliable."*), large email link + copy feedback, social/resume links, subtle live `IST` clock (`tabular-nums`).

## Data Integrity
Single source of truth in `src/data/portfolio.ts` — every claim verified against `public/resume.pdf` or public GitHub READMEs (`AI-Analyst`, `EHR-dashboard`, `Markdown_renderer`, `Kanban-board`, `tiny`).
