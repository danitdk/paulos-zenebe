# Paulos Zenebe Import and Export

Website and admin CMS for an Ethiopian family business that imports medical
equipment and exports home-grown oilseeds, pulses and spices. A rebuild of
`pauloszenebe.com`.

Both milestones are interface-complete and run on fixture data. Nothing is
wired to a backend yet.

- **Milestone 1** - public site: landing page, equipment catalogue, product
  pages, enquiry form.
- **Milestone 2** - admin CMS: dashboard, enquiry inbox, catalogue editor,
  commodities, landing page content, media library, reports, settings....

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # tsc --noEmit
npm run lint
```

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 ·
shadcn/ui on Base UI · Motion · Recharts · TanStack Table v9 · React Hook Form
with Zod · Hugeicons.

## Layout

```
app/
  page.tsx              landing page
  products/             catalogue index and product detail
  admin/                the CMS, behind its own shell
  login/                sign-in, deliberately outside the admin shell
components/
  landing/              one file per landing section
  site/                 header, footer, shared site pieces
  admin/                shell, tables, charts, editors
  motion/               scroll-reveal primitives
  ui/                   shadcn primitives, customised to the design system
lib/
  data/                 all fixture data, typed and commented
  images.ts             image registry, the only place image paths appear
  site.ts               contact details, navigation, the z-index scale
docs/assets.md          photography provenance and replacement checklist
```

## Design system

Defined once in `app/globals.css` and applied everywhere.

**Direction.** "Machined precision": an olive-tinted paper ground, deep olive
ink, and one locked deep-spruce accent. Hairlines are hue-tinted rather than
neutral grey. Elevation is diffused and tinted, never a hard black shadow.

**Shape lock.** One radius system, no exceptions: 6px on buttons and inputs,
8px on cards and images, 11px on bezel shells whose 6px padding gives a 5px
concentric inner core. Nothing is a full pill except genuinely circular
controls (radio, switch, avatar).

**Colour lock.** Exactly one accent. Every call to action, link underline,
active state and focus ring uses it. The admin adds a reserved status scale
(info, warning, success, destructive) that is never reused for chart series.

**Type.** Archivo for display, carrying a width axis so headlines run slightly
expanded; Instrument Sans for body; Geist Mono for anything numeric, applied
through the `data-numeric` attribute so figures align in tables and spec rows.

**Motion.** Physical curves only, no linear or ease-in-out. Scroll entries
animate `transform`, `opacity` and `filter` so they stay on the compositor. The
one pinned sequence is CSS `position: sticky` driven by `useScroll`, with no
scroll library and nothing measured on the main thread. Everything collapses
under `prefers-reduced-motion`.

**Charts.** The palettes in `globals.css` were produced by snapping the brand
hues to steps that pass a categorical validator, not chosen by eye, and are
verified in both modes: lightness band, chroma floor, CVD separation,
normal-vision floor and contrast against the surface. Series identity uses
three fixed slots; the pipeline uses an ordinal one-hue ramp because stage
order is meaningful; nominal bars all take the same hue because bar length
already carries the value. Every chart has a table view. There are no
dual-axis charts.

## Accessibility

Scanned with axe (WCAG 2.1 and 2.2 AA) in both light and dark: no violations on
the landing page, the catalogue index or a product page. The remaining routes
have not been rescanned since the landing page rebuild. Every form control has a
label above it, helper text in the markup and errors below the field. Forms carry
real idle, submitting, error and success states.

Two defects found during that rebuild are worth knowing about, because both were
invisible to a default axe run:

- The scroll-reveal primitives render on the server with `useReducedMotion()`
  false, so the static HTML carries the hidden start state. Dropping the
  animation props after hydration did not clear it, which left every staggered
  item, and the entire hero headline, permanently invisible to anyone browsing
  with reduced motion on. The reduce branches now pair `initial={false}` with an
  explicit resting target.
- The brand mark set its Amharic line in `muted-foreground`, which is tuned for
  the paper ground. The footer renders that mark on `--ink`, where the token
  falls to 2.9:1. It now steps back with opacity and inherits the current
  colour, so it clears AA on both grounds.

## Before this goes live

1. **Put authentication in front of `/admin`.** `app/login` is an interface
   stub. It validates input shape and navigates; it checks no credentials and
   sets no session. `robots.ts` keeps the admin out of search results, which is
   not access control. Anyone with the URL can currently open the admin.
2. **Replace the photography.** Every file in `public/img` is an openly
   licensed placeholder that has not been cleared for commercial use. See
   `docs/assets.md` for provenance and the replacement checklist.
3. **Replace the fixture data.** Every module under `lib/data` carries a header
   saying what is real and what is illustrative. Model designations, lead times,
   specification values and all admin records need to come from the real price
   list and the real inbox.
4. **Replace the references.** The three quotes in `lib/data/content.ts` are
   attributed to invented organisations on purpose, so that no real institution
   is quoted without consent. Swap them for cleared references.
5. **Wire the enquiry form.** `submitEnquiry` in
   `components/landing/quote-form.tsx` is a stub. Replacing that one function
   connects the form; the reference format already matches what the admin inbox
   expects.
6. **Confirm the trade specifications.** Purity, moisture and oil-content
   figures in `lib/data/commodities.ts` follow standard Ethiopian export grades
   but are indicative. Real values are agreed per contract.
