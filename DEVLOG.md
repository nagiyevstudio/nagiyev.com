# DEVLOG.md — Nagiyev Studio

> **MANDATORY:** Every agent working on this project MUST update this file after completing ANY task.
> Do NOT skip this. No exceptions.

## How To Update

1. Complete a task from `IMPLEMENTATION_PLAN.md`
2. Check the box `[ ]` → `[x]` in the implementation plan
3. Add ONE line to this file at the TOP of today's date section
4. Format: `[YYYY-MM-DD] phase/task-id — short description of what was done`

**Rules:**
- Newest entries at the TOP within each date section
- One line per entry — be concise, no paragraphs
- Include phase number and task reference so it's traceable
- If a task was blocked or failed, log it too: `[YYYY-MM-DD] phase/task-id — BLOCKED: reason`
- If you made a design/code decision during a task, log it: `[YYYY-MM-DD] phase/task-id — DECISION: what and why`

## 2026-12-08

[2026-12-08] docs/refresh — AGENTS.md was stale: domain row said `nagiyevstudio.com` (dead) and status said "Planning complete, Phase 0 next" although the site is live. Corrected to `www.nagiyev.com` (apex is a byte-identical server alias), live status with the 23 genuinely open tasks, and an accurate file tree (no `about.astro` route, `projects/[...slug].astro`, `tokens.css`, `clients` collection, `llms.txt.ts`, `.htaccess`). IMPLEMENTATION_PLAN: sitemap/robots marked verified against the live site; the `.htaccess` 404 claim corrected.
[2026-12-08] bugfix/404 — Live site served Apache's default "Not Found" page instead of the designed `404.html`. No `.htaccess` existed on the server even though the plan claimed one was configured. Added `ErrorDocument 404 /404.html`.
[2026-12-08] release/2026-12-08 — Released and verified live: `/llms.txt` 200 with `text/plain; charset=utf-8`, canonical/og/JSON-LD/sitemap all on `www.nagiyev.com`, real footer contacts, AZ title "Rəqəmsal Sistemlər və AI". Commits `018aff1`, `9e54571` → GitHub Actions FTPS deploy succeeded.
[2026-12-08] bugfix/az-title — `divisions/az/digital-systems-ai.md` title was still English ("Digital Systems & AI") while the other two AZ divisions were translated; set to "Rəqəmsal Sistemlər və AI", matching the existing fallback in `az/digital-systems-ai.astro`. Fixes the AZ page `<title>`, the AZ homepage direction card and the llms.txt entry. EN title unchanged.
[2026-12-08] feat/llms-txt — Added generated `/llms.txt` (llmstxt.org v2.1) via `src/pages/llms.txt.ts`: H1 + blockquote + `Base URL:` + notes, then H2 sections Directions / Case studies / Studio / Azərbaycan dili. Built from the divisions and projects collections so it cannot go stale; 22 links, every one verified against a real file in `dist`. Added `public/.htaccess` with `AddCharset utf-8 .txt` — the server had no `.htaccess` at all, and Apache was serving `text/plain` without charset, which mangles Azerbaijani text for clients that default to ISO-8859-1.
[2026-12-08] maint/deps — Updated astro 7.3.1→7.4.14, @astrojs/sitemap 3.7.4→3.7.7, @iconify-json/lucide 1.2.130→1.2.165 + `npm audit fix` for transitive deps. Closed all 9 advisories (7 high, 2 moderate: astro XSS, devalue, sharp/librsvg, vite, zod, undici, svgo, source-map-js, smol-toml); `npm audit` now 0. Verified Node engine floor 22.23.4 against CI `node-version: '22'` (resolves to v22.23.5). Rebuild clean: 23 pages, 22 sitemap URLs, icons render.
[2026-12-08] bugfix/contacts — Footer contact links were empty placeholders (`https://wa.me/`, `https://t.me/`, `tel:+994`); filled with the real values from /contact. Telegram href on /contact and /az/contact pointed to `t.me/nagiyevstudio`, which does not exist (verified: Telegram returns an empty stub) while the label read `@faiknagiyev`; corrected href to `t.me/faiknagiyev` in both locales.
[2026-12-08] bugfix/seo-domain — DECISION: canonical host is `https://www.nagiyev.com` (apex `nagiyev.com` serves byte-identical content; author chose canonical tag only, no 301). `astro.config.mjs` site, robots.txt Sitemap and all 22 sitemap URLs pointed at `nagiyevstudio.com`, a domain that does not resolve. BaseLayout now derives canonical/og:url/JSON-LD url+logo from `Astro.site` instead of four hardcoded strings.
[2026-12-08] bugfix/og-image — `og:image` was a relative path, so social crawlers could not resolve it; made absolute and added the missing `twitter:image`. Local `dist` was stale (pre-favicon build); rebuilt.

## 2026-09-07

[2026-09-07] maint/deps — Updated project dependencies to latest versions (astro 7.3.1, @astrojs/sitemap 3.7.4, @iconify-json/lucide 1.2.130). Verified zero vulnerabilities and clean static build.

## 2026-07-11

[2026-07-11] bugfix/modal-dots — Placed modal logo and division pill badges side-by-side using flex layout to align them with the close button and maintain a premium balanced layout.
[2026-07-11] phase/3.2 — Created Inno Capital Investment Company client card (EN/AZ) and copied brandbook logo from user's Desktop.
[2026-07-11] phase/2.2 — DECISION: Replaced static client logo grids on all division pages (EN/AZ) with interactive Client Cards (glowing indicator dots for multidisciplinary scope + backdrop-blurred detailed overlays). Created "clients" content collection and template.

## 2026-06-17

[2026-06-17] phase/3.2 — Replaced placeholder client logos on all 3 division landing pages (both EN and AZ locales) with the real client logos (1.jpg to 10.jpg) supplied in the respective public/images/clients folders.

## 2026-05-22

[2026-05-22] bugfix/i18n-routing — Fixed language switcher active state, resolved translation mapping fallback strings on AZ index and work pages, and corrected the collection filtering and slug prefix stripping logic in all product-design and media-production division pages for both EN and AZ locales.
[2026-05-22] phase/3.2 — DECISION: Rewrote Astronomy.az project files (EN/AZ) to use pure markdown body for editorial prose instead of forcing content into dense layout grids (core_systems, technical_layers). Kept it compact and readable per the raw content spec.
[2026-05-22] bugfix/screenshots — Fixed aspect ratio layout bug; made screenshot wrapper support horizontal and vertical orientations dynamically.
[2026-05-22] phase/3.2 — Created the English project case study for Astronomy.az based on raw content, structuring its custom parameters to match our premium layouts perfectly.
[2026-05-22] phase/2.1 — Deleted two placeholder template projects ("Corporate Vision Campaign" and "Finance Tracker") and cleaned up all references/markdown files across both EN/AZ locales.
[2026-05-22] phase/2.2 — Designed and added a beautiful, minimalist client logo grid section to all 3 division pages, and generated corresponding high-quality placeholder PNGs in specific image folders.

## 2026-05-18

[2026-05-18] phase/3.1 — Created CONTENT_GUIDE.md containing frontmatter schemas, directory structures, and instructions for adding projects, divisions, and pages in both EN and AZ locales.

[2026-05-18] phase/1-2 — Filled implementation gaps: installed @astrojs/sitemap and configured robots.txt; created ClientLogo, Gallery (with vanilla JS lightbox), TagList components; created 404 page; implemented /work and /az/work listing pages.
[2026-05-18] phase/0-2 — Reviewed project files and updated IMPLEMENTATION_PLAN.md to mark completed tasks across routing, layouts, homepage, division pages, and contact page.

## 2026-05-17

[2026-05-17] phase/4.3 — Configured automated GitHub Actions FTPS Deploy workflow in .github/workflows/deploy.yml (uses Node 22 for Astro compatibility, builds Astro site, deploys securely to port 21 using FTPS protocol).
[2026-05-17] phase/3.2 — Fully translated the Media Production division landing page and content collection to Azerbaijani, ensuring complete visual and informational parity with the English source of truth.
[2026-05-17] phase/3.2 — Fully translated the Digital Systems & AI division projects (AzerScope, Logitaka, Phi) into Azerbaijani, matching metadata schemas and body layouts. All AI/systems projects are now fully localized (EN/AZ).
[2026-05-17] phase/3.2 — Created NoBo project pages (EN + AZ): structured markdown from raw content, adapted template to simpler project scope (no AI layer, no mobile-first screenshots, desktop-first CRM framing). Routes /projects/nobo/ and /az/projects/nobo/ both return 200. Image directory created at public/images/projects/nobo/.
[2026-05-17] phase/2.1 — Refined homepage Hero section layout: switched dark overlay to a premium bright/light overlay (opacity adjusted backdrop blur), styled the logo badge with brand-blue translucent theme, and transformed the title and secondary buttons to dark slate for high contrast.

## 2026-05-16

[2026-05-16] phase/1.4/2.4 — Created ProjectLayout template with premium aesthetics, handling rich frontmatter fields. Expanded projects schema for hero, core systems, technical depth, AI layer, etc. Converted AzerScope raw content into structured markdown. Added dynamic route `[...slug].astro` for projects.

## 2026-05-15

[2026-05-15] phase/2.2 — Redesigned Digital Systems & AI page: Switched to BaseLayout directly to support full-page hero (matching homepage), integrated all raw prose into a premium `focus-areas` grid with Lucide icons, added scroll-reveal animations, and structured value propositions. Ensures enterprise-grade visual parity with the homepage.
[2026-05-15] phase/2.2 — Digital Systems & AI division page: expanded content.config.ts schema (hero_headline, hero_supporting, good_fit, experience_summary, cta fields), filled digital-systems-ai.md with full real content from raw notes, rebuilt page with 6 sections: hero, services strip, capabilities grid, experience prose, good-fit checklist, CTA. EN only.
[2026-05-15] phase/2.2 — DECISION: Division page body markdown renders long-form prose (3 subsections: What Is, Industrial Systems, CRM Logic, AI & Automation). Structured data stays in frontmatter, prose in body — clean separation.

[2026-05-15] phase/2.1 — Refined homepage hero: restored background image visibility and added readable overlay. Maintained premium typography and collections integration.
[2026-05-15] phase/2.1 — Implemented premium homepage design: Hero section and Core Directions with Lucide icons.

[2026-05-15] infra/git-setup — Initialized git repository, created .gitignore, linked to remote nagiyev.com.git and pushed main branch.

[2026-05-15] 0.2-0.4 — All content collections defined (projects, divisions, pages) with schemas. Sample content created. Build clean.
[2026-05-15] planning — Rewrote implementation plan: Astro static site replaces PHP+MySQL+React stack. ~75 tasks (was ~140). No backend, no DB, no admin panel.
[2026-05-15] planning — Decisions: Astro + Markdown content collections, EN/AZ i18n, single domain, no CDN, no React, no contact form, direct WA/TG/phone links only.

## 2026-05-14

[2026-05-14] planning — Initial project discussion: positioning as studio, 3 contours, tech stack decisions
[2026-05-14] planning — Architecture decided: React+Vite (static) + pure PHP API + MySQL 8.0, shared hosting
[2026-05-14] planning — Decisions resolved: JWT auth, custom CSS, no SSR, EN/AZ i18n, no contact form, no analytics
[2026-05-14] planning — Domain structure: main (frontend), api (backend+admin), cdn (media)
[2026-05-14] planning — DB schema finalized: 9 tables, all text fields bilingual (_en/_az)
[2026-05-14] planning — API endpoints finalized: public + admin, ~50 endpoints
[2026-05-14] planning — Homepage structure: hero, 3 divisions, selected work, philosophy, clients, about preview, CTA
[2026-05-14] planning — Implementation plan created: 4 phases, ~140 tasks
[2026-05-14] docs — Created AGENTS.md (cold start), PROJECT_PLAN.md, HOMEPAGE_STRUCTURE.md, DB_SCHEMA.md, API_ENDPOINTS.md, IMPLEMENTATION_PLAN.md, DEVLOG.md
[ 2 0 2 6 - 0 5 - 1 5 ]   b u g f i x / a n i m a t i o n s      F i x e d   C S S   t r a n s i t i o n   o v e r r i d e s   a n d   F O U C   f o r   s c r o l l - r e v e a l s .   R e p l a c e d   t r a n s f o r m   w i t h   t r a n s l a t e   f o r   h o v e r   e f f e c t s .  
 [ 2 0 2 6 - 0 5 - 1 5 ]   i n f r a / i m a g e s      M o v e d   s r c / a s s e t s / i m a g e s   t o   p u b l i c / i m a g e s   t o   c o r r e c t l y   s e r v e   s t a t i c   a s s e t s   r e f e r e n c e d   b y   a b s o l u t e   U R L s   i n   m a r k d o w n   f r o n t m a t t e r .   U p d a t e d   A G E N T S . m d .  
 [ 2 0 2 6 - 0 5 - 1 5 ]   i n f r a / a s t r o - u p g r a d e      U p g r a d e d   A s t r o   t o   6 . 3 . 3   a n d   V i t e   t o   v 7 .   U p d a t e d   c o n t e n t . c o n f i g . t s   t o   i m p o r t   z o d   f r o m   a s t r o / z o d .   B u i l d   c o n f i r m e d   s u c c e s s f u l .  
 