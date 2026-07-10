---
target: "#hero"
total_score: 36
p0_count: 0
p1_count: 2
timestamp: 2026-07-10T11-18-56Z
slug: components-hero-editorial-tsx
---
# Critique — Editorial Hero (`components/hero-editorial.tsx`)

Method: dual-agent (A: design review · B: detector + live browser at 1920/768/390)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | No scroll / "more below" cue; hero doesn't signal it's the top of a longer page. |
| 2 | Match System / Real World | 4 | Plain human CTAs ("Get in touch", "Download CV"), no jargon in the hero. |
| 3 | User Control and Freedom | 4 | Marquee pauses on hover/focus/tab-hidden; full reduced-motion + reduced-transparency paths. |
| 4 | Consistency and Standards | 2 | TR locale shows the giant headline in hardcoded English while the kicker beside it is translated; kicker uses `--faint`, reserved by DESIGN.md for "quietest metadata only." |
| 5 | Error Prevention | 4 | n/a — no inputs in hero. |
| 6 | Recognition Rather Than Recall | 4 | Both CTAs self-labeling; role stated plainly. |
| 7 | Flexibility and Efficiency | 4 | Direct CV download + anchor-to-contact; two clean paths. |
| 8 | Aesthetic and Minimalist Design | 3 | Strong and restrained, but the sub-AA kicker and full-width mobile aurora bloom undercut "every detail deliberate." |
| 9 | Error Recovery | 4 | n/a. |
| 10 | Help and Documentation | 4 | n/a. |
| **Total** | | **36/40** | **Excellent (deductions trace to kicker contrast + untranslated headline)** |

## Anti-Patterns Verdict

**Does this look AI-generated? No.** Both assessors independently cleared it. The brand's own anti-reference tells are absent: no gradient text (the "Developer" line is a real `-webkit-text-stroke` outline, a harder technique than `background-clip:text`), one hero-scoped kicker rather than eyebrow-on-every-section, no identical card grids, no neon/emoji/hype. The aurora is a genuine domain-warped fBm WebGL shader with a `guard` term that calms the left text column and blooms right — craft no template ships, directly serving "the craft is the argument." The mono-kicker-with-rule-dash and the infinite tech marquee are worn portfolio tics in isolation, but the bespoke execution around them reads as deliberate voice.

**Deterministic scan:** detector exit 2, 5 findings, all advisory. **3 are false positives** — `rgba(255,255,255,.35)` is the CTA inset specular (DESIGN.md §4 prescribes it), `#000` is a marquee mask-gradient luminance stop (not a color), `text-[15px]` on the nav wordmark is documented in DESIGN.md §5 prose. **1 is real:** the marquee mono tokens render at `text-[15px]` but DESIGN.md §3 documents them as Label at 11.5–13px — a genuine ramp drift. (CTA `text-[15px]` sits in the same prose-vs-ramp gap as the wordmark.)

**Live browser (1920 / true-768 / true-390 via CDP):** aurora renders and animates (live WebGL, not blank); marquee scrolls; split-weight headline correct. **Headline does NOT overflow at any width** — `h1.scrollWidth == clientWidth` at desktop, 120px at 768, 62px at 390, zero horizontal scroll. This refutes the source-level overflow worry. One console error is an unrelated wallet extension, not the app.

## Overall Impression

A genuinely strong, on-brand hero — premium, confident, and backed by real engineering (the shader alone earns the "senior" read). The peak-end curve is well shaped: giant split-weight headline → whole-stack tagline → proof marquee. The biggest opportunity is a single inverted-effort problem: **the one line a recruiter actively hunts for — "Based in Türkiye" (availability/location) — is the hardest text on the page to read**, and gets worse on mobile where the aurora blooms full-width behind the copy.

## What's Working

1. **The split-weight stroke headline is a true signature, correctly scaffolded.** Solid "Full-Stack" over outlined "Developer" is memorable and non-templated, and the visible glyphs are `aria-hidden` while an `emn-sr-only` span reads the full "Emirhan Naneli — Full-Stack Developer." Design intent and screen-reader experience both considered.
2. **The aurora is engineered, not decorative.** The `guard` term suppresses the effect over the left text column and blooms where the CTAs sit; DPR capped at 1.5, IntersectionObserver + visibilitychange pausing, reduced-motion static-frame fallback, context-loss cleanup. Verified live: not a blank canvas.
3. **CTA hierarchy is textbook and honors the Signal Rule.** Primary = Signal-Blue fill with self-casting colored glow + inset spec; secondary = glass `emn-panel-2`. Two paths, unmistakable primacy, restrained 2px hover lift.

## Priority Issues

**[P1] Kicker fails WCAG AA in both themes — the worst-contrast element on the page.**
- **Why it matters:** The kicker uses `--faint` (#5a6678 dark / #8b95a8 light) at 12.5px — measured ≈3.4:1 dark, ≈2.67:1 light, both under the 4.5:1 body minimum (light badly). It isn't decorative: it carries the location/availability line recruiters scan for. PRODUCT.md targets WCAG 2.1 AA in both themes; DESIGN.md reserves Ink Faint for "quietest metadata only" — so this is an a11y fail *and* a token misuse.
- **Fix:** Switch the kicker to `--dim` (#9aa6b8 dark ≈8:1, #46546b light ≈6.8:1 — both pass). Keep the rule-dash and mono treatment; only the ink token changes. Highest-value single fix.

**[P1] Full-width aurora bloom washes out the tagline on mobile.**
- **Why it matters:** Rendered evidence at true 390px: the shader's left-column `guard` protects the text at desktop, but at mobile width the copy spans the full column and overlaps the bright pink/lavender bloom. Dim-gray tagline words ("Kotlin & Spring Boot", "React") lose visible contrast, and the 1.5px outlined "Developer" thins over the brightest patch. Casey (distracted mobile) is a named audience; this only shows in the browser, not in source.
- **Fix:** At ≤860px, extend the guard's calm zone to cover the full text width, drop the aurora's mobile opacity/brightness, or lay a subtle bottom-anchored scrim behind the text column. Re-check tagline + outlined line contrast over the brightest frame.

**[P2] Marquee tokens render off the type ramp (15px vs documented 11.5–13px).**
- **Why it matters:** Real detector finding (not a false positive). DESIGN.md §3 documents marquee tokens as Label; they ship at `text-[15px]`. Small, but it's exactly the kind of drift the brand's "every detail deliberate" thesis can't have accumulating.
- **Fix:** Bring the marquee to the label ramp (≤13px), or amend DESIGN.md if 15px is the intended marquee size. Decide, don't leave it undocumented.

**[P3] The giant headline is untranslated in the Turkish locale.**
- **Why it matters:** "Full-Stack" / "Developer" are hardcoded in the component (and the sr-only span), so the largest element stays English while the kicker beside it reads "Full-Stack Geliştirici." "Full-Stack Developer" is a tolerated TR tech loanword, so comprehension survives — but it's a visible inconsistency on a site whose thesis is meticulous correctness.
- **Fix:** Source both lines from `content.hero`, or make an explicit decision that the role title is an intentional English brand mark (and then align the kicker's "Geliştirici" back to "Developer").

**[P3] Marquee is a keyboard tab-stop with no action.**
- **Why it matters:** `tabIndex={0}` (added for focus-pause) gives keyboard/AT users a full focus ring on the scrolling strip with nothing to do there — pause is already covered by hover + reduced-motion.
- **Fix:** Consider dropping the tab stop, or make the focus intent explicit.

*Refuted this run:* the source-level worry that "Full-Stack" would overflow/clip at ≤360px — live rendering at 320/390/768 shows no overflow and no horizontal scroll. No action needed.

## Persona Red Flags

- **Jordan (first-timer):** Lands well (big role headline, clear "Get in touch"). Frictions: no scroll cue that there's more below; the headline states the *role* but never the *name* (name is only in nav + sr-only), so Jordan may not immediately tie the page to a person.
- **Sam (a11y / SR / keyboard / contrast):** Wins — `aria-hidden` visual headline + sr-only full title, marquee `aria-label`, reduced-motion/transparency honored, focus rings present. Fails — kicker misses AA in both themes (P1, unreadable at 2.67:1 in light); marquee is a purposeless tab-stop (P3); outlined 1.5px "Developer" is color-safe but hairline-thin at giant size for low vision.
- **Casey (distracted mobile):** Aurora bloom over the tagline (P1) is Casey's exact viewport. CTAs stack cleanly (grid → 1fr under 860px). Headline does not overflow (verified). Marquee self-pauses off-screen via IntersectionObserver — mild but bounded distraction.

## Minor Observations

- Marquee `/` separators are `--accent` blue — DESIGN.md explicitly sanctions this exception to the Signal Rule; no action.
- 150px headline max (11vw) exceeds Impeccable's ~96px display ceiling. Defensible given the brand's "composed, not timid" stance, but at the loud end — worth an eyes-on check on a 27" display.
- Reveal stagger (0/60/120/160/220ms) with a 1400ms fallback timeout that guarantees content never sticks hidden — good defensive detail.
- `-mt-[78px]` pulls the aurora behind the sticky nav glass — intentional and nice; confirm the headline top never collides with the nav on short landscape viewports.

## Questions to Consider

1. Your largest element states a job title anyone can claim ("Full-Stack Developer"), not the thing that's uniquely yours (your name, or the "owns both ends" proof). If a recruiter screenshots only the hero, is the takeaway "a full-stack developer" or "*Emirhan Naneli*, who owns the whole stack"?
2. The single hardest-to-read element is the availability signal. You've inverted the effort curve — the giant headline is effortless, the reassurance a recruiter hunts for is the most effortful. Is faint-by-design right for the one line answering "can I actually hire this person"?
3. The marquee proves breadth with 18 technologies — but breadth-lists are the "generic dev" texture the brand disavows. Would 6–8 curated, load-bearing technologies say *depth* more convincingly than 18 saying *breadth*?
