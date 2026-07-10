---
name: Emirhan Naneli — Portfolio
description: Dark-first liquid-glass portfolio for a full-stack developer — luminous glass over a deep void, engineered precision.
colors:
  signal-blue-deep: "#3f6fe0"
  void: "#070a11"
  void-raised: "#0b0f18"
  panel-solid: "#0d1320"
  ink: "#eef1f7"
  ink-dim: "#9aa6b8"
  ink-faint: "#5a6678"
  signal-blue: "#5b8cff"
  ember-coral: "#ff8c6b"
  violet-glow: "#785aff"
  light-paper: "#eef1f8"
  light-ink: "#0f1828"
  light-signal: "#2f63ff"
  light-ember: "#ef6a45"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(56px, 11vw, 150px)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(22px, 3vw, 32px)"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  stat:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(28px, 3.6vw, 40px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "normal"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(16px, 2vw, 20px)"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"
  action:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "normal"
  chip:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "normal"
  chip-sm:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "11.5px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "normal"
  tag:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "normal"
rounded:
  focus: "6px"
  tag: "8px"
  chip: "9px"
  control: "10px"
  button: "13px"
  nav: "18px"
  panel: "20px"
  full: "999px"
spacing:
  section-y: "clamp(48px, 7vw, 90px)"
  gutter: "clamp(20px, 5vw, 48px)"
  panel-pad: "22px"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue-deep}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "14px 22px"
    typography: "{typography.action}"
  button-secondary:
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "14px 20px"
    typography: "{typography.action}"
  chip:
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "6px 11px"
    typography: "{typography.label}"
  panel:
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
---

# Design System: Emirhan Naneli — Portfolio

## 1. Overview

**Creative North Star: "Liquid Glass Atelier"**

The whole surface is a workshop of refraction. A near-black void (`#070a11`) holds panels of translucent, blurred, specular glass that catch a pointer-driven highlight and refract the aurora drifting behind the hero. The material *is* the message: for a full-stack developer, the polish of the glass is a work sample. Every surface is engineered — inset speculars, saturated backdrop-blur, an SVG turbulence lens on the nav — not decorated.

The register is composed confidence: exact and understated in what it says, ambitious and high-craft in how it looks. Type is a tight grotesque family at extreme weight and negative tracking; color is restrained to a luminous cool base with a single Signal Blue that acts and points. Nothing shouts. The dark field lets the work sit in the light of the glass.

This system explicitly rejects the generic template portfolio, obvious AI-slop (gradient text, eyebrow-on-every-section, identical icon-card grids), loud dev-bro flash (neon, emoji, hype), and corporate SaaS-brochure stiffness. Restraint here means precision, not timidity.

**Key Characteristics:**
- Dark-first (`data-theme="dark"` default), with a full luminous light theme.
- Liquid glass as the signature material: backdrop-blur, inset spec highlights, pointer-reactive glow.
- One directional accent (Signal Blue) over a cool near-black void; warmth carried by a rare Ember Coral.
- Grotesque type at heavy weight and tight tracking; JetBrains Mono for engineered labels.
- Motion is orchestrated but pauseable and fully reduced-motion aware.

## 2. Colors

A cool, near-monochrome void carrying one directional blue, with warmth held in reserve.

### Primary
- **Signal Blue** (`#5b8cff` dark / `#2f63ff` light): The directional accent — links, marquee `/` separators, section-marker numbers, focus rings, skill-chip hover borders, and the CTA's colored glow. It acts and points; it is never decorative fill.
- **Signal Blue Deep** (`#3f6fe0` dark / `#2f63ff` light): The AA-safe fill for solid buttons. White text on `#5b8cff` only reaches 3.16:1 in dark; the deep variant lifts it to ≥4.5:1. Filled buttons use this; the halo/glow around them stays the brighter Signal Blue.

### Secondary
- **Ember Coral** (`#ff8c6b` dark / `#ef6a45` light): The reserved warm counterweight. Ambient aurora blobs and rare highlight moments only. Kept scarce so it reads as heat, not theme.
- **Violet Glow** (`#785aff`): A third aurora hue behind the hero, never a foreground UI color.

### Neutral
- **Void** (`#070a11`) / **Void Raised** (`#0b0f18`): The page floor and its slightly lifted band. The stage everything glass sits on.
- **Panel Solid** (`#0d1320`): The opaque fallback surface when `backdrop-filter` or transparency is unavailable.
- **Ink** (`#eef1f7` dark / `#0f1828` light): Primary text.
- **Ink Dim** (`#9aa6b8` dark / `#46546b` light): Body-secondary, taglines, supporting copy.
- **Ink Faint** (`#5a6678` dark / `#8b95a8` light): Section-marker labels and the quietest metadata only.
- **Light Paper** (`#eef1f8`): The light theme's void-equivalent — a true cool off-white, not a warm cream.

### Named Rules
**The Signal Rule.** Signal Blue is the only accent that touches interactive elements. If it's blue, it does something. Ember Coral and Violet Glow live in the ambient aurora and nowhere near a control.

**The Cool-Void Rule.** The base is cool near-black (dark) and cool off-white (light) — chroma sits toward blue, never toward warm cream. The AI-default warm-neutral paper is prohibited.

## 3. Typography

**Display Font:** Bricolage Grotesque (with system-ui, sans-serif)
**Body Font:** Hanken Grotesk (with system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, monospace)

**Character:** A tight, slightly idiosyncratic display grotesque paired with a clean humanist grotesk for reading, plus an engineered mono for labels. The pairing is contrast-by-role, not two-lookalike-sans: display carries weight and personality, body carries calm legibility, mono carries the "engineer's console" register.

### Hierarchy
- **Display** (Bricolage, 800, `clamp(56px, 11vw, 150px)`, line-height 0.9, tracking -0.04em): The hero headline only. Second line rendered as an outlined stroke (`-webkit-text-stroke`) for the split-weight signature.
- **Headline** (Bricolage, 500, `clamp(22px, 3vw, 32px)`, line-height 1.4, tracking -0.01em): The large about-statement and other lead paragraphs where type carries visual weight. `text-wrap: pretty`.
- **Stat** (Bricolage, 800, `clamp(28px, 3.6vw, 40px)`, line-height 1): The credibility numbers (4+, 5, 30+) inside glass panels.
- **Body** (Hanken, 400, `clamp(16px, 2vw, 20px)`, line-height 1.55): Taglines and running copy, Ink Dim. Capped near 32em / 65–75ch.
- **Label** (JetBrains Mono, 500, 11.5–13px, tracking 0.06em, often uppercase): Section markers, chips, the hero kicker, marquee tokens. The engineered voice.
- **Action** (Hanken Grotesk 600 / Bricolage 700, 15px): Button labels (Get in touch, Download CV) and the nav wordmark — the one interactive-text size, sitting between Label and Body.

### Named Rules
**The Split-Weight Rule.** The hero headline pairs solid extra-bold against an outlined stroke line. That contrast is the identity; don't flatten both lines to solid.

**The Mono-Is-A-Label Rule.** JetBrains Mono is for short labels, markers, and tokens only — never body copy. Mono as running text would be costume.

## 4. Elevation

Depth is **luminous glass layering**, not drop-shadow stacking. Surfaces float because they are translucent and blurred with an inset specular top edge catching light, over large, very soft, low-opacity shadows. The nav goes further with an SVG turbulence displacement lens (`#emn-liquid`) for genuine refraction where the browser supports `backdrop-filter: url()`. A pointer-tracked radial highlight (`::after`, driven by `<CardGlow/>`) sweeps across panels on hover.

### Shadow Vocabulary
- **Panel float** (`box-shadow: 0 24px 70px -28px rgba(0,0,0,0.7)` dark; `0 26px 60px -30px rgba(28,40,75,0.32)` light): The single soft lift under glass panels, always paired with `inset 0 1px 0 var(--spec)`.
- **Nav liquid** (layered: outer drop + `inset 0 1px 1.5px rgba(255,255,255,0.55)` top spec + inner rim): The sticky nav's multi-inset glass edge.
- **CTA glow** (`0 12px 30px -12px var(--accent)` + inset top spec): Only under the primary button — the accent casting its own colored light.

### Named Rules
**The Glass-Not-Shadow Rule.** Reach for translucency, blur, and inset spec first; use the soft float shadow to seat the panel, never a hard dark drop shadow. If it looks like a 2014 card (opaque, small tight blur, dark shadow), it's wrong.

**The Graceful-Fallback Rule.** Every glass surface degrades to `--panel-solid` under `prefers-reduced-transparency` and `@supports not (backdrop-filter)`. Glass is an enhancement, never a dependency.

## 5. Components

Buttons, cards, and inputs should feel **precise and luminous**: exact edges, controlled glow, deliberate states.

### Buttons
- **Shape:** Softly rounded (13px radius).
- **Primary:** Signal Blue fill, white text, 14px 22px padding, weight 600, self-casting accent glow shadow.
- **Secondary:** Glass (`emn-panel-2`), Ink text, `--border-2` edge, 14px 20px padding — the Download-CV / quieter path.
- **Hover / Focus:** Primary lifts `-2px` on hover; all interactives get a 2px Signal Blue `:focus-visible` outline at 2px offset.

### Chips
- **Style:** `--chip` translucent fill, `--border` edge, JetBrains Mono ~11.5px, 9px radius. Skill chips are slightly larger (7px 12px).
- **State:** Skill chips shift their border to Signal Blue on hover; tags drop to Ink Faint.

### Cards / Containers (glass panels)
- **Corner Style:** 20px radius.
- **Background:** Translucent `--panel` (white at ~4.5% dark / ~55% light), `backdrop-filter: blur(22px) saturate(160%)`.
- **Shadow Strategy:** Panel-float shadow + inset top spec (see Elevation).
- **Border:** 1px `--border` (white at 10% dark).
- **Signature behavior:** A pointer-tracked radial highlight fades in on hover via `::after` (`--gx`/`--gy` set by `<CardGlow/>`).
- **Internal Padding:** ~22px.

### Navigation
- **Style:** Sticky, centered, floating liquid-glass bar (`emn-nav`, 18px radius) with an SVG refraction lens and multi-inset spec edge.
- **Typography:** Bricolage 15px bold wordmark; Hanken 13.5px medium nav links in Ink Dim.
- **States:** Links shift to `--chip` background + Ink on hover. Below 860px the inline links hide (mobile treatment); locale dropdown overlays rather than expanding the bar.

### Signature Component — Editorial Hero
Full-bleed aurora backdrop, split-weight display headline, a two-column tagline/CTA grid, and a masked, infinitely-scrolling mono tech marquee with Signal Blue separators. Marquee pauses on hover/focus and while the tab is hidden.

## 6. Do's and Don'ts

### Do:
- **Do** default to the dark theme (`data-theme="dark"`) and keep the light theme a true cool off-white (`#eef1f8`), never a warm cream.
- **Do** reserve Signal Blue for things that act — CTAs, links, markers, focus rings, chip-hover.
- **Do** build depth from glass: translucency + `blur(22px) saturate(160%)` + inset spec, seated by one soft float shadow.
- **Do** keep the split-weight hero headline (solid + outlined stroke) and the pointer-tracked panel glow — they are the identity.
- **Do** ship every glass surface with its `--panel-solid` fallback and honor `prefers-reduced-motion` / `prefers-reduced-transparency`.
- **Do** hold body/interactive contrast to WCAG 2.1 AA in both themes.

### Don't:
- **Don't** ship a generic template portfolio or the interchangeable "hi I'm a dev" theme.
- **Don't** use gradient text (`background-clip: text`), an eyebrow above every section, or identical icon-and-heading card grids — the AI-slop tells.
- **Don't** go loud dev-bro: no neon, no emoji, no hype copy, no animation that exists only to grab attention.
- **Don't** drift into corporate/enterprise stiffness — stock photography, jargon, soulless SaaS-brochure tone.
- **Don't** warm the neutrals toward cream; chroma leans blue (the Cool-Void Rule).
- **Don't** use JetBrains Mono for body copy, or flatten the hero's split-weight lines to a single solid weight.
- **Don't** replace luminous glass with opaque 2014-style cards and hard dark drop shadows.
