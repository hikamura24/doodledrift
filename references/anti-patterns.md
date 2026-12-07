# Anti-Patterns — What Ruins the Chalkboard Cel-Animation Vibe

Audit every composition against these failure modes before shipping:

---

## 1. Using Gaussian Motion Blur or Smooth Digital Smears
- **Mistake:** Adding CSS `blur()` or SVG directional motion blur to fast zooms/slides.
- **Why it fails:** Mixes live-action optical physics (`lyricdrift`) into a hand-drawn 2D cel-animation world (`doodledrift`), making it look like a cheap hybrid template.
- **Fix:** Zero Gaussian blur. Convey speed exclusively with **hand-drawn speed lines, sunburst wipes, confetti bursts, and stepped frames**.

## 2. Pure `#000000` Black & Neon Rainbow Colors
- **Mistake:** Putting neon cyan (`#00FFFF`), hot pink (`#FF00FF`), or pure `#FFFFFF` text on `#000000` black.
- **Why it fails:** Reads like an EDM rave visualizer or gaming intro instead of a warm midnight chalkboard storybook.
- **Fix:** Lock the background to deep slate navy (`#13222B`–`#182732`) and restrict all ink/doodles to the **4 pastel chalk sticks** (`#E2CC86`, `#D9966E`, `#8FB5D4`, `#A9A396`).

## 3. Sterile Smooth 60 fps Vector Curves (Zero Line Boil)
- **Mistake:** Drawing crisp razor-sharp Bezier curves that sit frozen or glide with sterile precision.
- **Why it fails:** Instantly loses the handmade James Zwadlo crayon/chalk charm.
- **Fix:** Step chalk vertex jitter and stroke roughness at **`10 fps` (`on twos/threes`)** using a deterministic seeded RNG so every letter and doodle feels freshly drawn per cel.

## 4. Random Unseeded `Math.random()` in Remotion Renders
- **Mistake:** Calling `Math.random()` inside render functions.
- **Why it fails:** Breaks Remotion's multi-threaded deterministic frame rendering and causes chaotic 60 fps TV-static flickering instead of calm `10 fps` hand-drawn boil.
- **Fix:** Always derive jitter from `seededRng(Math.floor(t * 10) * 997 + idHash)`.

## 5. Generic Crossfades Between Lyrics
- **Mistake:** Fading Line A out (`opacity: 1 -> 0`) and fading Line B in (`opacity: 0 -> 1`).
- **Why it fails:** Feels passive and completely misses the tactile joy of chalk erasers, sunburst wipes, lightning splits, eclipse portals, and word-split reveals.
- **Fix:** Use physical/graphic transitions (`T1–T12`) or hard 1-frame beat-grid cuts (`T11`).
