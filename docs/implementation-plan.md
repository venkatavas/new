# Implementation Plan — Portfolio Rebuild

1. **Docs & Assets**
   - Save `docs/brand-guidelines.md`, `docs/architecture-design.md`, and `docs/implementation-plan.md`.
   - Generate 4 cohesive gallery-grade editorial cover PNGs via `image-generator` and save to `public/images/`.
   - Copy verified `public/resume.pdf` and design a minimal geometric `public/favicon.svg`.
2. **Scaffold & Dependencies**
   - Initialize `package.json`, `vite.config.ts` (`@tailwindcss/vite`), `tsconfig.json`, `index.html` (with flash-free theme init script + OpenGraph metadata).
   - Install React 19, TypeScript, Vite, Tailwind CSS v4, Motion (`motion`), Lucide React, Fontsource (`@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@fontsource/instrument-serif`).
3. **Design System & Data Layer**
   - `src/styles/tokens.css` (3-layer primitive/semantic/component tokens, light + `.dark`), `src/styles/index.css`.
   - `src/data/portfolio.ts` (all verified experience, projects, architecture nodes, stack, links).
   - `src/hooks/useTheme.ts`, `src/hooks/useToast.ts`.
4. **Core UI Components**
   - `Header.tsx`, `Hero.tsx`, `Projects.tsx`, `ProjectDrawer.tsx`, `SystemLab.tsx`, `Experience.tsx`, `About.tsx`, `CommandPalette.tsx`, `Footer.tsx`, `Toast.tsx`.
   - `App.tsx` wrapped in `<MotionConfig reducedMotion="user">`.
5. **Build & Verification**
   - Run `npx tsc --noEmit` and `npm run build` — verify clean zero-error bundle.
   - Start Vite preview server and verify with **Playwright MCP** across `1440×900` (Light + Dark), `768×1024`, and `390×844` (Mobile menu + no horizontal overflow).
   - Exercise interactive flows: `⌘K` palette open/filter/close, project Case Study Drawer open/Escape, Rate Limiter burst (`200` + `429`), ETL trace step-through, theme toggle, copy email toast.
   - Audit console & network for zero errors/404s, inspect screenshots, polish any visual rough edges, rebuild cleanly.
