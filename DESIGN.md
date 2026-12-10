---
name: AKAI Hub
description: AKAI Distributors' own work app, night-blue glass lit by one amber glow
colors:
  amber: "#ffb547"
  amber-light: "#ffd27a"
  amber-ink: "#2b1700"
  amber-soft: "#fff4dc"
  amber-line: "#f3d9a6"
  amber-deep: "#7a4a00"
  blue: "#3d6bff"
  blue-deep: "#2348c9"
  sky: "#6f9bff"
  mint: "#45d6a0"
  mint-deep: "#0f7a52"
  mint-light: "#8ff0c8"
  coral: "#ff8a6b"
  coral-deep: "#b93a22"
  coral-light: "#ffc2b3"
  ice: "#dfe6ff"
  amber-gloss: "#f59d2a"
  amber-rim: "#d9831c"
  group-match-top: "#9dbbff"
  group-service-base: "#1fae78"
  group-perf-top: "#ffc0ae"
  group-perf-base: "#f0684a"
  group-tools-base: "#c9d4f7"
  group-home-top: "#5b84ff"
  navy-0: "#050b26"
  navy-1: "#0a1745"
  navy-2: "#12297a"
  navy-3: "#1d3fa8"
  text: "#f2f5ff"
  text-2: "#c3cdef"
  text-3: "#9aa8d6"
  ink: "#0d1533"
  ink-2: "#384265"
  ink-3: "#5a6488"
  line-plate: "#dde3f1"
  field-border: "#c3cbe0"
  soft: "#f3f6fd"
  plate: "#ffffff"
  glass-line: "rgba(255,255,255,.14)"
  glass-line-2: "rgba(255,255,255,.22)"
typography:
  display:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(46px, 5vw, 64px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.04em"
  display-opening:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(54px, 8vw, 92px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.04em"
  wordmark-line:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(14px, 1.35vw, 18px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.44em"
  wordmark-line-opening:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(15px, 1.9vw, 22px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.44em"
  headline:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(30px, 3.4vw, 44px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  page-title:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  section-heading:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(24px, 5vw, 32px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  card-heading:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    letterSpacing: "-0.015em"
  block-heading:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    letterSpacing: "-0.01em"
  title:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  card-title:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    letterSpacing: "-0.01em"
  body:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  input:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 400
  label:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0em"
  caption:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "12.5px"
    fontWeight: 500
    lineHeight: 1.3
  count:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1
  code:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.14em"
rounded:
  sm: "10px"
  md: "12px"
  lg: "14px"
  bar: "16px"
  panel: "18px"
  tile: "20px"
  group: "22px"
  orb-sm: "11px"
  orb: "13px"
  orb-lg: "15px"
  sheet: "24px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "28px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.amber-ink}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "46px"
    typography: "{typography.label}"
  button-blue:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.plate}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "46px"
  button-glass:
    backgroundColor: "rgba(255,255,255,.08)"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "46px"
  button-load:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.blue-deep}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "46px"
  button-plain:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "46px"
  button-danger:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.coral-deep}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "46px"
  button-small:
    rounded: "{rounded.sm}"
    padding: "0 13px"
    height: "38px"
  input:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
    height: "48px"
  code-input:
    backgroundColor: "rgba(4,10,36,.5)"
    textColor: "{colors.plate}"
    typography: "{typography.code}"
    rounded: "{rounded.lg}"
    padding: "0 56px 0 18px"
    height: "56px"
  plate:
    backgroundColor: "rgba(255,255,255,.96)"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "22px"
  glass-panel:
    backgroundColor: "rgba(255,255,255,.09)"
    textColor: "{colors.text}"
    rounded: "{rounded.group}"
    padding: "8px 8px 10px"
  chip:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "32px"
  nav-tab-active:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.amber-ink}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "40px"
  group-orb:
    rounded: "{rounded.orb}"
    size: "42px"
  group-orb-tile:
    rounded: "{rounded.orb-lg}"
    size: "48px"
  group-orb-rail:
    rounded: "{rounded.orb-sm}"
    size: "34px"
  group-orb-sales:
    backgroundColor: "{colors.amber-gloss}"
    textColor: "{colors.ink}"
  group-orb-match:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.ink}"
  group-orb-service:
    backgroundColor: "{colors.group-service-base}"
    textColor: "{colors.ink}"
  group-orb-perf:
    backgroundColor: "{colors.group-perf-base}"
    textColor: "{colors.ink}"
  group-orb-tools:
    backgroundColor: "{colors.group-tools-base}"
    textColor: "{colors.ink}"
  group-orb-home:
    backgroundColor: "{colors.blue-deep}"
    textColor: "{colors.plate}"
---

# Design System: AKAI Hub

## Overview

**Creative North Star: "The Watch on the Display Stand"**

A night-blue glass workspace lit by one amber glow, the way a watch sits under a single warm spot on a showroom stand. Every screen sits on the same deep navy field with soft glossy orbs drifting in it and one amber light rising from the upper right. Over that field, frosted glass carries navigation and grouping; wherever someone types or reads a table, the glass turns into a bright frosted plate with dark ink. The world is a working product first: aligned controls, plain DM Sans headings, generous touch targets, and nothing that waits on decoration.

The one authored moment is the opening: a real-time gold watch, ray-marched in WebGL and showing the device's own time, turns into place over the amber glow while AKAI DISTRIBUTORS rises beneath it. After two seconds it glides aside to make room for the sign-in card. Every other motion is a short, quiet answer to a tap. The world refuses the earlier painted-signboard look, grey SaaS cards and neon-on-black.

**Key Characteristics:**
- One deep navy field behind everything, with a single amber light and blurred blue orbs.
- Two surface materials only: navy-tinted frosted glass for structure, bright white plates for work.
- Amber is the one warm voice: the main action, the active tab, the focus ring, the selection.
- Glossy, lit-from-top-left objects (orbs, the AD roundel, group chips, status lamps), never flat icon tiles.
- DM Sans, self-hosted, for every word on screen and on the downloaded bills.

## Colors

A cold navy-and-blue night with exactly one warm light, plus three small signal hues kept for group identity and status.

### Primary
- **Showroom Amber** (amber): the one main action per screen, the active top-nav pill and admin nav item, the phone tab bar's active tab, the focus ring, text selection and badges. Drawn as a vertical gloss from Amber Glow to a deeper orange (`#f59d2a`) at the bottom edge.
- **Amber Glow** (amber-light): the bright core of the light, the top of amber gradients, the DISTRIBUTORS line of the wordmark, warnings and amber emphasis set on navy.
- **Amber Ink** (amber-ink): the only text colour allowed on amber.
- **Amber Wash** (amber-soft), **Amber Edge** (amber-line), **Deep Amber** (amber-deep): the light amber surfaces on plates and bills: totals rows, the delivery and order number box (a wash fading to `#fffbeb`), positive balance chips and the barcode-mode badge. Deep Amber is their text; Amber Edge their border.
- **The amber light** is always the same falloff, a warm core fading to clear orange: on the hub scene `rgba(255,196,96,.5)` to `rgba(255,150,40,.18)` at 38% to clear at 66%; the sign-in glow `rgba(255,170,60,.42)` to `rgba(255,150,40,.16)` at 38% to clear at 68%; the watch halo `rgba(255,186,90,.42)` to `rgba(255,150,50,.16)` at 34% to clear at 64%. Tints of Showroom Amber at 20–38% are its selection, focus halo and active-row fills.

### Secondary
- **Dial Blue** (blue): secondary filled buttons (step navigation, Next, label printing), focus borders on plate fields, checkbox accents. Rendered as a gloss from `#3a64ec` to `#1f47cf`.
- **Deep Dial Blue** (blue-deep): links and accent values on plates, the outline of the quieter "load list" action.
- **Sky** (sky): links on navy, and the match group's identifying colour.

### Tertiary (signal and group hues)
- **Mint** (mint) and **Deep Mint** (mint-deep): online lamp, done steps, success buttons, "Open" chips; Deep Mint for text and fills on plates.
- **Coral** (coral) and **Deep Coral** (coral-deep): offline lamp and the performance group; Deep Coral for danger text and outlines on plates.
- **Ice** (ice): the tools group.
- **Light Mint** (mint-light) and **Light Coral** (coral-light): success and error text set straight on the navy (cache status, sign-in error, "Open" chip, toasts).

### Group orb stops
Each group orb is a 160-degree gloss from a light top stop to a deeper base, under a white specular at the top left. These pairs are the Group Colour Rule's values: sales Amber Glow to **Amber Gloss** (amber-gloss, also the bottom of the amber button); match **Match Top** (group-match-top) to Dial Blue; service Light Mint to **Service Base** (group-service-base); performance **Performance Top** (group-perf-top) to **Performance Base** (group-perf-base); tools white to **Tools Base** (group-tools-base); home **Home Top** (group-home-top) to Deep Dial Blue with a white glyph. **Amber Rim** (amber-rim) is the lower edge of the AD roundel and the waiting lamp.

### Neutral
- **Midnight** (navy-0) through **Royal Navy** (navy-3): the field. Navy-1 backs code blocks and the re-download bar; Navy-2 fills dark table headers and item badges.
- **The field gradient** is one radial from a lit royal blue at the top right down to Midnight, with three tunings of the same stops: hub scene `#1a3591` 0%, `#0d1d5c` 38%, `#071235` 70%, Midnight 100%; sign-in screen, slightly brighter, `#1c3897` 0%, `#0e1f63` 36%, `#081440` 66%, Midnight 100%; section pages `#1a3591` 0%, `#0d1d5c` 40%, `#081440` 76%, Midnight 100%. A blue glow `rgba(61,107,255,.38)` sits at the lower left.
- **Moonlight** (text), **Mist** (text-2), **Dusk** (text-3): light text tiers, used only on the navy field and on glass.
- **Ink** (ink), **Slate Ink** (ink-2), **Faded Ink** (ink-3): dark text tiers, used on plates, fields, chips and white buttons.
- **Plate Line** (line-plate), **Field Border** (field-border), **Soft Plate** (soft): hairlines, input borders and table-header fills inside plates.
- **Glass Line** (glass-line) and **Raised Glass Line** (glass-line-2): hairlines on glass, resting and raised. Glass fills are white tints only: panels 13% to 5% on a 150-degree gradient, glass buttons 8% (15% on hover), bars a navy `rgba(10,22,70,.42)` (55% where blur is unsupported), phone panels `rgba(40,62,150,.72)` to `rgba(18,36,104,.78)`.

### Named Rules
**The One Light Rule.** One amber filled action per screen. Secondary actions are blue, glass or white; a list-loading step that precedes the main action is a white button with a blue outline, never amber.

**The Two Inks Rule.** Light text (Moonlight, Mist, Dusk) only on the navy field and glass; dark ink (Ink, Slate Ink, Faded Ink) on plates, fields and white controls. Section pages default to dark ink; only headings and lines that sit straight on the navy get explicit light text.

**The Group Colour Rule.** Each section group owns one orb hue and keeps it everywhere (home panel dot, tiles, rail, switcher, admin): sales amber, match blue, service mint, performance coral, tools ice. Home uses a blue orb with white glyph.

## Typography

**Display Font:** DM Sans (variable 300–800, self-hosted woff; system-ui fallback)
**Body Font:** DM Sans
**Label/Mono Font:** DM Sans; a system monospace only for raw code blocks in Admin.

**Character:** One geometric grotesk across every role. Hierarchy comes from weight and tight negative tracking, not from a second face. Every section page is forced onto DM Sans as well, so the inherited pages read as one app.

### Hierarchy
- **Display** (800, clamp(46px, 5vw, 64px), 1, +0.04em): the AKAI wordmark on the sign-in screen; **Display opening** (clamp(54px, 8vw, 92px)) while the opening plays. On phones 40px, and 52px during the opening. These are the wordmark only.
- **Wordmark line** (500, clamp(14px, 1.35vw, 18px), +0.44em, Amber Glow): DISTRIBUTORS under the wordmark, with a short amber rule; clamp(15px, 1.9vw, 22px) during the opening; 13px and 14px on phones.
- **Headline** (700, clamp(30px, 3.4vw, 44px), 1.08, -0.03em): the home welcome.
- **Page title** (700, 32px, 1.1, -0.025em): admin tab titles; 26px on phones.
- **Section heading** (700, clamp(24px, 5vw, 32px), 1.15, -0.02em): the white heading on the service and target pages' dark heading plates.
- **Card heading** (700, 24px, -0.015em): the sign-in card's heading.
- **Block heading** (700, 19px, -0.01em): home block headings and the admin bar's name.
- **Title** (700, 16–17px, 1.2, -0.01em): panel and group headings, tile names, the section name in the view header.
- **Card title** (700, 16px, -0.01em): card titles on section-page plates.
- **Body** (400, 15px, 1.5): running text; lead text 14.5–16px in Mist on navy, Slate Ink on plates.
- **Input** (400, 16px): every field. At 16px iOS doesn't zoom in on focus; never go smaller.
- **Label** (600, 13–13.5px): field labels, pills, rail group names. Sentence case.
- **Caption** (500–600, 12.5px, Dusk on navy): the brand subline, admin sub-titles, rail and sheet group heads, date and summary cells.
- **Count** (700, 12px; 11px in the phone tab bar): numerals on badges and "Open" chips.
- **Code** (600, 18px, +0.14em): the access-code field only.

### Named Rules
**The Sentence Case Rule.** On screen, labels, card titles, table headers and section labels are sentence case with no added tracking; the skin removes the uppercase-and-tracked styling the inherited pages carried. Tabular figures (`tabular-nums lining-nums`) for every number column.

## Layout

The home and admin pages are centred within 1280px with side padding clamp(14px, 3vw, 28px). The sign-in screen is a two-column grid (fluid watch stage, 440px card) within 1180px, collapsing to one column with the watch on top at 760px. During the opening it is a single centred column.

Home: a hero row (welcome and search 1.15fr, sync status card 1fr), then recent tiles in a fill grid (min 230px), then group panels in a fill grid (min 372px), then two notice panels. Block headings sit 40px above their content (32px on phones). Admin: 240px sticky glass nav plus content, two- and three-column plate grids.

Section view: a 68px glass top bar, a 262px rail (226px under 1100px), a 62px view header, and the section page filling the rest in a frame. Section pages hold a 680px column.

Spacing steps between components: 8, 12, 18, 28, 40px. Touch targets are at least 46px (38px for small buttons in bars).

Breakpoints: 1100px (narrower rail), 900px (hero stacks, nav icons only), 760px (phone: top nav hidden, bottom tab bar Home / Sections / Sync, rail hidden, switcher becomes a bottom sheet, decorative orbs dropped, glass loses blur), 980px and 680px in Admin.

## Elevation & Depth

Depth is atmospheric: a lit navy scene behind, frosted glass in the middle, bright plates in front. Every raised surface carries a 1px white top highlight and a long, soft, navy-tinted drop shadow; there are no hard offset shadows. Blur is backdrop blur on glass, never blur on content.

### Shadow Vocabulary
- **Glass lift** (`box-shadow: inset 0 1px 0 rgba(255,255,255,.22), 0 24px 48px -24px rgba(2,6,30,.85), 0 2px 6px rgba(2,6,30,.25)`): glass panels and cards.
- **Plate lift** (`box-shadow: 0 1px 0 #fff inset, 0 24px 48px -26px rgba(2,6,30,.75), 0 2px 6px rgba(2,6,30,.18)`): bright plates.
- **Button gloss** (`box-shadow: inset 0 1px 0 rgba(255,255,255,.65), inset 0 -2px 5px rgba(0,0,0,.14), 0 12px 24px -12px rgba(2,6,30,.9), 0 2px 4px rgba(2,6,30,.3)`): amber and blue filled buttons.
- **Sheet** (`box-shadow: inset 0 1px 0 rgba(255,255,255,.18), 0 40px 80px -30px rgba(0,0,0,.9)`): the switcher, sign-in card, update and save bars.

### Named Rules
**The Phone Glass Rule.** Glass panels blur (16px, saturate 140%) only above 760px. On phones they become a denser navy glass (`rgba(40,62,150,.72)` to `rgba(18,36,104,.78)`) with no backdrop blur, so a low-cost phone never pays for it. Bars and the tab bar keep an 18px blur on a 42% navy; the sign-in card and switcher sheet keep theirs.

**The Plate Rule.** Anything a person types into or reads as a table sits on a white plate at 96%, never on glass.

## Shapes

Soft rounded rectangles throughout, growing with the size of the surface: 10px small buttons, tabs and the focus ring, 12px buttons and fields, 14px tables, menus, the find field and the code field, 16px the floating update and save bars, 18px plates and admin notes, 20px tiles, admin nav and section-page plates, 22px group panels and the status card, 24px the sign-in card and the switcher sheet (top corners only on phones). Pills (999px) for chips, thin bars, toggles, network and sync status, and badges. Circles only for glossy objects: the AD roundel, scene orbs and status lamps.

**The Orb Corner Rule.** A group orb's corner is about 31% of its size, so the shape stays the same at every scale: 48px tiles 15px, 42px rows 13px, 38px board 12px, 34–36px rail and switcher 11px.

## Components

### Buttons
Glossy and pressable: a top-lit gradient, an inner highlight, a soft long shadow, a 1px sink on press.
- **Shape:** gently rounded (12px), 46px tall, 0 18px padding, 600 15px. Small: 38px, 10px radius, 14px.
- **Primary:** amber gloss with Amber Ink text and a warm 1px border (`rgba(255,214,150,.75)`). In the section pages it is the lookup, submit and download action; Challan confirm's Search is amber.
- **Blue:** Dial Blue gloss, white text, pale blue border. The section pages' own "primary" class renders blue, so step actions and the manual Add in challan and order (an inline SVG plus, 16px, stroke 2.2, before the word) are blue, not amber.
- **Load list:** white with Deep Dial Blue text and a 1.5px pale blue outline (`#b9c8f5`), `#f5f8ff` on hover. Used for Load Items on the Spare, Allocation and SDB pages, the quieter step before the main action.
- **Glass:** white at 8% on navy, Moonlight text, 22% hairline; brightens to 15% on hover.
- **Plain / Danger:** white with Ink or Deep Coral text, on plates.
- **Hover / Focus:** brightness 1.04–1.06; press is translateY(1px) scale(.99) over 150ms on `cubic-bezier(.2,.8,.2,1)`; focus is a 2.5px amber outline offset 2px.

### Chips and Lamps
- **Chips:** white pills, 32px, Slate Ink, Plate Line border.
- **Lamps:** 11px glossy LEDs: mint online, coral offline, amber waiting, each with a faint white ring.

### Cards / Containers
- **Glass panel:** 150-degree gradient of white 13% to 5%, white 14% hairline, Glass lift.
- **Plate:** white at 96%, white 70% border, Plate lift, 18–20px radius, 22px padding, dark ink.
- **Heading plate (service and target pages):** dark glass, 22px radius, white heading with the emphasised word in Amber Glow.

### Inputs / Fields
- **Style:** white, 48px, 12px radius, 1.5px Field Border, 16px Ink text, placeholder `#6a7396`.
- **Focus:** border turns Dial Blue with a 4px blue halo at 22%.
- **Code field (sign-in):** dark glass well, 56px, 14px radius, tracked 18px code; focus turns the border amber with an amber halo.

### Navigation
- **Top bar:** 68px sticky glass bar (60px on phones), AD roundel and name on the left, a segmented glass nav whose active item is an amber pill, network pill and glass icon buttons on the right.
- **Rail and switcher:** groups of rows with group orbs; the active row is amber at 12% with an amber 38% border and white text.
- **Phone tab bar:** fixed 64px glass bar with three tabs; the active tab is amber text.

### The Watch Stage (signature)
A 7:10 stage holding the real-time WebGL gold watch over an amber halo and a soft floor shadow, faded at top and bottom by a mask. It runs at 60fps on desktop and 30fps on phones, at up to 2x device pixels on both. Only one picture is ever visible: once WebGL mounts, the stage hides the still image and the canvas fades in alone (350ms) on its first drawn frame. The hand-over the other way is instant: if the median frame gap exceeds the budget (1.8x the frame interval, at least 50ms), the context is lost, or no frame arrives within 800ms, the canvas is hidden at once with no transition, the context is released, and the still render floats gently in its place. Devices under 4 cores or 2GB, reduced motion and missing WebGL start on the still render. Setting `WATCH_PHOTO` in `config.js` swaps in the owner's own transparent product photo, which floats the same way.

### Motion
One authored sequence, then quiet responses. The opening runs about 1.6s on an exponential ease-out (`cubic-bezier(.16,1,.3,1)`): halo, watch from blur, wordmark letter by letter, amber rule, tagline. A 0.9s FLIP then carries the watch and name to their sign-in places while the card rises in. Afterwards: press 220ms, settle 420ms, dissolve 550ms, cover 380ms, a 480ms shake on a wrong code. Reduced motion removes all of it.

### Downloaded bills
The challan, order slip and match report JPGs are white 540px sheets in DM Sans with a navy gradient header band (`#0a1745` to `#1d3fa8`), the amber AD roundel, AKAI DISTRIBUTORS in white 800 23px and the document name beneath it in sentence case, 600 13px, untracked, in Amber Glow. Then field boxes on Soft Plate with Plate Line borders (10px radius). Labels and table headers are sentence case, 10px, 600, untracked, in Faded Ink. The delivery and order number box is an Amber Wash gradient with an Amber Edge border and a Deep Amber label; totals rows sit on Amber Wash and read "Total". The app warms DM Sans 800 and 600 before drawing so the image never falls back to a system face. The on-screen review before download follows the same pattern at screen size: sentence case labels 12px/600, untracked, and the number label 12px/600 in Deep Amber. Printed labels use Arial; no section page loads a web font of its own.

### Assets and provenance
- **`icons/watch.webp`** (882x1754): the still watch, rendered in this build from `core/watch3d.js` in headless Chrome on a 1920x2400 canvas, cropped to its alpha and downsampled 75%. The same shader as the live watch, with thinner, dimmer strap stitching.
- **`icons/icon-512.png`, `icon-192.png`, `maskable-512.png`, `apple-touch-icon.png`**: rendered in this build from HTML and CSS: a navy rounded square with a glossy amber AD orb set in DM Sans.
- No generated imagery anywhere in the app.

## Do's and Don'ts

### Do:
- **Do** put every screen on the navy scene with the single amber light at the upper right.
- **Do** give each screen exactly one amber filled action; make the rest blue, glass or white.
- **Do** move typing and tables onto white plates with dark ink; keep light text for the navy and glass.
- **Do** keep each section group's orb colour everywhere that group appears.
- **Do** keep glass blur to widths above 760px and give phones the denser unblurred glass.
- **Do** keep touch targets at 46px or more and fields at 16px text.

### Don't:
- **Don't** use a second accent colour for main actions, or amber for anything that is not the main action, active state, focus or waiting.
- **Don't** put light text on plates or dark ink straight on the navy.
- **Don't** add uppercase tracked labels or eyebrow lines above headings on screen.
- **Don't** use hard offset shadows, flat grey cards or neon glows on black.
- **Don't** use Titan logos or trademarks as decoration; the AD roundel is the only mark.
