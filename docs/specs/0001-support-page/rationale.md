# Rationale — 0001 · support page

**Date**: 2026-12-07
**Authorized by**: User (Product Owner)

## Context

The FUEL landing page has `/terms` and `/privacy` legal pages but no support page. Visitors who need help have no clear path to contact the team. A support page closes this gap and matches the established page pattern.

## Options considered

- **Chosen option**: Server Component page at `app/support/page.tsx` exporting `generateMetadata` (title/description/Open Graph) with a static shell (header, mailto contact link, "Return to homepage" link), plus a `'use client'` `SupportContent` component rendering the typed FAQ section with Framer Motion `whileInView` animation, following the `/terms`/`/privacy` pattern.
  - Reason: Matches existing conventions, server-adjacent pattern (static content, metadata, contact link), `'use client'` is explicitly permitted by `code-standards.md` for Framer Motion, static-export compatible.
- **Rejected option**: Pure Server Component (no `'use client'`).
  - Reason: R5 requires Framer Motion `whileInView`, which is client-side Intersection Observer behavior and cannot run in a pure Server Component.
- **Rejected option**: Client-side contact form with form submission.
  - Reason: Out of scope — no backend/auth per `context/project-overview.md`; would require API routes and form handling infrastructure.
- **Rejected option**: External help desk / Zendesk link.
  - Reason: Introduces third-party dependency and external tracking; not aligned with the restrained, self-contained marketing site.

## Rationale

The support page is primarily a content page with one interactive requirement (Framer Motion scroll animation). Using `'use client'` for the page is the simplest, most consistent approach (matches `coming-soon` which is also `'use client'` with Framer Motion). The FAQ section provides self-service answers, reducing support volume. The mailto link to `info@fuel-us.com` (the confirmed support contact) gives visitors a direct path to the team.

The nav bar's `Support` link is handled separately from the `NAV_LINKS` scroll-to loop because the loop's `e.preventDefault()` + `scrollToSection` only works for same-page `#` anchors — a cross-page `/support` link must use plain `next/Link` navigation. The footer already handles page links correctly, so adding `/support` there is straightforward.

## References

- `context/project-overview.md` — scope (no backend/auth)
- `context/architecture.md` — invariants (stable section ids, next/Link, next/Image, no hardcoded hex)
- `context/ui-context.md` — color tokens, typography scale
- `context/code-standards.md` — server component defaults, explicit types, `'use client'` allowed for Framer Motion
- `app/terms/page.tsx` — reference pattern for legal/support pages
- `app/privacy/page.tsx` — reference pattern for legal/support pages
- `app/coming-soon/page.tsx` — reference for `'use client'` + Framer Motion pattern
- `components/legal-content.ts` — LEGAL_CONTACT_EMAIL = info@fuel-us.com
- `app/support/page.tsx` — page-level `generateMetadata` for /support exported from the Server Component route file (page.tsx itself is server-side; animated FAQ lives in `'use client'` `app/support/SupportContent.tsx`)
