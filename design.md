# Clean Leie design system: "Field notebook"

This is the source of truth for how the Clean Leie website looks, reads and moves. Every later build step reads this file first. Direction chosen by Nil on 6 December 2026 from three options (preview: `design/design-preview.html`).

---

## 1. Brand and thesis

**Name:** Clean Leie, a HOGENT E-lab student project about algae and pollution in Ghent's canals.

**Thesis:** *Algae is choking the Leie. Learn what it does, then help clear it.*

**The idea:** the site behaves like a naturalist's field notebook kept along the Leie. Each algae and plant is recorded like a specimen, with a photo, a name, how to spot it, and a pencilled note in the margin about what it harms. A notebook is something you read and then act on, which matches the journey we want: learn, then join in.

**Personality:** curious, observant, plain-spoken, a little handmade. Serious about the harm, never preachy or doom-laden.

## 2. Audience and the one job

**Who:** people along Ghent's canals. Owners and staff of boat tour companies and canal-side restaurants and cafés, plus locals and visitors who scan a QR poster at the water's edge. Most arrive on a phone, outside, often in bright light.

**The one thing they should remember:** algae is not just ugly water. It harms the river, its plants and its animals.

**The one job:** after understanding the harm, **report what you see** (the report form). Secondary actions: read the algae guide, find a local supplier, follow the do-it-yourself cleanup guide.

**What they need most from the site:**
1. Recognise which algae or plant they are looking at, and whether it is dangerous.
2. Understand why it is bad for the river.
3. Report a problem at a spot on the canals in about a minute.
4. Find practical help: local suppliers and how to clean up safely themselves.

## 3. Palette (OKLCH, named roles)

Nil's palette (6 December 2026): lichen paper, gall ink, blue-green, moss and pencil, laid out as a notebook. Nil's roles: **lichen paper is the background, gall ink is the text, blue-green is for buttons**, and moss and pencil are for everything else. The site is a sheet of lichen grid paper on a deeper lichen desk, with spiral holes along the top, moss tape on the photos and moss washi labels.

**The five core colours**

| Name | Role | OKLCH |
|---|---|---|
| Lichen paper | `--bg` (background) | `0.94 0.025 115` |
| Gall ink | `--ink` (text) | `0.27 0.04 255` |
| Blue-green | `--accent` (buttons) | `0.55 0.11 195` |
| Moss | `--moss` (labels, tape, link underlines, warnings, numbers, map pins) | `0.60 0.08 125` |
| Pencil | `--pencil` (support: notes, captions) | `0.55 0.02 255` |

**Derived roles** (tints of the five, no new hues). The site follows the device's light or dark setting by default, and a "Dark mode" / "Light mode" button in the header lets visitors switch. Their choice is remembered on that device (Nil, 6 December 2026).

| Role | Use | Light | Dark ("the same notebook by lamplight") |
|---|---|---|---|
| `--desk` | Desk around the sheet (deeper lichen) | `oklch(0.86 0.035 115)` | `oklch(0.17 0.02 255)` |
| `--bg` | Grid paper | `oklch(0.94 0.025 115)` | `oklch(0.24 0.025 255)` |
| `--grid` | Grid lines, 24px squares | `oklch(0.875 0.03 115)` | `oklch(0.30 0.025 255)` |
| `--surface` | Clean sheet: photo plates, cards, form fields | `oklch(0.97 0.015 115)` | `oklch(0.29 0.025 255)` |
| `--ink` | Text, headings | `oklch(0.27 0.04 255)` | `oklch(0.93 0.02 115)` |
| `--pencil` | Notes, captions, muted text | `oklch(0.55 0.02 255)` | `oklch(0.75 0.02 115)` |
| `--line` | Dashed and ruled lines | `oklch(0.82 0.03 115)` | `oklch(0.38 0.025 255)` |
| `--tape` | Tape on photos (moss at 35%) | `oklch(0.60 0.08 125 / .35)` | `oklch(0.68 0.08 125 / .35)` |
| `--accent` | Buttons, selected form choices, focus ring | `oklch(0.55 0.11 195)` | `oklch(0.72 0.11 195)` |
| `--label` | Washi-tape section labels (light moss) | `oklch(0.82 0.07 125)` | `oklch(0.48 0.07 125)` |
| `--on-accent` | Text on the accent | `oklch(0.97 0.015 115)` | `oklch(0.22 0.03 255)` |

**Rules**
- OKLCH only. Never `#000` or `#fff`. Paper neutrals lean lichen (hue 115), ink, pencil and desk lean blue (hue 255).
- Blue-green is only for buttons (plus selected choices and the focus ring). Nothing else uses it.
- Moss carries labels, tape, link underlines, warning rules, step numbers and map pins. Pencil carries notes and captions. Neither is used for buttons.
- Grid paper is two 1px line patterns, not a gradient wash. Separators are dashed, like pencil lines.
- Warnings use ink on a light moss tint with a moss rule on the left and the word "Warning". No red.
- Body text is always `--ink` on `--bg` or `--surface`. `--pencil` only for text of 15px and up.

## 4. Type

| Role | Face | Use |
|---|---|---|
| Display | **Young Serif** (400, the only weight) | Page titles, section headings, the thesis |
| Body | **Literata** (variable, opsz 7–72, 400 and 600) | Everything you read: paragraphs, lists, form labels, buttons |
| Utility | **Kalam** (400) | Handwritten margin notes, photo captions, dates, "seen at" lines |

All three are free on Google Fonts. Load once with `display=swap`. Fallbacks: `Young Serif, Georgia, serif`; `Literata, Georgia, serif`; `Kalam, "Comic Neue", cursive`.

**Scale** (major third, 1.25; base 17px on phones and desktops):

| Token | Size | Face | Line height |
|---|---|---|---|
| `--t-hero` | `clamp(36px, 7vw, 56px)` | Young Serif | 1.05 |
| `--t-h1` | `clamp(30px, 5vw, 42px)` | Young Serif | 1.1 |
| `--t-h2` | `clamp(24px, 3.5vw, 33px)` | Young Serif | 1.15 |
| `--t-h3` | 21px | Literata 600 | 1.3 |
| `--t-body` | 17px | Literata 400 | 1.65 |
| `--t-note` | 18px | Kalam | 1.35 |
| `--t-small` | 15px | Literata 400 | 1.5 |

**Do**
- Keep body lines between 45 and 70 characters (`max-width: 62ch`).
- Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.
- Use sentence case everywhere, including buttons and navigation.
- Use Literata's optical size axis (`font-optical-sizing: auto`).

**Don't**
- Never bold or italicise Young Serif (it has one weight, so the browser would fake it).
- Never use Kalam for more than about 12 words, for buttons, or for anything someone needs to read to act safely.
- No all-caps labels, no tracked-out eyebrows above headings.
- Don't put a single word of a heading in a different colour or style.
- No Inter, and no system-ui body text.

## 5. Layout and spacing

- **Mobile first.** Design at 360px wide, then widen. The poster QR code lands on a phone.
- **One column of reading**, `max-width: 62ch` for text, with a **margin column** on wider screens (≥ 900px) where the handwritten notes sit, like the outer margin of a notebook page. On phones, notes fall inline under the paragraph they belong to.
- **Page width:** content up to 1120px. Full-bleed bands only for the paper colour change between sections.
- **Alignment:** left-aligned text everywhere. Nothing centred except a single short line in an empty state.
- **Spacing scale** (4px base): 4, 8, 12, 16, 24, 32, 48, 72, 112. Section padding `clamp(48px, 8vw, 112px)` top and bottom; side padding `max(5vw, 16px)`.
- **Radius:** small and paper-like, 4px on buttons, inputs and photos. No pill shapes, no large rounded cards.
- **Borders over shadows.** Use a 1px `--line` rule. The only shadow on the site is the soft one under a specimen photo (see Signature element).

## 6. Signature element: specimen plates with margin notes

The one memorable thing. Every algae, plant or photo is shown as a **specimen plate**:
- The photo sits on a `--surface` card with a 4px radius, a slight rotation (`-0.6deg` or `0.8deg`, alternating) and two strips of moss-tinted tape (`--tape`) drawn in CSS at the top corners.
- The whole page is a notebook sheet: grid paper with spiral holes and coil rings along the top, lying on a deeper lichen desk. Section labels are moss washi-tape strips in Kalam, slightly rotated.
- Below it, a **label slip** in Literata: the common name, the Dutch name in brackets (for example *Duckweed (kroos)*), and a one-line "how to spot it".
- Beside it (or below on phones), a **pencilled margin note** in Kalam and `--pencil`, with a small hand-drawn arrow (inline SVG, 1.5px stroke, round caps) pointing at the photo. The note says what it does to the river, for example *"uses up the oxygen when it dies, so fish suffocate"*.

Spend all the boldness here. Everything around it stays plain: paper, ink, generous space.

## 7. Motion: Bold and kinetic

Chosen by Nil on 6 December 2026. Big, confident moves tied to the scroll, built with **GSAP + ScrollTrigger**, loaded from a CDN. Scrolling itself is the browser's own (no Lenis): inertia scrolling in JavaScript made the page feel laggy on real devices. If the scripts fail to load, the page shows still and complete.

**Structural (things the user caused):**
- Opening and closing: an algae card expanding, the mobile menu, a form step. 180–220ms, `ease-out`.
- Form feedback: "Sending…" then "Report sent", the confirmation fades in over 200ms.

**On load (the hero is alive before the first scroll):**
- The thesis headline, lede and buttons rise 48px into place in a short stagger (0, 150, 300ms; 900ms each).
- The hero specimen plate drops in from above, rotated, and settles at its resting angle.
- The pencil arrow on the plate then draws itself (600ms).

**On scroll:** only the hero is scrubbed to the scroll position (it slides up and fades, its photo has a gentle parallax). Everything else plays when it enters from below and resets when it drops back out of view, so it replays every time; none of it is tied to each scroll frame:
- "Why it harms the river" is **pinned**: its heading stays fixed on the left while each harm slides in from the right.
- Specimen plates and cards are "pinned up": they rise from below with a tilt and settle at their resting angle.
- Section headings rise 40px and fade in. No scaling of text, because scaled text is re-drawn every frame.

**Performance rules:** animate only `transform` and `opacity`; scrub only the hero; `will-change` only on the hero plate and hero text; no animated full-screen layers.

**Polish (Step 5):**
- Film grain: a faint, still SVG noise layer over the page (7% opacity). It used to shift four times a second; that was cut for smooth scrolling.
- Magnetic primary button: "Report what you see" in the page body pulls slightly toward a mouse pointer.
- The hero photo has a gentle parallax, and the hero text drifts up and fades as you scroll past.
- The header settles into a solid paper bar with a soft line and shadow once you pass the hero. No blur, because blur over content is glassmorphism.
- Quiet hovers: nav underlines thicken, harm notes darken to ink, supplier rows get a paper tint.
- Removed on purpose: the custom cursor. A field notebook doesn't need one, and the page felt the same without it.

**Restraint rule:** motion belongs to the hero, the pinned harms, the specimen plates and section headings only. No parallax backgrounds, no hover lifts, no auto-playing carousels, no motion on body text, buttons or the suppliers list. Every scroll effect must finish while the element is still fully readable. Everything respects `prefers-reduced-motion: reduce`: the page shows still, the arrow is already drawn, transitions are instant. The magnetic pull is off on touch devices.

## 7b. Settings rail

Round icon buttons on the desk to the right of the notebook (on phones: a standard cog in the top-right corner of the header that opens them; tapping elsewhere closes them). Each choice is stored on the visitor's device.
- Light/dark mode (follows the device until changed).
- Larger text (the page is zoomed to 115%).
- Calm motion (switches off GSAP and every animation; in-page links jump instead of glide).
- High contrast (pencil text becomes ink, stronger lines, no grain).
- Plain font (Kalam notes and labels switch to Literata).
- Language: "NL" / "EN" switches between the English pages and the Dutch pages in `/nl/`, keeping you on the same page.

In-page links glide to their section with native CSS `scroll-behavior: smooth`, unless calm motion or the device's reduced-motion setting is on.

## 8. Components

- **Button (primary):** `--accent` fill, `--on-accent` text, Literata 600 17px, padding 12px 20px, radius 4px, min height 44px. Only one primary button per screen. Label says exactly what happens: "Report what you see", "Send report".
- **Button (secondary):** transparent, 1.5px `--ink` border, `--ink` text.
- **Link:** `--ink` text with a 1px underline in `--accent`, `text-underline-offset: 3px`. On hover the text turns `--accent`.
- **Focus ring:** `outline: 3px solid var(--accent); outline-offset: 3px` on every interactive element. Never removed.
- **Specimen plate:** see section 6.
- **Warning note:** accent-tint background, ink text, a 2px `--accent` rule on the left, an inline SVG warning icon, starts with the word "Warning". Used for toxic blue-green algae and safety in the cleanup guide.
- **Navigation:** a plain row of text links in Literata on `--bg`, the current page underlined. On phones (700px and narrower) the top links are hidden and a fixed **bottom tab bar** takes over: Home, Algae, Report, Suppliers, Clean up, each an outline icon with a label under it, the current page in `--accent`. It respects the phone's safe area. Between 701 and 820px a "Menu" button opens a full-width list.
- **Phones:** main buttons and the form's send button span the full width; answer choices sit in a two-column grid; maps fill their column at 4:3 (home) or 320px tall (report form).
- **Form fields:** `--surface` background, 1px `--line` border, 4px radius, 17px text (prevents zoom on iOS), labels above fields, help text in `--pencil` 15px. Optional fields say "(optional)" in the label.
- **Supplier entry:** a ruled list, not cards: name, what they sell, address, link. All entries look identical so none reads as an advert.
- **Footer:** paper colour, ruled line on top, project credit (HOGENT E-lab), privacy link, photo credits.

## 9. Copy rules

- English, plain, short sentences. Write for someone standing at the canal with a phone.
- Say what algae **does** (uses up oxygen, blocks light for water plants, can poison pets and people), not just what it looks like.
- Use "you" for the reader and "we" for the student team. Be honest that this is a student project.
- Name algae the way people say it, with the Dutch name the first time: *duckweed (kroos)*, *blue-green algae (blauwalg)*.
- Buttons and links are verbs that say what happens. The same action keeps the same name across the flow ("Report what you see" → "Send report" → "Report sent").
- Facts about health and toxicity must be checked against an official source (vlaanderen.be, INBO, Agentschap Zorg en Gezondheid) and linked.
- **Never mention a collaboration or partnership with Dokano or any canoe cleanup group.** The cleanup page is a do-it-yourself guide.
- No slogans, no "Together we can save our rivers!", no exclamation marks in headings, no emoji.

## 10. Assets plan

All images free to use, credited in the footer or under the image with author and licence.

| Where | Look | Source |
|---|---|---|
| Specimen plates (algae guide, home) | Close, natural-light photos of the real thing on the water, a little imperfect, no stock gloss | Wikimedia Commons (CC BY / CC BY-SA), or the team's own photos from the Leie (preferred) |
| Home page scene | One photo of a Ghent canal with visible green on the water, taken from the bank at eye level | Team photo at the Graslei/Korenlei or Lieve, or Wikimedia Commons |
| Cleanup guide | Hands and tools: gloves, a grabber, a bag on a quay. No posed group shots | Team's own photos |
| Margin arrows and small drawings | Hand-drawn pencil-style line drawings (duckweed fronds, a fish, a leaf), 1.5px stroke in `--pencil` | Drawn as inline SVG by us |
| Icons | Same line style as the drawings, only where a word alone isn't enough (warning, location, camera) | Inline SVG |
| Favicon | A single duckweed frond in `--accent` on `--bg` | Inline SVG |

Images: WebP or JPEG, max 1600px wide, `loading="lazy"` below the fold, always with descriptive `alt`. Put local files in `assets/`.

## 11. Conversion essentials

- "Report what you see" is visible on the first screen of the home page and in the navigation on every page.
- The QR poster links straight to the report form, not the home page.
- The report form fits on one phone screen per step, works without the map, and needs no account.
- The email field is optional, with a plain sentence on why we'd use it (GDPR). A link to the privacy page sits right beside the submit button.
- After sending: a clear "Report sent" confirmation and one next step (read the algae guide or the cleanup guide).
- Every page ends with a short path to the next useful thing, never a dead end.

## 12. Anti-patterns (don't)

- Cream background with a serif and terracotta/rust accent. Our paper is green-tinted and the accent is blue-green; keep it that way.
- Near-black background with one neon accent.
- Newspaper hairlines and dense columns.
- Identical rounded cards with grey drop shadows. Gradient washes. Glassmorphism. Gradient text.
- Tracked all-caps eyebrows, `01 / 02 / 03` numbering for things that aren't steps, a "→" glued to every link.
- Inter or system-ui as the body face.
- Stock photos of smiling volunteers in matching T-shirts.
- Fake urgency or doom ("The river is dying!"). State the harm plainly.
- Anything that looks like a paid advert on the suppliers page.
- Any claim of partnership with Dokano.

## 13. References

- **Main inspiration:** [Children & Nature Network](https://www.childrenandnature.org/): warm, hopeful, nature photography, a single teal accent, soft hand-drawn leaf motifs.
- Also liked by Nil: [The Nature Conservancy](https://www.nature.org/en-us/), [American Forests](https://www.americanforests.org/), [Vibrant Cities Lab](https://www.vibrantcitieslab.org/), [Land Trust Alliance](https://landtrustalliance.org/), [350.org](https://350.org/), [NatureBridge](https://naturebridge.org/).
- What we take from them: real nature over abstraction, a single accent colour, plenty of space, a calm and hopeful voice. What we add: the field-notebook idea (specimen plates and pencil notes) so Clean Leie looks like itself and not like a US nonprofit.
- Fonts: [Young Serif](https://fonts.google.com/specimen/Young+Serif), [Literata](https://fonts.google.com/specimen/Literata), [Kalam](https://fonts.google.com/specimen/Kalam).
