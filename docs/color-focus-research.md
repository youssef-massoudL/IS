# Calm-Focus Color Research

Reference for the audited palette in `assets/styles.css`. The goal is durable attention, not decoration: reduce unnecessary arousal, keep meaning explicit, and never rely on hue alone.

## Behavioral principles

- **Arousal follows saturation and brightness more than hue.** Valdez & Mehrabian (1994) and Wilms & Oberfeld (2018) support keeping large surfaces low-chroma; reserve stronger color for small, meaningful states.
- **60-30-10 screen budget.** Roughly 60% neutral background, 30% surfaces, 10% accent and feedback color.
- **Coherence and signaling.** Sweller (1988) and Mayer's CTML: color must carry information, not compete with it. An active exam has one elevated focal card and a flat canvas.
- **Positive polarity in light mode.** Piepenbrock et al. (2013/2014) support dark text on a light surface for sustained reading; dark mode is optional and APCA-lifted.
- **Feedback framing.** Kluger & DeNisi (1996), Hattie & Timperley (2007), and Bertrams et al. (2020): frame mistakes as review work, not punishment. Ordinary errors use terracotta and ochre, not alarm red.
- **Negative suggestion vs. hypercorrection.** Roediger & Marsh (2005) and Butterfield & Metcalfe (2001): make the correct answer visually dominant and keep the wrong answer quiet and clearly historical.

## Scientific caveat

Gnambs (2020), a meta-analysis of 67 effects across 38 samples, found **no evidential value for red-priming impairment** after correcting for publication bias. This design does not claim that red makes students fail. It rests on arousal restraint, feedback psychology, readability, and color-vision-deficiency (CVD) safety.

## Final audited tokens

APCA `Lc` uses the sign convention **positive = dark text on light background**, **negative = light text on dark background**. WCAG ratios are 2.1 AA contrast ratios. Light text pairs use `--fb-on-fill` (`#fcfbf7`); light text tokens use `--surface` (`#fcfbf7`). Dark fill pairs use `--fb-on-fill` (`#13111c`); dark text tokens use `--surface` (`#1b1826`).

### Light mode

| Token | Value | Key pairing | WCAG | APCA | Non-color cue |
|---|---|---|---|---|---|
| `--fb-correct` | `#187564` | on-fill on correct | 5.38:1 | Lc -80.1 | solid edge, check, teal |
| `--fb-wrong` | `#a84832` | on-fill on wrong | 5.57:1 | Lc -80.8 | dashed edge, strikethrough |
| `--fb-review` | `#b07a1e` | border on `--bg` | 3.35:1 | Lc 57.3 | ochre square / review label |
| `--fb-review-solid` | `#946410` | on-fill on review-solid | 4.96:1 | Lc -77.8 | solid ochre badge |
| `--fb-insight` | `#3d6f9e` | on-fill on insight | 5.11:1 | Lc -78.8 | slate-blue start border, "التفسير" |
| `--fb-correct-text` | `#17614a` | on surface | 7.13:1 | Lc 82.9 | correct text |
| `--fb-wrong-text` | `#953d2a` | on surface | 6.81:1 | Lc 81.3 | wrong text |
| `--fb-review-text` | `#7a5310` | on surface | 6.60:1 | Lc 80.9 | review text |
| `--fb-insight-text` | `#2c5a85` | on surface | 6.97:1 | Lc 82.4 | explanation text |

### Dark mode

| Token | Value | Key pairing | WCAG | APCA | Non-color cue |
|---|---|---|---|---|---|
| `--fb-correct` | `#5fbf9c` | on-fill on correct | 8.38:1 | Lc 59.4 | solid edge, check, teal |
| `--fb-wrong` | `#e08a73` | on-fill on wrong | 7.16:1 | Lc 52.5 | dashed edge, strikethrough |
| `--fb-review` | `#d9ad5c` | on-fill on review-solid | 8.96:1 | Lc 62.5 | ochre square / review label |
| `--fb-insight` | `#7fa9d6` | on-fill on insight | 7.60:1 | Lc 54.9 | slate-blue start border |
| `--fb-correct-text` | `#8de0c2` | on surface | 11.26:1 | Lc -76.7 | correct text |
| `--fb-wrong-text` | `#f3b2a0` | on surface | 9.70:1 | Lc -68.1 | wrong text |
| `--fb-review-text` | `#eed08e` | on surface | 11.66:1 | Lc -78.7 | review text |
| `--fb-insight-text` | `#b2d0f0` | on surface | 10.93:1 | Lc -74.8 | explanation text |
| `--danger` | `#e07b88` | on surface | 6.11:1 | Lc -46.1 | destructive/confirm only |

## CVD and non-color safety

- **Correct:** teal + solid border + check; never green alone.
- **Wrong:** terracotta + dashed border + strikethrough; never red alone.
- **Review:** ochre + explicit `للمراجعة` label and square/diamond timer cue.
- **Explanation:** slate-blue start border + labeled `التفسير` panel.
- **Timer:** calm dot, then square at 5 minutes, then rotated diamond with a dashed border at 1 minute.
- **Exam result:** missed rows use an ochre start edge; correct rows use a teal start edge.
- **Verification:** test protanopia and deuteranopia in Chrome DevTools rendering emulation.

## Phase 2 roadmap (optional)

- Focus Mode / Hide Timer toggle for students who find countdowns distracting.
- Spaced resurfacing of corrected items in `#mistakes`.
- Confidence tagging before answer reveal.
- 40-second sage micro-break after long exam blocks.
- Warm-sepia reading mode for long guide sessions.
