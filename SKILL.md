---
name: doodledrift
description: >-
  Direct, choreograph, and code frame-by-frame hand-drawn chalkboard & crayon
  kinetic lyric videos inspired by James Zwadlo's visual style (The Chainsmokers
  & Coldplay - Something Just Like This) fused with motionmaxxing's crisp-steps
  on-twos timing and measured curves. Use when creating doodle/chalkboard lyric
  videos, hand-drawn cel-animated text transitions, stroke draw-ons, radial
  sunburst wipes, comic jagged bursts, eclipse portal transitions, 3D extruded
  warp text, concentric rotating lyric rings, or beat-synced dashed wireframe
  pops in HTML5 Canvas/SVG, Remotion (React), or programmatic video pipelines.
---

# doodledrift

*by Raze24*

A motion-direction and implementation skill for building **hand-drawn midnight-chalkboard & pastel-crayon kinetic lyric videos** — combining the playful cel-animated craft of *Something Just Like This (Official Lyric Video)* with **`motionmaxxing`'s `clock: 'twos'` crisp-steps grammar and measured curves**.

Unlike live-footage smooth-blur lyrics (`lyricdrift`), **`doodledrift`** lives on a tactile starry slate chalkboard (`#13222B`) animated at **`8–12 fps` stepped redraws (*on twos / on threes*)**, using **zero Gaussian motion blur** — expressing speed purely through **hand-drawn speed lines, crayon sunburst wipes, lightning cracks, comic jagged frames, confetti bursts, and 3D extruded warp streaks**.

---

## Core Design Principles

1. **Midnight Slate Ground, Never Pure Black**
   - Always paint the world on deep chalkboard slate (`#13222B` -> `#182732`) with subtle matte tooth and gently twinkling hand-drawn 4-point stars (`✦`, `+`, dots). Never use sterile `#000000`.
2. **Strict 4-Color Pastel Chalk/Crayon Palette**
   - Every letter, lightning bolt, starburst, doodle, and speed line comes exclusively from four muted chalk tones:
     - **Butter Yellow:** `#E2CC86`
     - **Terracotta Peach:** `#D9966E`
     - **Chalk Sky Blue:** `#8FB5D4`
     - **Warm Chalk Stone:** `#A9A396`
   - Cycle colors **per word or per letter** (`I'M` yellow, `NOT` blue, `LOOKING` mixed) so text feels colored with real chalk sticks.
3. **Stepped Cel-Animation Clock ("On Twos / On Threes" — `8–12 fps`)**
   - Quantize visual jitter and redraw seeds to **`10 fps`** (`Math.floor(t * 10)`). Every stroke continuously **boils/wiggles** (`±1.5–2.5 px` chalk-edge turbulence) so no frame ever looks like cold sterile vector art.
4. **Zero Gaussian Motion Blur — Graphic Speed Grammar**
   - Follow `motionmaxxing` R4.1 **Crisp Steps** grammar: never apply soft digital `blur()` smears on slides. Sell impact and velocity through **radial speed lines, vertical/horizontal warp streaks, jagged comic frames, chalk fragments, and 1-frame hard cuts**.
5. **Measured Curves on a Stepped Clock**
   - Drive macro motion (crash-ins, arc bends, portal zooms, emblem pull-backs) with `motionmaxxing`'s fitted curves (`snapSettle`, `crashIn`, `softLand`, `popOver`, `accelExit`, `crashOut`), quantized onto the stepped cel clock so energy feels punchy and hand-crafted.
6. **Storybook Props as Transitions**
   - Objects *become* the next scene: a solar eclipse expands until its dark core fills the frame; a superhero's parting hands split a word left/right to reveal the next line; a radial crayon sunburst wipes the entire screen clean.

---

## The 12 Signature Transitions (`Something Just Like This` × `motionmaxxing`)

Read [references/transition-catalog.md](./references/transition-catalog.md) for exact frame budgets, geometry formulas, and curve mappings.

| # | Transition | Primary Curves / Clock | Visual Mechanics |
| :-: | :--- | :--- | :--- |
| **T1** | **Chalk-Dust Brush Erase Wipe** | `softLand` + stepped mask (`10 fps`) | Rough speckled chalk-eraser brush sweeps across to clear the old scene into midnight slate |
| **T2** | **Syllable Stroke Draw-On** | `cruise` stroke-dashoffset (`10 fps`) | Letters write themselves stroke-by-stroke synced to vocal syllables with per-letter chalk colors |
| **T3** | **Stomp Stack & Hero Crash-In** | `snapSettle` + `crashIn` (`1.18` peak) | Words stack vertically on beat (`THE LEGENDS / AND THE / MYTHS`), then punchline (`THIS`) slams huge in front |
| **T4** | **Arc Bend + Lightning Crack** | `softLand` bend + 3f jagged bolt | Straight lyric line bends into a planetary rainbow arc or splits cleanly down the center via a chalk lightning bolt |
| **T5** | **Radial Crayon Sunburst & Confetti Puff** | `crashIn` rays + `accelExit` shards | Full-frame 4-color crayon rays explode from center as a scene wipe, or letters burst into smoke cloud + paper strips |
| **T6** | **Comic Jagged Speech-Burst** | `popOver` (`1.08`) + stepped spikes | Spiky electric comic-book burst pops around a hero word (`BATMAN`) with slanted stomp sub-words underneath |
| **T7** | **Eclipse Portal / Word-Split Reveal** | `accelExit` ring zoom / `whip` split | Glowing chalk eclipse expands until its dark center swallows the frame, OR a word splits left/right revealing the next line inside |
| **T8** | **Zoom-Through Tunnel & Beating Hearts** | `crashOut` -> `snapSettle` | Giant word zooms straight past camera opening concentric hand-drawn beating hearts that burst into the punchline (`KISS`) |
| **T9** | **3D Long-Shadow Warp Text + Speed Lines** | `accelExit` + radial hyper-lines | Extruded 3D block text with long chalk shadows rockets toward the camera amid radial speed streaks |
| **T10** | **Concentric Rotating Lyric Rings -> Vortex** | `cruise` counter-rotation + spiral | Lyric wraps along 3 concentric counter-rotating circles around a cratered moon, zooming into an eye iris vortex |
| **T11** | **Beat-Grid Wireframe / Dashed `DOO` Pop** | Hard 1-frame beat cuts (`10 fps`) | Rhythmic short hook words alternate between solid chalk, dashed construction outlines, and 3D isometric wireframes + sparks |
| **T12** | **Emblem Flag Pull-Back to Cosmic Zoom-Out** | `softLand` wave -> `accelExit` pull | Lyrics lock inside a waving diamond superhero emblem flag, then camera retreats into starry deep space with ringed planets |

---

## Step-by-Step Workflow

### Step 1: Map Lyrics, Musical Peaks & Props
1. Split lyrics into **rhythmic 1–5 word storybook beats** + identify **instrumental synth hooks** (ideal for `T10` rotating rings & `T11` dashed beat pops).
2. Tag each beat with `startSec`, `endSec`, `transition` (`T1`–`T12`), `paletteOrder` (4 chalk colors), and any thematic hand-drawn doodle accent (star, lightning, heart, moon, planet, flag).

### Step 2: Enforce the Chalkboard & On-Twos Rules
Read [references/chalkboard-aesthetic.md](./references/chalkboard-aesthetic.md):
- Keep ground locked to midnight chalkboard slate (`#13222B`–`#182732`).
- Quantize jitter/boil to `10 fps` (`on-twos` at 20 fps or `on-threes` at 30 fps) with deterministic seeded noise so renders are **100% seek-safe** (same frame `f` always draws the exact same hand-drawn jitter!).
- Never mix smooth Gaussian motion blur into this crisp-steps cel world.

### Step 3: Compose Speed Lines, Custom Assets & BYOK AI Props
Read [references/speedlines-and-doodles.md](./references/speedlines-and-doodles.md) and [references/custom-assets-and-prompts.md](./references/custom-assets-and-prompts.md):
- Pair fast exits and drops with procedural chalk speed lines (radial burst, vertical rain streaks, or horizontal flight streaks).
- Use multi-pass rough strokes (2–3 slightly offset jittered strokes with varying opacity/width) to emulate real dry crayon/chalk grain on HTML5 Canvas or SVG.
- **Custom Assets / BYOK AI Props:** Drop user-provided `.png`/`.svg`/`.mp4` files into `custom-assets/` (via `propSrc` in Remotion), OR run [scripts/generate_asset.py](./scripts/generate_asset.py) using the user's own `GEMINI_API_KEY` (`gemini-nano-banana-2.1`) — or `--dry-run` to output a style-locked prompt for **Google Flow**.

### Step 4: Implement in Target Engine
- **HTML5 Canvas / Browser Showcase (zero dependencies):** Follow [examples/html-canvas-demo/index.html](./examples/html-canvas-demo/index.html).
- **Remotion (React programmatic MP4 render):** Follow [examples/remotion/ChalkDoodleStage.tsx](./examples/remotion/ChalkDoodleStage.tsx).

### Step 5: Audit Against Anti-Patterns
Verify every scene against [references/anti-patterns.md](./references/anti-patterns.md):
- [ ] Pure `#000000` avoided; slate chalkboard ground + subtle twinkling stars present.
- [ ] Colors strictly stay within the 4-color pastel chalk palette.
- [ ] Zero Gaussian motion blur; speed conveyed through speed lines, bursts, and stepped frames.
- [ ] Deterministic `10 fps` line-boil active so text never looks like cold flat vector art.

---

## Reference Index

- [references/transition-catalog.md](./references/transition-catalog.md) — Exact geometry, timing, and curve specs for all 12 transitions (`T1–T12`).
- [references/chalkboard-aesthetic.md](./references/chalkboard-aesthetic.md) — Color tokens, per-letter chalk cycling, seek-safe `10 fps` line-boil math, and typography choices.
- [references/speedlines-and-doodles.md](./references/speedlines-and-doodles.md) — Procedural chalk brush engine, radial sunbursts, lightning bolts, comic bursts, concentric hearts, and starry space props.
- [references/custom-assets-and-prompts.md](./references/custom-assets-and-prompts.md) — Adding custom PNG/SVG/MP4 assets, BYOK `GEMINI_API_KEY` generation (`gemini-nano-banana-2.1` / `gemini-omni-1.2-flash`), and Google Flow prompt templates.
- [references/anti-patterns.md](./references/anti-patterns.md) — Failure modes that break the hand-drawn cel-animation charm.
- [scripts/generate_asset.py](./scripts/generate_asset.py) — BYOK Python CLI generating style-locked chalk props via user's own `GEMINI_API_KEY` (plus `--dry-run` for Google Flow).
- [examples/html-canvas-demo/index.html](./examples/html-canvas-demo/index.html) — Live interactive `10 fps` chalkboard showcase of all 12 transitions.
- [examples/remotion/ChalkDoodleStage.tsx](./examples/remotion/ChalkDoodleStage.tsx) — Reusable Remotion (React) component with `propSrc` support ready for MP4 export.
