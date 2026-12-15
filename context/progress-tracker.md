# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- **Support page:** complete — `/support` page live at `/support`

## Current Goal

- None (support page done)

## Completed

- **Phase 0:** Boilerplate Next.js app created (`pnpm create next-app@latest .`), Tailwind v4 installed, generic AGENTS.md + context/ templates exist
- **Phase 1:** AGENTS.md + all context/ templates updated ✅
- **Phase 2:** shadcn Base UI initialized (`npx shadcn@latest init`) ✅
- **Phase 2:** framer-motion installed ✅
- **Phase 2:** shadcn button + card + separator components added ✅
- **Phase 2:** Navbar component built (`components/nav/navbar.tsx`) ✅
- **Phase 2:** Hero section built (`components/sections/hero.tsx`) ✅ — badge reads "Coming Soon to the App Store", badge width fixed (`self-start w-fit`), section/element padding reduced
- **Phase 2:** Features grid section built (`components/sections/features.tsx`) ✅
- **Phase 2:** How-it-works section built (`components/sections/how-it-works.tsx`) ✅
- **Phase 2:** Team section built (`components/sections/team.tsx`) ✅
- **Phase 2:** Dynamic team route built (`app/team/[slug]/page.tsx`) ✅
- **Phase 2:** CTA strip section built (`components/sections/cta.tsx`) ✅ — removed redundant "Meet the team" link (Team section precedes CTA); final download CTA only
- **Phase 2:** Footer section built (`components/sections/footer.tsx`) ✅
- **Phase 2:** All sections composed in `app/page.tsx` ✅
- **Phase 2:** Metadata title updated to "FUEL — Find cheaper, safer gas stations nearby" (`app/layout.tsx`) ✅
- **Phase 3:** `tsc --noEmit` passes with zero errors ✅
- **Phase 3:** `pnpm run lint` passes with zero errors/warnings ✅
- **Phase 3:** `pnpm run build` passes (static pages: `/`, `/team/[slug]`) ✅
- **Phase 4:** Root SEO metadata in `app/layout.tsx` ✅ — title template, description, keywords, authors, robots meta, Open Graph, Twitter cards, canonical URL
- **Phase 4:** Page-level metadata in `app/page.tsx` ✅
- **Phase 4:** JSON-LD structured data in `app/page.tsx` ✅ — Organization + WebSite
- **Phase 4:** `public/robots.txt` ✅ (static file served by Next.js)
- **Phase 4:** `public/sitemap.xml` ✅ — static sitemap with /, /coming-soon, /team/noah-goss (replaced app/sitemap.ts for static export compatibility)
- **Phase 5:** Whitespace refined to balanced UI/UX values ✅ — all sections consistent `px-6`, hero `pt-20 pb-24`, grid gap `gap-6`, footer `pt-14 pb-8`, hero badge `self-start w-fit`
- **Phase 6:** Coming-soon page built (`app/coming-soon/page.tsx` + `app/coming-soon/layout.tsx`) ✅ — email capture form, "Notify Me" CTA, Framer Motion entrance, metadata via layout.tsx
- **Phase 6:** All "Download on App Store" buttons rerouted to `/coming-soon` (navbar desktop, navbar mobile, hero, CTA) ✅ — removed `window.open`/`APP_STORE_URL`, using `next/Link` instead
- **Phase 7:** FUEL color tokens added to globals.css (`app/globals.css`) ✅
  - 11 CSS custom properties: olive-base, olive-surface, olive-text-primary, olive-text-muted, olive-success, coral-primary, coral-error, coral-highlight, beige-border, beige-background, beige-text
  - Light mode values: olive `#6b8d58` / coral `#ff6b6b` / beige `#e8e6e3`
  - Dark mode values: muted variants for all tokens
  - Exposed via `@theme inline` as `--color-fuel-*` Tailwind classes
- **Phase 7:** All logo.png Image usages consistent with Hero section ✅
  - `components/nav/navbar.tsx`: `h-8 w-8` → `h-8 w-8 rounded-2xl border border-border shadow-2xl`
  - `components/sections/hero.tsx`: already had `rounded-2xl border border-shadow-2xl` (reference style)
  - `app/coming-soon/page.tsx`: `mx-auto mb-8 h-20 w-20` → `mx-auto mb-8 h-20 w-20 rounded-2xl border border-border shadow-2xl`
- **Phase 8:** Static export configured (`output: "export"` in next.config.ts) ✅
- **Phase 8:** `generateStaticParams` added to `app/team/[slug]/page.tsx` ✅ (required for static export of dynamic routes)
- **Phase 8:** `deploy.ps1` created ✅ — rsync over SSH port 65002 to `u382076499@82.197.83.79:/domains/fuel-us.com/public_html/`, falls back to scp (fixed 3 `$RemoteHost:` variable-reference errors, scp invoked with separate args, local source enumeration with `-Force`, optional `-IdentityFile` + opt-in `-BatchMode`)
- **Phase 8:** `tsc --noEmit` passes ✅
- **Phase 8:** `pnpm run lint` passes ✅
- **Phase 8:** `pnpm run build` passes ✅ (static pages: `/`, `/coming-soon`, `/team/noah-goss`, `/sitemap.xml`)
- **Phase 8:** Site deployed live at `https://fuel-us.com/` via hPanel File Manager drag-n-drop of `out/` contents ✅
- **Phase 9:** Dark mode — `components/theme-provider.tsx` rewritten: init effect runs once (empty deps), theme read via ref (no closure-stale reads), `mounted` guard returns `null` until hydrated, `useTheme` context hook exported, stored value validated (`"light"`|`"dark"`|`"device"`, else `"device"`) ✅
- **Phase 9:** `components/theme-toggle.tsx` now consumes `useTheme` context (no duplicate state); added `type="button"` ✅
- **Phase 9:** `app/layout.tsx`: inline pre-hydration script sets `dark` class from localStorage before first paint; `suppressHydrationWarning` on `<html>` ✅
- **Phase 9:** `pnpm run build`, `pnpm run lint`, `npx tsc --noEmit` all pass ✅
- **Phase 10:** Team section headshot support — roster extracted to `components/team-members.ts` (`image?` optional), cards show `next/Image` headshot or initials fallback ✅
- **Phase 10:** `app/team/[slug]/page.tsx` consumes shared roster with `generateStaticParams` + `notFound` (async `params` per Next.js 16) ✅
- **Phase 10:** `pnpm run lint`, `pnpm run build`, `npx tsc --noEmit` pass ✅
- **Phase 11:** Navbar + Footer moved into `app/layout.tsx` (wrap `{children}`) so they render on every route including `/team/[slug]`; removed duplicates from `app/page.tsx` ✅
- **Phase 11:** `pnpm run lint`, `pnpm run build`, `npx tsc --noEmit` pass ✅
- **Phase 12:** In-view motion — converted all mount-time Framer Motion animations (`animate` on mount) to scroll-triggered (`whileInView` + `viewport={{ once: true }}`) across Hero, Features, HowItWorks, Team, CTA, and Footer sections ✅
- **Phase 12:** `pnpm run lint`, `pnpm run build`, `npx tsc --noEmit` all pass ✅
- **Phase 13:** Team member page (`app/team/[slug]/page.tsx`) — uses `TeamMember` type from `components/team-members.ts`; conditional headshot image or coral initials above a responsive About/Contribution container (`grid-cols-1` at `sm`, `md:grid-cols-2`); metadata + `generateStaticParams` preserved ✅
- **Phase 13:** `pnpm run lint`, `pnpm run build`, `npx tsc --noEmit` all pass ✅
- **Phase 14:** Reduced-motion support — all six sections + team member page use `useReducedMotion()` from Framer Motion; when `prefers-reduced-motion: reduce` is active, `initial` starts at final state and `transition.duration` is 0, so no visible position transitions run ✅
- **Phase 14:** Focus visibility — team member cards reveal immediately (`opacity: 1, y: 0`) when their link receives focus via `onFocus`/`onBlur`, so the focus indicator is never hidden behind a delayed viewport animation ✅
- **Phase 14:** Framer Motion added to team member page via `TeamMemberContent` client component (kept `generateMetadata`/`generateStaticParams` server-side) ✅
- **Phase 14:** `pnpm run lint`, `pnpm run build`, `npx tsc --noEmit` all pass ✅
- **Phase 15:** Fixed header spacing — added `pt-16` to `<main>` in `app/layout.tsx` so all non-home pages clear the fixed `h-16` navbar ✅
- **Phase 15:** Removed per-page `pt-16` from `coming-soon` and `team/[slug]` (handled centrally in layout) ✅
- **Phase 15:** Removed top padding from hero section (`pt-20`, `sm:pt-28`, `lg:pt-32`) so layout's `pt-16` doesn't over-compensate the homepage ✅
- **Phase 15:** `pnpm run lint`, `pnpm run build`, `npx tsc --noEmit` all pass ✅
- **Phase 17:** Section scroll anchors — navbar `handleScroll` threshold refined from `100` to `80` to account for fixed `h-16` navbar; `scroll-margin-[80px]` added to all five sections (Hero, Features, HowItWorks, Team, CTA) so headings aren't hidden behind the fixed navbar when anchors scroll into view ✅
- **Phase 17:** Added `scroll-behavior: smooth` to `html` in `app/globals.css` so all anchor navigation (native clicks, browser back/forward, direct URL hashes) scrolls with easing instead of snapping instantly ✅
- **Phase 17:** `pnpm run lint`, `npx tsc --noEmit`, `pnpm run build` all pass ✅
- **Phase 17:** Reduced-motion override for anchor scrolling — `@media (prefers-reduced-motion: reduce)` sets `scroll-behavior: auto` on `html` in `app/globals.css`, and navbar's `scrollIntoView` uses `behavior: "auto"` when `useReducedMotion()` is active ✅
- **Phase 17:** Fixed invalid Tailwind utility — replaced `scroll-margin-[80px]` with `scroll-mt-[80px]` in all five sections (Hero, Features, HowItWorks, Team, CTA) so headings clear the fixed navbar when anchors scroll ✅
- **Phase 17:** `pnpm run lint`, `npx tsc --noEmit`, `pnpm run build` all pass ✅
- **Phase 16:** Terms & Conditions + Privacy Policy pages — `app/terms/page.tsx` and `app/privacy/page.tsx` built via `components/legal-content.ts` (`TeamMember`-style typed content, `info@fuel-us.com` contact); footer links to `/terms` and `/privacy` added in `components/sections/footer.tsx` ✅ (complete — `lint`, `tsc --noEmit`, `build` all pass)
- **Support page spec:** `docs/specs/0001-support-page/{index.md, rationale.md, verify.md}` written and Ruth audit CLEAN (findings F1–F5 resolved); generates `app/support/metadata.ts` + `app/support/page.tsx` ✅
- **Support page:** `app/support/page.tsx` (Server Component exporting `generateMetadata` for /support title/description/Open Graph + static shell: header, mailto `info@fuel-us.com` contact box, "Return to homepage" `next/Link`), animated FAQ in `app/support/SupportContent.tsx` (`'use client'`, Framer Motion `whileInView`, typed `FAQItem` interface, fuel color tokens), `components/nav/navbar.tsx` + `components/sections/footer.tsx` Support links, `public/sitemap.xml` entry ✅ (complete — `lint`, `tsc --noEmit`, `build` all pass)
- **App Store launch:** All "Download on App Store" buttons (navbar desktop + mobile, hero, CTA strip) now link directly to `https://apps.apple.com/app/fuel-us/id6838975977` via plain `<a target="_blank" rel="noopener noreferrer">` with `buttonVariants` styling; hero badge updated from "Coming Soon to the App Store" to "Available on the App Store" (`components/nav/navbar.tsx`, `components/sections/hero.tsx`, `components/sections/cta.tsx`) ✅ (`lint`, `tsc --noEmit`, `build` all pass)
- **Team roster:** Added Louis Mcswain (`slug: louis-mcswain`, role: UI/UX Engineer) to `components/team-members.ts` and `public/sitemap.xml` (`/team/louis-mcswain`). Route auto-generates via `generateStaticParams()` in `app/team/[slug]/page.tsx` ✅ (`lint`, `tsc --noEmit`, `build` all pass — 11 static routes including `/team/louis-mcswain`)

## In Progress
- None.

## Next Up
- None.

- `next.config.ts` — Added `trailingSlash: true` so static export generates `out/<route>/index.html` (e.g. `out/privacy/index.html`, `out/terms/index.html`) instead of flat `out/<route>.html`. Fixes 403 errors on Hostinger when accessing extensionless URLs like `/privacy` or `/terms` — Apache serves `index.html` natively for directory requests, no `.htaccess` rewrite rules needed. Each route keeps its own `index.html` in its own folder; nothing routes to the homepage.
- `pnpm run lint` passes; `pnpm run build` passes with all routes generating proper `index.html` files.

## Open Questions
- Confirm team member slugs/content to leave as blank stub placeholders
- FUEL logo asset confirmed at `public/img/logo.png` ✅

## Architecture Decisions

- Next.js 16 App Router + TypeScript + Tailwind CSS v4 + pnpm
- shadcn/ui Base UI versions only (unstyled primitives)
- Framer Motion for motion that whispers
- Deploy to Hostinger (static export), not Vercel
- Restrained color system: olive (`#6b8d58`) / coral (`#ff6b6b`) / beige (`#e8e6e3`) tokens
- Team dynamic route `/team/[slug]` left blank for team to fill in
- SEO: Open Graph + Twitter cards + JSON-LD (Organization, WebSite) + public/robots.txt + public/sitemap.xml
- `app/sitemap.ts` replaced with static `public/sitemap.xml` (incompatible with `output: "export"`)
- `app/robots.ts` avoided (Turbopack incompatibility); static `public/robots.txt` used instead
- "Download on App Store" buttons link directly to the live Apple App Store URL (`https://apps.apple.com/app/fuel-us/id6838975977`) since the app is now in the App Store
- Static export: `output: "export"` + `images: { unoptimized: true }` (required for `next/Image` in export mode) + `generateStaticParams` on dynamic routes

## Session Notes

- Branch: `feature/fuel-static-export-deploy` (off `main`, not committed — user handles commits).
- Template work committed to main via PR #1; component work on feature branch.
- All phases complete: templates, components, SEO, whitespace, color tokens, logo consistency, static export, deploy script.
- Fixed `next/Image` + `output: "export"` incompatibility by adding `images: { unoptimized: true }` to next.config.ts
- deploy.ps1 ready for user execution: `./deploy.ps1` builds and rsyncs to Hostinger.
- Fixed 3 PowerShell variable-reference errors in deploy.ps1 (`$RemoteHost:` → `${RemoteHost}:` on lines 59, 96, 104) — now valid `user@host:path` syntax.
- Fixed scp fallback: invokes `scp` directly with separate arguments via `& scp -P ... -r ... ...` instead of passing a command string (which PowerShell treated as a command name).
- Fixed scp local source expansion: enumerates `out/` with `Get-ChildItem -Force` (includes hidden entries) and passes each full path as a separate argument, since OpenSSH scp does not expand local globs like `"$outDir/*"`.
- Fixed scp SSH auth: passes `StrictHostKeyChecking`/`BatchMode` options to scp (was missing entirely), adds optional `-IdentityFile` parameter, and uses `IdentitiesOnly=yes` so ssh-agent doesn't flood Hostinger with too many keys (fixes "Too many authentication failures"). BatchMode is opt-in via `-BatchMode` switch so interactive password/passphrase prompts remain available by default for this user-run deployment.
- Site deployed live at `https://fuel-us.com/` via hPanel File Manager: `pnpm build` → drag-n-drop `out/` contents into `/domains/fuel-us.com/public_html/`.
- **Phase 9:** Dark mode added — created `components/theme-provider.tsx` and `components/theme-toggle.tsx`; wired `ThemeProvider` into `app/layout.tsx`; added theme toggle to `components/nav/navbar.tsx` (desktop + mobile); `pnpm run build`, `pnpm run lint`, `npx tsc --noEmit` all pass.
- **Phase 9 findings fixed:** `theme-provider.tsx` — `localStorage.getItem`/`setItem` wrapped in try/catch (privacy-mode safe); removed mounted guard so children render on first pass (SEO-safe static export). `app/layout.tsx` — pre-hydration inline script converted from raw `<script>` to `next/script` with `strategy="beforeInteractive"` to fix React console error about script tag in React component. `context/progress-tracker.md` updated.
