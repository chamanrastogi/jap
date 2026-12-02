# Jap App Hub — Project Guide

## What this is
Static HTML/CSS/JS collection served as a GitHub Pages site. No build tools, no package manager, no framework, no lint/test suite — just plain `.html` files with self-hosted vendor assets (no CDNs).

## Key files
- `index.html` — Single catalog/entry page: tools, games, utilities and every learning guide in one grid, grouped by interest; its search + filters read the `APPS` and `GUIDES` arrays
- `jap.html`, `switchword.html` — Spiritual chanting tools (mantra counters)
- `game.html`, `mgame.html`, `sudoku.html`, `tictactoe.html` — Games
- `learning/` — All guides (48 cataloged). Paths are relative to that folder: `../lib/`, `../assets/`, home links `../index.html`
  - `learning/index.html` — Redirect stub only; sends visitors to `../index.html#catalog`. Do not add catalog markup here
  - `learning/questions.json` — Quiz data fetched by `learning/interview-quiz.html`
  - `learning/nextjs.html` — Standalone 48-module / 589-topic Next.js 16 course (progress key `jap.nextjs16.progress.v1`); ~936 KB and generated, so regenerate rather than hand-edit large sections
- `learning/graphql.html` — **reference pattern** for the shared learning/doc design
- `learning/interview.html`, `laravel-interview.html`, `interview-quiz.html` — Dark-theme Q&A pages (separate template, Outfit font, `.sidebar` class — do not apply the light design system)

## Deployment & preview
- GitHub Pages via `.github/workflows/static.yml` — push to `master` auto-deploys the repo root as-is
- No build step, lint or tests. Verify changes by opening the page in a browser
- Pages that `fetch` JSON (e.g. `learning/interview-quiz.html`) need an HTTP origin. Preview at `http://localhost/jap/...` via XAMPP; `file://` will fail CORS

## Assets
- Never add CDN links to pages. Two self-hosted roots exist:
  - `lib/` — primary: `bootstrap`, `bootstrap-icons`, `font-awesome`, `google-fonts`, `firebase`, `htmx`, `threejs`
  - `assets/vendor/` — older copies plus `fonts/`, `tailwind/`, `three/`
- Learning pages load `../lib/bootstrap/bootstrap.min.css`, `../lib/google-fonts/<family>/<family>.css`, and `../assets/vendor/bootstrap-icons/...`
- Root pages use `lib/...` too, except `index.html`, which uses `assets/vendor/bootstrap/` and `assets/vendor/fonts/fonts.css`
- `game.html` uses `lib/threejs/three.min.js`
- Code-sample URLs inside tutorial pages (e.g. `learning/bootstrap.html` install snippets) intentionally show CDN URLs — do not "fix" them
- Glass-morphism theme: `.glass-card`, `.hero-shell`, `.section-panel`
- Custom saffron/orange accent (`--saffron: #ff9933`)
- Dark mode via `data-bs-theme` toggle (stored in localStorage)
- Home link always top-left with `← Home` text

## Design system — learning/doc pages
`graphql.html` is the **reference pattern**. Its look is applied to each doc page through an **injected override layer**: a `<style>` block (plus font links) placed right before `</head>`, AFTER the page's own styles, so it wins the cascade while page-specific classes (`.vs-card`, `.diagram-box`, `.badge-diet`, etc.) keep working.

- **Layout**: fixed dark gradient sidebar (`#sidebar`, 280px, uses `--sidebar-width`) + `#main` (flex child, `max-width: 1120px`, `padding: 2rem 2.5rem 4rem`)
- **Fonts**: Space Grotesk (UI/headings) + JetBrains Mono (code), served locally from `../lib/google-fonts/space-grotesk/` and `../lib/google-fonts/jetbrains-mono/`
- **Per-page tokens** in the injected `:root` — never reuse `--ink`/`--surface` for page vars (they collide; `node-express.html` and `codeigniter-versions.html` already own them and are already graphql-style — leave them alone):
  - `--acc` — brand accent (e.g. Laravel `#f9322c`, Symfony `#2d8f5c`, Django `#44b78b`)
  - `--acc2` — secondary accent for gradients
  - `--ink-deep` — brand dark for the hero band + sidebar gradient
  - Everything else (`--acc-soft`, `--bg`, `--border`, `--muted`, `--ink`, `--surface`, `--code`) is derived with `color-mix(...)` from `--acc`
- **Signature elements**: dark hero band (`#main > div:first-child.d-flex` — the standard `<div class="d-flex align-items-center gap-3 mb-4 flex-wrap">` hero), h2 with a short `--acc → --acc2` gradient underline (`h2::after`, 58px), tinted `.card-header`, dark `pre` blocks with syntax spans `.kw/.fn/.str/.cm/.num/.tp`, accent inline `code` chips, `.highlight-box`, `.cmd-table` accent on first column, uppercase Space Grotesk table headers, pill badges
- **Two hero variants need no band transform** (selector won't match, they keep their own header): `.hero`-class heroes (`node-express`, `react-native`, `codeigniter-versions`) and compact headers (`laravel-tips` `.page-header`, `problems` bare h1, `ai-roadmap` `.learn-main`)
- Tail JS (sidebar toggle + active-link close) is shared by the template — already present everywhere
- Exceptions: the dark interview pages and `learning/nextjs.html` keep their own layouts; do not inject the shared override into them

## How to add a new page
1. Hub page: create a flat `.html` in root following an existing page, then add it to the `APPS` array in `index.html` with `interest` + `interests`
2. Learning guide: create it inside `learning/` (copy head/style/sidebar from a sibling, keep `../lib/`, `../assets/`, `../index.html` paths, inject the design-system override before `</head>`), then add it to `GUIDES` in `index.html` — not to `learning/index.html`
3. `GUIDES` fields: `shelf`, `file` (relative to `learning/`), `code`, `name`, `sub`, `desc`, `hello`, `level` 1–3, `time`, `routes` (`websites`, `backend`, `data`), `tags`. A new `shelf` also needs an entry in `SHELF_INTEREST` or it falls back to `start`

## Naming
- Root hub pages are flat `.html` files in root; all learning/guide pages live in `learning/`
- File names are kebab-case (e.g. `switchword.html`, `cakephp28.html`)
