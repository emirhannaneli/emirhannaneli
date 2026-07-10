---
target: "#hero"
total_score: 33
p0_count: 0
p1_count: 1
timestamp: 2026-07-10T14-48-14Z
slug: components-hero-editorial-tsx
---
# Critique — Editorial Hero (`components/hero-editorial.tsx`) — re-run

Method: dual-agent (A: design review · B: detector + live browser at 1440/true-390, EN+TR, dark+light)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Hero mostly static; CTAs have hover but no pressed/active feedback. |
| 2 | Match System / Real World | 4 | Clear, well-localized copy (TR renders "Full-Stack / Geliştirici"). |
| 3 | User Control and Freedom | 4 | Marquee hover-pause, aurora off-screen pause, reduced-motion + reduced-transparency honored. |
| 4 | Consistency and Standards | 3 | Primary CTA fails WCAG AA in the default dark theme (white on `--accent` ≈3.16:1) — breaks the system's own AA promise. |
| 5 | Error Prevention | 3 | Minimal surface; CV link formats "(PDF)" via sr-only. |
| 6 | Recognition Rather Than Recall | 4 | CTAs explicitly labeled, download icon present. |
| 7 | Flexibility and Efficiency | 3 | Skip link + marquee out of tab order; no CTA focus affordance beyond the default ring. |
| 8 | Aesthetic and Minimalist Design | 3 | "Full-Stack Developer" duplicated (kicker + headline); the person's name is visually absent. |
| 9 | Error Recovery | 3 | n/a in hero. |
| 10 | Help and Documentation | 3 | Self-evident; fine for a hero. |
| **Total** | | **33/40** | **Good — capped by one AA failure (CTA) + one strategic mismatch (loudest = least distinctive)** |

## Anti-Patterns Verdict

**Does it look AI-made? No** — the craft clears it (real `-webkit-text-stroke` split headline, hand-written WebGL aurora, restrained cool palette, one directional accent). One slop-*adjacent* tension: the 150px headline reads "Full-Stack / Developer," a generic category the brand's own anti-references call out ("the interchangeable 'hi, I'm a dev' theme"), and the kicker repeats the same label. Craft rescues it, but the loudest element carries the least distinctive content.

**Deterministic scan: CLEAN (exit 0, zero findings).** The prior-run findings are resolved — `rgba(255,255,255,.35)` and `#000` are waived as intentional in `.impeccable/config.json`, and `15px` is now a documented Action step in DESIGN.md.

**Live browser (1440 / true-390, EN+TR, dark+light):** every fix from this session verified landed — kicker `rgb(154,166,184)` dark / `rgb(70,84,107)` light (AA pass), `/tr` headline "Full-Stack / Geliştirici", mobile aurora `calm=0.45` (near-flat, tagline legible) vs desktop `1.0`, marquee 13px, secondary "Download CV" hover→accent border confirmed, `h1.scrollWidth==clientWidth` at 390 with no horizontal scroll, no app console errors, aurora WebGL live (not blank).

## Overall Impression

The session's fixes all landed and verified — this is not a regression. The score moved 36→33 because a fresh, independent review caught a **real pre-existing P1 the first pass never contrast-checked** (the primary CTA), and judged the generic-headline/missing-name issue more harshly. Honest signal: the legibility defects are gone; the two things now capping the hero are the CTA contrast (a concrete, fixable AA fail) and the messaging you already elected to keep.

## What's Working

1. **Every legibility fix verified in-browser** — kicker AA in both themes, mobile aurora no longer washes out the tagline, TR headline translated, marquee on-ramp. The defect backlog from the first critique is cleared.
2. **Accessibility baseline is unusually strong** — sr-only h1 carries name+role while the decorative split is `aria-hidden`; marquee out of tab order + aria-hidden duplicate; skip link, focus-visible, reduced-motion/transparency, no-JS reveal fallback.
3. **The tagline does the persuasion honestly** — specific, senior, both-ends ownership legible in one sentence. The brand's "show don't tell / composed confidence" voice landing.

## Priority Issues

**[P1] Primary CTA "Get in touch" fails WCAG AA in the default dark theme.**
- **Why it matters:** White `#fff` on `--accent` `#5b8cff` = **3.16:1** (verified); the label is 15px/600, not large text, so it needs 4.5:1. Light theme `#2f63ff` = 4.83:1 and passes — but dark is the default, and this is the single most important conversion element. PRODUCT.md commits to AA in both themes; the Signal Rule makes this the one button the accent must carry, and it can't carry its own label.
- **Fix:** Introduce a dark-theme filled-button accent that hits ≥4.5:1 with white (≈`#3f6fe0` / reuse the light `#2f63ff` value ≈4.8:1) as a `--accent-strong` used for button fills; keep `--accent` for links/markers/glow. Don't just bold the label — 15px semibold still isn't "large."

**[P2] Outlined "Developer / Geliştirici" line risks sub-legible contrast over the desktop aurora.**
- **Why it matters:** The 1.5px stroke with transparent interior sits full-width where the shader `guard` pushes alpha toward 1.0 (right/lower); `u_calm` only pulls the bloom back at ≤600px, so desktop got no protection in the headline band. Over bright ribbons (alpha up to 0.95) the thin edge can drop under 3:1 in patches.
- **Fix:** Extend a calm zone to the vertical band the h1 occupies on desktop (lower aurora alpha there), thicken the stroke 1.5→2px, or give the stroked line a faint solid backing so it never depends purely on aurora contrast.

**[P2] The loudest element carries the least distinctive content; the name is visually absent. (Deferred by your call.)**
- **Why it matters:** The 150px headline = a job category, duplicated by the kicker, while "Emirhan Naneli" appears only in nav + sr-only. Brushes the "hi, I'm a dev" anti-reference; the memorable line "owns the whole stack" is nowhere prominent.
- **Status:** You chose "keep messaging, fix legibility only." Logged, not actioned. Fix if you revisit: make the display type the name or the differentiated claim, and spend the kicker on a differentiator (availability / years / backend→shipped-product) instead of echoing the role.

**[P3] Secondary "Download CV" has a near-invisible resting border in light theme.**
- **Why it matters:** Rest border `--border-2` = `rgba(15,24,40,0.10)` on `emn-panel-2` glass reads as plain text at rest in light; the new `hover:border-[var(--accent)]` only helps on hover. Download CV is the hiring-pipeline action.
- **Fix:** Strengthen the light-theme resting border (or add a faint fill) so it reads as a button before hover.

**[P3] Mobile headline overflow unverified below 375px.**
- **Why it matters:** Mobile clamp `clamp(52px,16vw,120px)`; 390px verified clean, but `overflow-x:hidden` on the header would *hide* a clip at 320–360px rather than reveal it.
- **Fix:** Test visually at 320/360/375; lower the clamp min to ~44–48px or the vw factor if it clips.

## Persona Red Flags

- **Sam (a11y):** **Blocker — primary CTA 3.16:1 white-on-blue in the default dark theme.** Also the thin outlined headline over bright desktop aurora. Everything else is a model citizen (sr-only h1, aria-hidden decoration, out-of-tab-order marquee, skip link, focus ring, reduced-motion/transparency).
- **Jordan (first-timer):** "Whose site is this?" — the giant text is a title, not a name; name only in the small nav wordmark. Two clear CTAs, primary findable.
- **Casey (mobile):** `u_calm` correctly stops the bloom washing out full-width text; headline verified no-overflow at 390; 120px display still dominates a small screen (borderline "shouts" vs composed confidence). Aurora perf well-handled.

## Minor Observations
- Kicker copy differs by locale: EN "Based in Türkiye · …" vs TR "Türkiye · …" (drops "Based in"). Looks intentional, harmless.
- `-mt-[78px]` + `pt-[clamp(128px,15vw,200px)]` clears the sticky nav but is tied to a magic 78px — brittle if nav height changes.
- Marquee `/` separators use `var(--accent)` — correct Signal-Rule application (structural pointing).
- Consider surfacing CV file type/size visibly for sighted users, not only via sr-only "(PDF)".

## Questions to Consider
1. If Signal Blue is "the only accent that acts and points," why does the one button it fills fail to carry its own white label at AA in the default dark theme — doesn't that quietly undercut "the craft is the argument"?
2. Should the loudest element (up to 150px) say the least distinctive thing, when the brand's memorable line is "owns the whole stack" and the anti-references name the "hi, I'm a dev" theme?
3. Where is Emirhan in the visual hierarchy? For a personal portfolio, should the hero headline be the person or a differentiated claim, with "Full-Stack Developer" demoted to the kicker it already occupies?
