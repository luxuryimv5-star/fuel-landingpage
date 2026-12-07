# Verify: support page · spec 0001 · updated 2026-12-07

## UI / manual

- [ ] `/support` page metadata (title/description/Open Graph) renders via `generateMetadata` exported from the server `app/support/page.tsx` → AC-1
- [ ] `/support` page loads with heading "Support — FUEL" → AC-2
- [ ] Support contact email `info@fuel-us.com` renders as a mailto link → AC-3
- [ ] FAQ section with at least 3 questions/answers renders → AC-4
- [ ] Page uses fuel color tokens (no hardcoded hex) → AC-5
- [ ] Framer Motion `whileInView` animation present with reduced-motion guard → AC-6
- [ ] Mobile layout readable with touch-friendly targets → AC-7
- [ ] "Return to homepage" link via `next/Link` present → AC-8
- [ ] Footer includes "Support" link to `/support` → AC-9
- [ ] Nav bar includes "Support" link to `/support` that navigates normally (not scroll-to) → AC-10
- [ ] `public/sitemap.xml` includes `/support` entry → AC-11

## Commands

- [ ] `pnpm run build` → passes → AC-12
- [ ] `pnpm run lint` → passes → AC-13
- [ ] `npx tsc --noEmit` → passes → AC-14

## Acceptance-criteria coverage

- AC-1 … covered by UI check 1
- AC-2 … covered by UI check 2
- AC-3 … covered by UI check 3
- AC-4 … covered by UI check 4
- AC-5 … covered by UI check 5
- AC-6 … covered by UI check 6
- AC-7 … covered by UI check 7
- AC-8 … covered by UI check 8
- AC-9 … covered by UI check 9
- AC-10 … covered by UI check 10
- AC-11 … covered by UI check 11
- AC-12 … covered by `pnpm run build`
- AC-13 … covered by `pnpm run lint`
- AC-14 … covered by `npx tsc --noEmit`
