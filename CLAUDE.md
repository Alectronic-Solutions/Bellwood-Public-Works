# Project: Bellwood Public Works Demo Site

## What this is
A fictional municipal government website built as a portfolio demonstration piece.
It is NOT a real government site and must never be mistaken for one.

## Non-negotiable rules
- Accessibility is the primary requirement. WCAG 2.1 AA and Section 508.
  Every component must pass: keyboard navigation, visible focus states,
  4.5:1 text contrast minimum, semantic landmarks, real alt text, correct
  heading order with no skipped levels.
- A persistent demo disclosure must appear on every page. It lives in the footer
  copyright line (footer.copyright in /content), which reads "This is a
  demonstration website and does not represent a real municipality." It must
  not be removed. A thin bar at the top (SampleBar.tsx) also says it is a sample site; the visitor
  can close that one, so it never replaces the footer line.
- All pages must carry noindex, nofollow meta tags.
- No em dashes anywhere in copy or content.
- No lorem ipsum. Write plausible municipal content.
- Motion is quiet and always respects prefers-reduced-motion (Alec asked for movement on 2026-12-31,
  so this replaces the older "nothing moves by itself" rule). In the street picture, drops land in the
  standing water and the leaves stir: `components/living/` redraws the photograph on a canvas,
  starting a few seconds after load, only on screen, until "Pause motion" (`StillButton`). The camera
  move still answers a click, and phones never load it. Everything else moves only with the scroll, in
  CSS alone (end of `globals.css`): rules and bars draw in, the top photo of an interior page drifts,
  headings and service photos slide up into focus, table rows slide in. Alec asked for these reveals on
  2026-12-31. They use position, blur and clipping, never opacity, and whatever has keyboard focus is
  in place.
- Interior pages take `headerImage` ("/images/headers/x.avif", with an "x-small.avif" beside it for
  phones). `ServiceLinks` (photo and name, from 640 pixel copies in `public/images/thumbs`) and `FilterTabs` (every filter in view) are shared.
- No boxes around lists. Services are a photo and a name, projects are bars on one shared calendar
  (`ProjectBars.tsx`, drawn from the `{month:...}` tokens in each timeline).
- The scroll bar at the right is plain navy on grey (end of `globals.css`). There is no progress line on top: this is a city site.
- Phone numbers inside a sentence go through `PhoneText`, so they are tap-to-call and never split over two lines.
- Divider lines ease out at both ends (`--rule-soft`, `--rule-firm` at the end of `globals.css`; Alec asked
  on 2027-01-01). Buttons and form fields keep a full border. The address names no state or ZIP code.
- No uppercase labels or label lines above headings.

## Stack
Next.js 15 App Router, TypeScript, Tailwind CSS, lucide-react.
Static export (output: 'export') deployed to GitHub Pages under /Bellwood-Public-Works.
The base path comes from the BASE_PATH env var, set only by the deploy job.
No Framer Motion. No shadcn/ui. Components are handcoded.

## Verification
Accessibility is enforced, not just asserted. CI runs lint (including
plugin:jsx-a11y/recommended), tsc --noEmit, the static export, and a Playwright plus
axe-core audit of every page template at desktop and mobile widths. A single violation
blocks the deploy. Run the whole set locally with `npm test`.
Never add a link to a page or document that does not exist; tests/links.spec.ts fails
the build for dead internal links and missing downloads.

## Dates
Content dates in /content are written against the anchor in lib/dates.ts and shifted
forward at build time in whole weeks, so meetings keep their weekday and the site never
shows an empty "Upcoming Meetings" list. Prose that names a date must use a
{date:YYYY-MM-DD} token so the sentence moves with the record. Every authored date must be
on or before the anchor: a notice is never posted in the future.
Records tied to the calendar (winter storms, summer programs, holiday closures) are
marked `seasonal: true` and shift in whole 52-week years instead, with {seasonal:...}
tokens, so they never land in the wrong season. Project timelines use {month:...}
tokens. The holiday closure notice is computed from the observed holiday calendar in
lib/dates.ts. tests/content.spec.ts enforces these rules.

## Design direction
This is a government site, not a premium agency site. Light background,
high contrast, plain and institutional. Restrained and legible over stylish.
Reference the U.S. Web Design System patterns in spirit, do not copy its assets.

Palette (CSS variables, defined once in globals.css):
--gov-navy: #1B3A5C      primary
--gov-blue: #2E5C8A      links and interactive
--gov-slate: #4A5568     body text
--gov-border: #D6DBE1    rules and dividers
--gov-bg: #FFFFFF        page background
--gov-surface: #F4F6F8   cards and secondary surfaces
--gov-alert: #B45309     notices and warnings
--gov-success: #15803D   confirmations

Typography: Public Sans for everything, self-hosted, not loaded from a CDN.
It is the open source font used across US federal government sites.

## Content architecture
All content lives in typed data files under /content so it can be swapped
per variant. No hardcoded content inside components.
- /content/services.ts
- /content/notices.ts
- /content/meetings.ts
- /content/forms.ts
- /content/problems.ts (the six problems in the street picture, with their positions)
- /content/chat.ts (chat wording)
- /content/en.ts and /content/es.ts for UI strings

The chat reads public/chat-profile.json. Rebuild it after changing phones, hours or services.

## Forms, chat and security (Alec, 2027-01-01)
- Every form is for trying out. It checks the answers, then opens one window ("Thank you. If you like this demo, contact Alec."
  with the text and email links). It also says nothing was sent or saved, because nothing is. `ThankYou.tsx` is the window; the same one is on every demo.
- The chat opens from a plain "Ask a question" link that sits flat on the bottom edge, and from the same link in the footer
  (`data-chat-slot`).  No bubble, icon or shadow. The link hides while the footer one is on screen.
- The build ends with `scripts/secure.mjs`. It writes a security policy into every page (only this site's own scripts run, each named by its
  hash, and no form can post anywhere) and into `out/_headers`. A new outside address has to be added there or the browser blocks it.
- Before publishing: `npm audit` shows 0, axe finds nothing on any page, and the keyboard focus is never under the header or the chat link.
  In Windows high contrast a filled button keeps an edge and a chosen one keeps its own colour (end of `globals.css`).
- PDFs are written at build time as tagged, accessible files (PDF/UA-1) by `lib/pdf/pdf.ts` from `lib/documents.ts`, `content/form-fields.ts` and `content/meeting-records.ts`, with no package. Real headings, tables, reading
  order and labelled boxes that can be filled in. After changing them, check with veraPDF and look at the pages.
- `content/forms.ts` lists each file's true size, and a test compares them.

## Working style
Provide complete file replacements. Never partial edits, snippets, or
find-and-replace instructions.
