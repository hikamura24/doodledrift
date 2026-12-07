# Chalkboard Aesthetic, Palette & On-Twos Timing

The unmistakable charm of *Something Just Like This (Official Lyric Video)* comes from its **tactile limitation**: one deep chalkboard ground, four pastel chalk sticks, and stepped hand-drawn line boil.

---

## 1. Color System (Strict 4-Color Chalk + Midnight Slate)

Never introduce saturated neon RGB, pure `#FFFFFF` digital white, or flat `#000000` black.

| Token | Hex | Visual Role |
| :--- | :--- | :--- |
| `--ground-deep` | `#122029` | Outer vignette & deep space chalkboard |
| `--ground-mid` | `#172833` | Center chalkboard surface with subtle warm grain |
| `--chalk-yellow` | `#E2CC86` | Hero emphasis words, moons, suns, concentric rings, sparkles |
| `--chalk-peach` | `#D9966E` | Lead phrases, terracotta accents, comic hits, planetary rings |
| `--chalk-blue` | `#8FB5D4` | Secondary words, lightning bolts, comic burst outlines, 3D extrusions |
| `--chalk-stone` | `#A9A396` | Supporting prepositions (`THE`, `OF`, `AND`), clouds, craters, wireframes |

### Per-Letter & Per-Word Color Cycling Rule
- **Short hero headlines:** Assign each word a distinct chalk stick (`ACHILLES` = blue, `AND HIS` = peach, `GOLD` = yellow).
- **Playful verse/draw-on lines:** Cycle chalk colors **per letter** or **per 2–3 letter syllable cluster** (`with` = stone/blue, `some` = yellow/peach, `superhuman` = blue/stone/peach, `gifts` = peach/yellow) so every line feels hand-colored by a kid dreaming up superheroes.

---

## 2. Stepped Cel-Animation Clock (`8–12 fps` Boil)

Real hand-drawn animation rarely redraws on every single 60 fps refresh.

- **Line-Boil Cadence:** Step the chalk jitter seed at **`10 fps`** (`boilIdx = Math.floor(t * 10)`).
  - Every `100 ms`, line vertices jitter by `±1.4–2.4 px` and micro-rotations shift by `±0.5°–1.2°`.
  - Keep **3–5 cycling seed frames** (`boilIdx % 4`) for held scenes, or monotonically increasing seeds for chaotic bursts.
- **Macro Motion Quantization:** Optionally quantize transform updates to **`15 fps` (`on twos` at 30 fps)** for crisp cel-animation snappiness, OR keep transforms smooth at 30/60 fps while boiling strokes at `10 fps` for hybrid readability.

---

## 3. Typography Pairing (Crayon Block + Notebook Print)

Combine two playful hand-lettered voices (never geometric corporate sans-serifs):

1. **Chunky Crayon Block (Chorus, Heroes, 3D Warp, Stomp Stacks):**
   - Web/Google Font fallbacks: `Fredoka` (700) / `Permanent Marker` / `Patrick Hand SC` / `Architects Daughter`
   - Rendered with a slightly jittered chalk stroke + secondary offset dry-brush pass (`alpha: 0.45`, offset `+1.5px, -1px`) so edges look dusty rather than mathematically smooth.
2. **Casual Notebook Print (Narrative Verses, Arc Text, Draw-On):**
   - Web/Google Font fallbacks: `Patrick Hand` / `Architects Daughter` / `Comic Neue` / Windows native `Segoe Print` / `Ink Free`
   - Uneven baseline (`±3–6 px` per glyph) and slightly irregular kerning.

---

## 4. Twinkling Chalk Starfield Backdrop

Keep the chalkboard sky subtly alive during every single frame (no dead static backgrounds):
- Scatter `24–38` tiny hand-drawn stars (`4-point cross`, `tiny jagged 5-point star`, `chalk dot`) in `--chalk-yellow` and `--chalk-stone`.
- Boil their shape at `6–8 fps` and gently drift them (`4–8 px/s`) or subtly parallax-shift them opposite to camera pans/zooms.
