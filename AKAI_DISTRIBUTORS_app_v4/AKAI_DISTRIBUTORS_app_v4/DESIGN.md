---
name: AKAI Distributors
description: AKAI Distributors' own work app, rose-gold metal and espresso ink on a warm cream field
colors:
  rose: "#a5665a"
  rose-button: "#a06257"
  rose-button-mid: "#925449"
  rose-button-base: "#7f463c"
  rose-deep: "#8a4f44"
  rose-darkest: "#6e3c33"
  rose-light: "#dcae9c"
  rose-pale: "#f0d6ca"
  rose-glint: "#f0c9b6"
  blush: "#f6e4dc"
  espresso: "#2b1f1d"
  espresso-2: "#3d2c29"
  espresso-lift: "#45332f"
  cream: "#f5ede7"
  cream-2: "#ecdfd6"
  cream-3: "#e4d2c7"
  paper: "#fffaf7"
  plate: "#ffffff"
  soft: "#f8f1ed"
  ink: "#2b1f1d"
  ink-2: "#5b4945"
  ink-3: "#77625d"
  line-plate: "#eadbd2"
  hairline-strong: "#d9c5ba"
  field-edge: "#a38b84"
  placeholder: "#7d6863"
  ok: "#276b4d"
  ok-tint: "#dcefe5"
  wait: "#85510a"
  wait-tint: "#f7e8cf"
  bad: "#ab3b30"
  bad-tint: "#f7dcd8"
  group-sales: "#a5665a"
  group-match: "#9a7434"
  group-service: "#3f7a5c"
  group-perf: "#7a5066"
  group-tools: "#4a3a36"
typography:
  display:
    fontFamily: "Crimson Text, Georgia, Times New Roman, serif"
    fontSize: "clamp(50px, 5.4vw, 72px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Crimson Text, Georgia, Times New Roman, serif"
    fontSize: "clamp(40px, 5vw, 66px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  title-lg:
    fontFamily: "Crimson Text, Georgia, Times New Roman, serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Crimson Text, Georgia, Times New Roman, serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.005em"
  title-sm:
    fontFamily: "Crimson Text, Georgia, Times New Roman, serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.15
  body-lg:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  input:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.45
  button:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  sm: "10px"
  orb: "13px"
  md: "14px"
  lg: "20px"
  plate: "22px"
  tile: "24px"
  card: "28px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  block: "40px"
components:
  button-primary:
    backgroundColor: "{colors.rose-button}"
    textColor: "{colors.plate}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "46px"
  button-secondary:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.plate}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "46px"
  button-quiet:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "46px"
  button-danger:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.bad}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "46px"
  input:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    typography: "{typography.input}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
    height: "50px"
  chip:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "32px"
  role-chip:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.plate}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "34px"
  nav-tab-active:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.plate}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  section-tile:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.tile}"
    padding: "20px 20px 18px"
  section-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    padding: "22px"
  lookup-plate:
    backgroundColor: "{colors.blush}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
  summary-plate:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.plate}"
    rounded: "{rounded.tile}"
  sign-in-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "30px 28px 24px"
  bill-header:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.plate}"
    rounded: "{rounded.md}"
    padding: "18px 20px"
---

# Design System: AKAI Distributors

## Overview

**Creative North Star: "The Rose-Gold Watch on Cream"**

The whole system is taken from one object: the user's own black ceramic watch with rose-gold markers. Its three materials become the three roles. A warm cream field is the paper everything sits on. Espresso, the near-black of the ceramic, is the ink and the strong secondary surface. Rose gold, the metal of the markers, is the single accent: one main action per screen, and a polished gradient kept for the AD mark and a few thin lines of metal. The type pairs a high-contrast serif (Crimson Text) for names and headings with a clean sans (DM Sans) for everything people read and type, after a reference page the user supplied.

There are two registers. The opening and the sign-in are a small showroom: the watch turns slowly in 3D inside two rose-gold orbit rings, a band of light passes over the ceramic, a soft shadow breathes on the floor, and the wordmark rises letter by letter beneath it. A small version of the same watch sits in the home hero. Everything after that is a work tool. Sections are flat, calm white plates on cream. Buttons are tactile pills. Nothing animates while a stock check is running. The pearl spheres that decorate the field around the opening and home are hidden once a section opens.

The visual world replaced an earlier night-navy glass with amber light. That world is retired, and none of its colours carry over as tokens.

**Key Characteristics:**
- Warm cream field (light), espresso ink, rose gold as the one accent.
- Crimson Text 700 for display only; DM Sans for all reading and input.
- Sentence case everywhere; no all-caps tracked labels.
- 3D and spectacle only on the opening/sign-in stage and the home hero art; sections stay flat.
- Pill buttons, generous radii (14px fields, 20–28px cards), soft warm shadows.
- The watch photo and the AD monogram are the only images. No generated imagery.

## Colors

A warm, low-chroma palette: cream and espresso carry almost everything, with rose gold appearing where a decision is made.

### Primary
- **Rose Gold** (rose): the accent of action. The focus ring, the input caret and focus border, count badges and the scanner pulse dot.
- **Rose Button** (rose-button, rose-button-mid, rose-button-base): the fill of the one primary button on a screen, a three-stop vertical gradient that also fills the active step number and the labels page's main button, with a rose-button-base border. It is a shade darker than rose so white labels clear 4.5:1 at the lightest stop (4.8:1).
- **Deep Rose** (rose-deep): rose used as text on cream or white: links, the "DISTRIBUTORS" line of the wordmark, the greeting above the user's name, the active phone tab, accented values. 5.5:1 on cream.
- **Darkest Rose** (rose-darkest): text on blush notes and tags.
- **Light Rose** (rose-light) and **Pale Rose** (rose-pale): borders of rose-tinted plates, the total-row rule, the selection highlight.
- **Rose Glint** (rose-glint): rose text on espresso: the bill subtitle, summary labels, item badges, toast icons. 10.4:1 on espresso.
- **Blush** (blush): tinted surfaces: the sign-in solo tag, admin notes, total rows, hovered list options, the lookup plate's lower stop.

### Secondary
- **Espresso** (espresso): the strong secondary. The secondary button (gradient from espresso-lift to espresso), the active top-nav and admin-nav pill, the role chip, toasts, the update bar, the admin save bar, the SO summary plate, table heads on the TVA sheets, and the header band of every downloaded bill. **Espresso 2** and **Espresso Lift** are its lighter gradient stops.

### Tertiary
- **Group finishes** (group-sales, group-match, group-service, group-perf, group-tools): each section group has its own glossy orb finish, a two-stop gradient plus a solid key colour: rose gold for sales, antique brass for matching, sage green for service, mauve for performance, espresso for tools. They appear only on the small section orbs (tiles, rail, sheets, role chip, admin section rows), never as surface or text colours.

### Neutral
- **Cream** (cream): the page field behind every screen, hub and sections alike, warmed by blush radial light (#f9e2d8) in the top corner. **Cream 2** is the segmented-control track; **Cream 3** is a deeper field step.
- **Paper** (paper): the sign-in card, sheets and tiles (tiles run paper to #fbf3ee).
- **Plate** (plate): white. Section forms, tables, inputs, quiet buttons.
- **Soft** (soft): table heads, the bill's info boxes, dealer strips, admin matrix heads.
- **Ink** (ink, same value as espresso), **Ink 2** (secondary text, 7.3:1 on cream), **Ink 3** (hints, captions, placeholders' darker kin, 4.9:1 on cream).
- **Plate Line** (line-plate): borders of white plates and table rules. Translucent espresso lines (11% and 18%) divide glass surfaces.
- **Field Edge** (field-edge): the 1.5px stroke of every text field, select and search box, hub and sections alike. 3.2:1 on white, so the edge of a field stays visible in daylight.
- **Strong Hairline** (hairline-strong): card and table hairlines, step circles and the outlined quiet buttons on section pages. Never a field edge.
- **Placeholder** (placeholder): placeholder text in every field, 5.2:1 on white.
- **Status**: ok / wait / bad with matching tints, used for lamps, pills, toasts and error text only. Each ink clears 4.5:1 on its own tint (ok 5.3:1, wait 5.5:1).

### Named Rules
**The One Rose Rule.** Rose gold is the one main action on a screen. Everything else that needs weight is espresso; everything else is a white or glass pill. If two rose buttons sit side by side, one of them is wrong.

**The Metal Is Not Paint Rule.** The polished rose-gold gradient (the metal ramp) is used only for the AD monogram, the 3D orbit rings and the thin line under the wordmark. It never fills text, buttons or surfaces.

**The Group Colour Rule.** Group finishes live on orbs only. A section's identity is its orb; its page is cream and white like every other.

## Typography

**Display Font:** Crimson Text, Bold 700 only (with Georgia, Times New Roman)
**Body Font:** DM Sans variable, 300–800 (with system-ui, -apple-system, Segoe UI, Roboto)

**Character:** A high-contrast, bookish serif for the names of things, set beside a clean geometric sans for the work itself. The serif gives the app its jeweller's-catalogue voice; the sans keeps every field, table and button plain and fast to read on a cheap phone in sunlight.

Both faces are self-hosted from /fonts and kept in the offline cache: Crimson Text Bold as one subset WOFF and DM Sans as one variable WOFF, each with its OFL licence. Only the 700 weight of the serif ships; every serif role, including the small `.serif` helper, is 700. Nothing is fetched from a font CDN.

### Hierarchy
- **Display** (700, clamp 50–72px, line-height 0.95): the "AKAI" wordmark line on the sign-in screen. During the opening it grows to clamp 56–104px. The "DISTRIBUTORS" line beneath it is clamp 24–33px, tracked 0.09em, in deep rose.
- **Headline** (700, clamp 40–66px, line-height 1.02, balanced wrap): the signed-in person's name on home.
- **Title large** (700, 26–32px): the sign-in card title (32px), sheet titles and the account name (26px), admin page titles (40px desktop, 26px phone), section-page lookup headings (clamp 28–38px).
- **Title** (700, 24px, 20px on phones): section tile titles, the section bar name (23px), the hub brand name (21px).
- **Title small** (700, 22px): notice card heads, the get-app card, admin box heads, section-page card titles.
- **Body large** (500, 17px): the sign-in tagline and greeting (600).
- **Body** (400, 15px, line-height 1.5): everything people read. Secondary text 14–14.5px in ink-2 or ink-3.
- **Input** (400, 16px): every text field, so phones never zoom on focus. The access-code field is 17px, 600, tracked 0.12em.
- **Button** (600, 15px; 14px small).
- **Label** (600, 13–14px, sentence case, no tracking): field labels, chips, group headings in the rail and sheets.

### Named Rules
**The Serif Names Things Rule.** Crimson Text is for display only: the wordmark, the greeting name, block headings, tile titles, card and sheet titles, and the "AKAI DISTRIBUTORS" title on bills. It never sets a field, a label, a table cell or a button. DM Sans sets everything people read and type.

**The Sentence Case Rule.** Labels, table heads, section captions and buttons are sentence case with no letter-spacing. The older section pages' all-caps tracked labels are overridden by the theme layer to sentence case. The brand name "AKAI DISTRIBUTORS" in the wordmark and bill title is the one capitalised line, because it is the company's name, not a label.

## Layout

The hub is a single centred column (max 1200px home, 1280px bars) with fluid side padding (clamp 14–28px). Home stacks: the hero (greeting and name beside the small watch art), then blocks separated by 40px, each opened by a serif heading with a quiet count beside it. Section tiles sit in an auto-fill grid of min 264px with 16px gaps; the notices are a two-column grid.

The sign-in is a two-column grid (the watch stage, then a 450px column with the wordmark and the card) inside a 1180px frame. During the two-second opening it collapses to one centred column with the watch over the name, then the watch and wordmark glide to their sign-in places.

A section opens full-height under the 70px top bar, with a 256px rail of sections on the left (224px under 1100px) and a 62px section bar over the section's frame. Section pages themselves keep a 680px centred column with 14px padding.

**Phones (760px and below):** the top bar drops to 62px and loses its nav, network pill and account button; a 66px tab bar takes over at the bottom with safe-area padding. Tiles become two columns (one under 360px). The rail disappears and the section bar becomes the only header. Sheets dock to the bottom with a grab handle. On step two of sign-in the watch, the metal line and the tagline are hidden so the form fits one screen.

Spacing runs on 4px steps in practice: 4, 8, 12, 16, 20, 24, with 40px between home blocks.

## Elevation & Depth

Depth is soft and warm: long, low-opacity shadows in a brown (74, 40, 30) rather than black, paired with a one-pixel white inner highlight on the top edge so surfaces read as lit cream rather than floating cards. Translucent "glass" bars and cards blur what is behind them on capable browsers and fall back to near-opaque cream on phones (no backdrop blur under 760px).

### Shadow Vocabulary
- **Rest** (`0 22px 44px -26px rgba(74,40,30,.45), 0 2px 6px rgba(74,40,30,.08)`): every plate, glass card and tile at rest.
- **Lifted** (`0 40px 80px -36px rgba(74,40,30,.55), 0 6px 16px rgba(74,40,30,.08)`): the sign-in card, sheets, the update bar, hovered tiles.
- **Top highlight** (`inset 0 1px 0 rgba(255,255,255,.9)`): paired with both of the above.
- **Rose button** (inner rose highlight, inner bottom shade, and a `0 14px 26px -14px rgba(110,60,51,.8)` drop): the main action has a metal-like weight of its own.

### The 3D Stage
The watch stage is the system's one piece of theatre. Two rose-gold rings (7px and a fainter inner one) are tilted 72 degrees and orbit at 16s and 22s. The watch floats and turns between about -14 and +12 degrees over 7s, follows the pointer slightly, and a light band passes across it every 5.5s, masked to the watch's own silhouette. A soft elliptical floor shadow narrows as the watch rises. The home hero repeats the stage at 210px with thinner rings and is hidden under 900px. Section tiles carry a gentle pointer tilt (up to about 7 and 9 degrees) with a light that follows the pointer, only on fine-pointer devices.

### Named Rules
**The Showroom And Workshop Rule.** The 3D lives on the opening/sign-in watch stage and the home hero art. Sections stay flat and calm. The decorative pearls on the field are hidden once a section is open, and on phones.

**The Reduced Motion Rule.** With reduced motion requested, every animation and transition is switched off, the opening shows its final frame, and tile tilt is never attached.

## Shapes

Round, soft and jewellery-like. Every button, chip, nav item, segmented control and pill is fully rounded (999px). Fields are 14px (16px on the sign-in screen). Plates step up with importance: 20px glass, 22px section plates, 24px tiles and lookup plates, 28px for the sign-in card and sheets (sheets lose their bottom corners when they dock on phones). Section orbs are rounded squares (13px at 42px, scaled down with the orb). Circles are reserved for the status lamps, avatar, round icon buttons, the pearls and the AD roundel.

The AD monogram is drawn as a CSS mask filled with the metal ramp, so it can sit at any size on cream; on espresso it sits inside a round espresso roundel. On bills, where CSS masks do not survive the JPG render, the pre-filled rose-gold PNG is used instead.

## Components

### Buttons
Tactile pills with a metal-like weight.
- **Shape:** fully rounded (999px), 46px tall (38px small), 20px side padding.
- **Primary (rose):** white text on the rose-button vertical gradient, rose-button-base border, inner highlight and a warm drop shadow. One per screen: Sign in, Submit, Look up, Download, Load list.
- **Secondary (espresso):** white on an espresso gradient. The strong second action, and the "primary" button class of the older section pages.
- **Quiet:** ink on 75% white with an 18% espresso border; becomes solid white on hover.
- **Danger:** bad-red text on white with a pale red border.
- **Hover / Active:** primary brightens 6%, secondary 15%; every button presses 1px down and to 99% scale. Disabled is 55% opacity.

### Chips
- **Chip:** 32px pill, white, plate-line border, 13.5px 600 ink-2.
- **Role chip:** 34px espresso pill with a 22px group orb, naming the role on sign-in step two.
- **Status pills:** status colour on its own tint (the "open" tag, balance chips, scan-mode badge).

### Cards / Containers
- **Section tile:** paper to warm-white gradient, 24px corners, white border, rest shadow, 52px group orb, serif title, a round arrow button top right. Lifts to the lifted shadow on hover.
- **Glass card:** 78% paper with blur, 20px corners. Notices, status, get-app.
- **Section plate:** solid white, 22px corners, plate-line border, 22px padding. Every form and result card on section pages.
- **Lookup plate:** paper to blush gradient, 24px corners, holding the serif lookup heading on service and target pages (the heading hides when embedded in the hub, whose own bar names the section).
- **Summary plate:** espresso gradient with a faint rose light in the corner, rose-glint labels and white figures.

### Inputs / Fields
- **Style:** white, 1.5px field-edge stroke, 14px corners (16px on sign-in), 50px tall, 16px text, placeholder in the placeholder colour. Labels above in 13.5px 600 ink-2, sentence case.
- **Focus:** border turns rose with a 4px rose ring at 16–18% opacity.
- **Error:** border turns bad-red with a pale red ring; the message sits below with an icon.

### Navigation
- **Top bar (desktop):** 70px translucent cream bar with the AD mark, serif brand name, a pill-shaped nav track whose active item is espresso, a network pill with a lamp, and the account pill with a rose avatar.
- **Rail:** 256px list of sections grouped under small sentence-case headings; the active row is a white plate.
- **Phone tab bar:** 66px glass bar at the bottom; the active tab is deep rose.
- **Admin nav:** a white glass column whose active item is espresso.

### Status Lamp
An 11px glossy sphere (green, amber or red radial gradient) with a 3px soft halo of its own colour. It is the only status indicator on the hub and section bar.

### Section Orb
A rounded-square glossy chip in the group's two-stop gradient with a white specular highlight and inner shade. Sizes 22–52px. It is the only place a group's colour appears.

### Account Sheet
A paper sheet with a 54px rose avatar, the serif name, a white key-value plate, a cream password box and two pill actions. Docks to the bottom on phones.

### Bills (downloaded JPGs)
The challan, the order slip and the match report share one layout on a white 540px page. An espresso gradient header holds the rose-gold AD logo and "AKAI DISTRIBUTORS" in Crimson Text 27px white, with the bill type below in sentence case in rose glint. Info boxes are soft cream with plate-line borders and sentence-case 10px labels. The challan, delivery and order number boxes and the total rows are blush with a pale-rose border and deep-rose labels. Table lines are #efe3dc under a soft-cream header row. A confirmation photo or signature has a 2px green frame. Fields and their order are fixed by the product; only the look is the system's.

### Scanner Overlay
On the camera image in the challan and match pages, the scan-window corners and the moving laser line are a light rose-gold glint (#e8b4a0), bright enough to read over any picture. The "scanner active" pulse dot is rose.

## Do's and Don'ts

### Do:
- **Do** keep one rose-gold primary per screen and make every other strong action espresso.
- **Do** set names and headings in Crimson Text 700 and everything read or typed in DM Sans.
- **Do** write every label, table head and button in sentence case with no letter-spacing.
- **Do** put sections on cream with white plates, 14px fields and pill buttons, flat and still.
- **Do** keep text inputs at 16px or larger so phones do not zoom.
- **Do** use the warm brown shadow pair with the white top highlight, never a black or hard shadow.
- **Do** use the watch photo and the AD monogram as the only imagery, and the group orb as a section's only colour.
- **Do** respect reduced motion: the opening shows its final frame and nothing tilts.

### Don't:
- **Don't** fill text, buttons or surfaces with the metal gradient; it belongs to the AD mark, the orbit rings and the line under the wordmark.
- **Don't** set fields, labels, table cells or buttons in the serif.
- **Don't** bring back all-caps tracked labels or eyebrow captions above headings.
- **Don't** put 3D, orbit rings, tilt or pearls inside a section.
- **Don't** reintroduce the retired navy, blue or amber colours.
- **Don't** use generated imagery or Titan Company logos as decoration.
