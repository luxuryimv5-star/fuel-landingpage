# 0001 · support page

**Status**: Proposed
**Date**: 2026-12-07
**Authorized by**: User (Product Owner)

## Summary

A new `/support` page for the FUEL landing page marketing site. Provides visitors with a way to contact the FUEL team (support email `info@fuel-us.com`) and find answers to common questions about the app. Fits the existing legal/marketing page pattern alongside `/terms` and `/privacy`.

## Requirements

- **R1**: A new page at `app/support/page.tsx` with a stable `id="support"` on its `<main>` element.
- **R2**: Page displays the support contact email `info@fuel-us.com` as a mailto link.
- **R3**: Page includes a FAQ section with at least 3 common support questions and answers. FAQ items use an explicit TypeScript interface (`readonly id: string; readonly question: string; readonly answer: string;`) — no `any`, no implicit types — following the typed `LegalDocument`/`LegalSection` pattern in `components/legal-content.ts`.
- **R4**: Page uses the restrained FUEL color palette (olive/coral/beige) via CSS tokens — no hardcoded hex.
- **R5**: Page uses Framer Motion `whileInView` scroll animation with `prefers-reduced-motion` support.
- **R6**: Page is mobile-designed — readable type, touch targets, stacked layout.
- **R7**: Page metadata (title, description, Open Graph) set via `generateMetadata` exported from `app/support/page.tsx` (Server Component route file), since `generateMetadata` is not supported in the `'use client'` page — metadata must be exported from a server route file, not a `metadata.ts` sidecar.
- **R8**: "Return to homepage" link via `next/Link` at bottom of page.
- **R9**: Footer includes a "Support" link to `/support` (plain `next/Link`, page navigation — footer already handles page links correctly). Nav bar includes a "Support" link to `/support` that bypasses the scroll-to-anchor handler (see Build plan, step 5).
- **R10**: `/support` added to `public/sitemap.xml`.

## Decision

**Page type**: `app/support/page.tsx` is a Server Component exporting `generateMetadata` (R7) plus the static page shell; the animated FAQ content lives in `app/support/SupportContent.tsx`, a `'use client'` component using Framer Motion `whileInView` (client-side Intersection Observer, required by R5). Static content otherwise — no form, no backend. `metadata.ts` is not used — Next.js does not discover `generateMetadata` from a `metadata.ts` sidecar alone, so metadata must be exported from the server route file itself.

**Styling**: Tailwind utility classes with FUEL CSS custom property tokens (`--color-fuel-coral-primary`, `--color-fuel-beige-background`, `--color-fuel-beige-border`, etc.).

**Layout**: `max-w-2xl mx-auto` article container matching `/terms` and `/privacy` pages.

**Contact method**: mailto link only — no form (out of scope: no backend/auth per `context/project-overview.md`).

Rationale: The support page follows the established pattern of `/terms` and `/privacy` — a typed content page with metadata, contact link, and "Return to homepage" navigation. The Framer Motion animation requires `'use client'` per `code-standards.md`. No new dependencies or infrastructure needed.

## Build plan

1. [ ] Create `docs/specs/0001-support-page/{index.md, rationale.md, verify.md}`
2. [ ] Update `context/progress-tracker.md` (spec complete, submitted to Ruth for audit)
3. [ ] Submit spec to Ruth for audit; fix findings until CLEAN
4. [ ] Implement `generateMetadata(): Promise<Metadata>` in `app/support/page.tsx` (Server Component, /support title/description/Open Graph, following `app/terms/page.tsx` pattern)
5. [ ] Implement `app/support/page.tsx` server shell (header, `mailto:${LEGAL_CONTACT_EMAIL}` contact box, "Return to homepage" `next/Link`) + animated FAQ in `app/support/SupportContent.tsx` (`'use client'`, Framer Motion `whileInView` with `prefers-reduced-motion`, typed `FAQItem` interface, fuel color tokens)
6. [ ] Add "Support" link to `components/nav/navbar.tsx` — render it as a plain `next/Link` to `/support` outside the `NAV_LINKS` scroll-to loop (the loop's `onClick`/`e.preventDefault()`/`scrollToSection` only works for same-page `#` anchors; a cross-page `/support` link must navigate normally)
7. [ ] Add "Support" link to `components/sections/footer.tsx` NAV_LINKS (footer already uses plain `next/Link` for page links like `/terms` and `/privacy`)
8. [ ] Add `/support` entry to `public/sitemap.xml`
9. [ ] Run `pnpm run build`, `pnpm run lint`, `npx tsc --noEmit` — all pass
10. [ ] Update `context/progress-tracker.md` (implementation complete, verification passed)

## Consequences

- New page `/support` accessible to all visitors (public marketing site, no auth).
- Nav and footer gain a new link; minor UI surface expansion.
- No changes to protected files (`package.json`, `next.config.ts`).
- No backend, database, or form submission — support is email-only via mailto.

## Follow-up

- None.

## Rationale

See `docs/specs/0001-support-page/rationale.md`.
