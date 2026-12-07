<div align="center">

<a href="https://hikamura24.github.io/doodledrift/">
  <img src="assets/hero-banner.svg" alt="doodledrift — Hand-Drawn Chalkboard & Crayon Kinetic Lyric Transitions by Raze24" width="100%" />
</a>

<br />

# doodledrift

**Midnight-chalkboard, pastel-crayon cel-animated kinetic lyric transitions for AI coding agents.**

*Created by **Raze24** ([@hikamura24](https://github.com/hikamura24)) · Sister skill to [`lyricdrift`](https://github.com/hikamura24/lyricdrift) · Built with **Remotion**, **`motionmaxxing`**, and **Google Antigravity**.*

<br />

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-Launch_12_Transitions-D9966E?style=for-the-badge)](https://hikamura24.github.io/doodledrift/)
[![Agent Skill](https://img.shields.io/badge/Agent_Skill-SKILL.md-13222B?style=for-the-badge)](SKILL.md)

[![Antigravity](https://img.shields.io/badge/Powered_by-Antigravity-4285F4?style=flat-square)](https://antigravity.google)
[![Remotion](https://img.shields.io/badge/Engine-Remotion_(React)-0B84F3?style=flat-square)](#tools--ecosystem)
[![Gemini API BYOK](https://img.shields.io/badge/AI_Assets-Google_Gemini_API_(BYOK)-34A853?style=flat-square)](#bring-your-own-google-api-key--add-custom-assets)
[![motionmaxxing](https://img.shields.io/badge/Clock-On--Twos_Crisp_Steps-E2CC86?style=flat-square)](#chalkboard-aesthetic--on-twos-timing)
[![Transitions](https://img.shields.io/badge/Transitions-12_Chalk_Moves-8FB5D4?style=flat-square)](#the-12-signature-transitions)
[![Author](https://img.shields.io/badge/Author-Raze24-8b5cf6?style=flat-square)](https://github.com/hikamura24)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

[▶ Live Demo](https://hikamura24.github.io/doodledrift/) &nbsp;·&nbsp; [What It Does](#what-this-skill-does) &nbsp;·&nbsp; [BYOK & Custom Assets](#bring-your-own-google-api-key--add-custom-assets) &nbsp;·&nbsp; [12 Transitions](#the-12-signature-transitions) &nbsp;·&nbsp; [Install](#installation)

</div>

---

## What This Skill Does

Studied frame-by-frame from James Zwadlo's iconic lyric video (*The Chainsmokers & Coldplay — Something Just Like This*), **`doodledrift`** teaches your AI coding agent how to direct and generate **tactile, hand-drawn midnight-chalkboard lyric videos** from your song audio and lyrics — with **zero sterile vector glides and zero Gaussian motion blur**.

### How It Complements [`lyricdrift`](https://github.com/hikamura24/lyricdrift)
- **`lyricdrift`**: Floating white Sharpie ink over **live-action video footage** (`30/60 fps`, directional shutter blur).
- **`doodledrift`**: Standalone **midnight chalkboard cel-animation world** (`10 fps` stepped line-boil, 4-color crayon sticks, sunburst wipes, comic bursts, eclipse portals, 3D warp shadows, and cosmic space props).

---

## Tools & Ecosystem

| Tool / Skill | Role in the `doodledrift` Pipeline |
| :--- | :--- |
| **Google Antigravity** | Agent runtime, multimodal song/beat analysis, and global/workspace `SKILL.md` discovery |
| **Remotion (React)** | Deterministic frame-accurate MP4 rendering via [`examples/remotion/ChalkDoodleStage.tsx`](./examples/remotion/ChalkDoodleStage.tsx) (supports custom `propSrc` images & videos) |
| **`motionmaxxing`** | `clock: 'twos'` crisp-steps timing + mathematically fitted curves (`snapSettle`, `crashIn`, `softLand`, `popOver`, `accelExit`, `crashOut`) |
| **Gemini API (BYOK) & Google Flow** | Optional user-owned `GEMINI_API_KEY` asset generation (`scripts/generate_asset.py` via `gemini-nano-banana-2.1`) + style-locked **Google Flow** prompt pack |
| **HTML5 Canvas / SVG** | Zero-dependency procedural dry-chalk brush engine, speed lines, and interactive 12-transition browser preview |
| **FFmpeg** | Final audio/video muxing and export |

---

## Bring Your Own Google API Key & Add Custom Assets

**`doodledrift`** is built to be **100% extensible** — anyone can generate additional AI chalk illustrations/clips using their **own Google / Gemini API key (BYOK)** or drop in their own custom artwork:

### 1. Generate Additional AI Assets with Your Own Google API Key (BYOK)
Get your own key from [Google AI Studio](https://aistudio.google.com/apikey) — every user runs on their own quota/tokens with zero shared credentials:

```bash
pip install -U google-genai

# macOS / Linux
export GEMINI_API_KEY="YOUR_GOOGLE_API_KEY"

# Windows (PowerShell)
$env:GEMINI_API_KEY = "YOUR_GOOGLE_API_KEY"

# Generate style-locked chalk props or 16:9 backdrops (uses gemini-nano-banana-2.1)
python scripts/generate_asset.py "fisherman boat with glowing lantern on midnight sea" \
  --preset backdrop --aspect-ratio 16:9 --size 2K --out custom-assets/boat.png

python scripts/generate_asset.py "retro space rocket blasting past Saturn" \
  --preset prop --aspect-ratio 1:1 --out custom-assets/rocket.png
```
*(With the official **Gemini API** Antigravity plugin installed, you can also generate images via `gemini-api image` or animated clips via `gemini-omni-1.2-flash` using your own key.)*

### 2. Generate Manually in Google Flow (Web UI)
Prefer creating visual scenes in **Google Flow**? Print a ready-to-paste **Style Lock** prompt without calling any API:
```bash
python scripts/generate_asset.py "alien DJ band on spaceship" --dry-run
```
Paste the output into Google Flow, download the `.png` or `.mp4`, and save it into [`custom-assets/`](./custom-assets/README.md).

### 3. Add Your Own Custom Assets (`custom-assets/`)
Drop any `.png`, `.jpg`, `.svg`, or `.mp4` (from Gemini API, Google Flow, Procreate, or Canva) into [`custom-assets/`](./custom-assets/README.md) and attach it to any lyric cue:
- **Remotion (`ChalkDoodleStage.tsx`):** Pass `propSrc`, `propType: "image" | "video"`, and `propPosition: "behind" | "above" | "background"`. Midnight chalkboard (`#13222B`) assets blend seamlessly via `mix-blend-mode: lighten` with `10 fps` chalk boil.
- **HTML5 Canvas:** Load your image/video into the backdrop layer so custom AI art reacts to the audio beat underneath all 12 transitions (`T1–T12`).

> Full BYOK guide, Google Flow prompt templates & custom transition (`T13+`) instructions: [references/custom-assets-and-prompts.md](./references/custom-assets-and-prompts.md)

---

## Chalkboard Aesthetic & On-Twos Timing

Every transition obeys a disciplined visual grammar: deep midnight slate ground (`#13222B`), 4 pastel chalk colors, deterministic `10 fps` line boil, and hand-drawn speed lines instead of digital motion blur.

<div align="center">
  <img src="assets/palette-and-twos.svg" alt="doodledrift 4-Color Pastel Chalk Palette and On-Twos Timing" width="100%" />
</div>

---

## The 12 Signature Transitions

| # | Transition | Core Mechanics |
| :-: | :--- | :--- |
| **T1** | **Chalk-Dust Brush Erase Wipe** | Jagged chalk eraser + dust flecks clear the previous scene into midnight slate |
| **T2** | **Syllable Stroke Draw-On** | Multicolored chalk glyphs write on sequentially synced to vocal syllables + squiggles |
| **T3** | **Stomp Stack & Hero Crash-In** | Vertical beat-stack (`THE LEGENDS / AND THE / MYTHS`) + `crashIn` punchline slam (`THIS`) |
| **T4** | **Arc Bend + Lightning Split** | Straight line bends into a planetary rainbow arc & splits via jagged chalk lightning |
| **T5** | **Radial Crayon Sunburst & Confetti Puff** | 4-color full-frame sunburst ray wipe or chalk smoke cloud + tumbling paper strips |
| **T6** | **Comic Jagged Speech-Burst** | Spiky 28-point electric comic frame pops (`popOver`) around hero words + slanted stamps |
| **T7** | **Eclipse Portal & Word-Split Reveal** | Expanding solar eclipse swallows frame, or a word cracks left/right unveiling the next line |
| **T8** | **Zoom-Through Tunnel & Beating Hearts** | Giant word rockets past camera opening 3 concentric pulsing chalk hearts -> `KISS` |
| **T9** | **3D Long-Shadow Warp Text + Speed Lines** | Extruded block typography hurtling toward camera amid radial hyper-warp streaks |
| **T10** | **Concentric Rotating Lyric Rings -> Vortex** | 3 counter-rotating circular lyric rings orbiting a cratered moon -> hypnotic eye spiral |
| **T11** | **Beat-Grid Wireframe / Dashed `DOO` Pop** | Hard 1-frame beat pops cycling solid chalk, dashed skeletons, and 3D isometric blocks |
| **T12** | **Emblem Flag Pull-Back to Cosmic Zoom-Out** | Waving superhero diamond flag pulls way back onto a tiny moon drifting past ringed Saturn |

---

## Live Interactive Demo

Open [examples/html-canvas-demo/index.html](./examples/html-canvas-demo/index.html) directly in any browser — zero build step required — to watch and jump directly to all **12 chalkboard transitions (`T1`–`T12`)**, toggle **10 fps On-Twos Boil**, or click **Hide UI** for clean recording.

---

## Installation

### Antigravity (Global)
```bash
git clone https://github.com/hikamura24/doodledrift.git ~/.gemini/config/skills/doodledrift
```

### Antigravity (Workspace / Project-Specific)
```bash
git clone https://github.com/hikamura24/doodledrift.git .agents/skills/doodledrift
```

### Claude Code / Cursor / Codex
```bash
git clone https://github.com/hikamura24/doodledrift.git ~/.claude/skills/doodledrift
# or ~/.cursor/skills/doodledrift / ~/.codex/skills/doodledrift
```

---

## Repository Structure

```text
doodledrift/
├── SKILL.md                               # Main Agent Skill instructions & T1–T12 index
├── README.md                              # Visual documentation, palette & tools stack
├── index.html                             # GitHub Pages entry redirecting to live demo
├── LICENSE                                # MIT License (Raze24)
├── .gitignore                             # Clean git ignores
├── assets/
│   ├── hero-banner.svg                    # Midnight chalkboard crayon hero banner
│   └── palette-and-twos.svg               # 4-color chalk palette & on-twos grammar chart
├── references/
│   ├── transition-catalog.md              # Exact geometry, timing & curves for T1–T12
│   ├── chalkboard-aesthetic.md            # Slate ground, 4 chalk sticks & 10fps boil math
│   ├── speedlines-and-doodles.md          # Procedural dry-chalk strokes, bursts & space props
│   ├── custom-assets-and-prompts.md       # BYOK Gemini API, Google Flow prompts & custom T13+
│   └── anti-patterns.md                   # Failure modes to eliminate before shipping
├── scripts/
│   └── generate_asset.py                  # BYOK Gemini API chalk asset generator (--dry-run for Flow)
├── custom-assets/
│   └── README.md                          # Drop custom PNG/SVG/MP4 props here
└── examples/
    ├── html-canvas-demo/
    │   └── index.html                     # Live interactive 10fps Canvas showcase (T1–T12)
    └── remotion/
        └── ChalkDoodleStage.tsx           # Reusable Remotion (React) engine (T1–T12)
```

---

## Author & License

Created by **Raze24** ([@hikamura24](https://github.com/hikamura24)).  
Licensed under the **MIT License** — see [LICENSE](./LICENSE).
