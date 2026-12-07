# Transition Catalog — 12 Chalk & Doodle Transitions (`T1–T12`)

Every transition below is derived from frame-by-frame analysis of *Something Just Like This (Official Lyric Video)* fused with `motionmaxxing`'s **Crisp Steps + Measured Curves** runtime.

---

## Shared Stepped Clock & Deterministic Boil

To keep cel-animation authentic *and* 100% seek-safe for Remotion / headless Chromium rendering, quantize all chalk redraw jitter to **`10 fps`** (`boilFrame = Math.floor(t * 10)`), while allowing smooth macro positions to either snap on-twos (`15 fps`) or run crisp with stepped chalk outlines:

```ts
export function seededRng(seed: number) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let r = Math.imul(s ^ (s >>> 15), 1 | s);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// Quantize time to stepped cel cadence (default 10 fps boil)
export const celStep = (t: number, boilFps = 10) => Math.floor(t * boilFps);
```

---

## T1. Chalk-Dust Brush Erase Wipe
- **Reference:** `00:03–00:05`, `02:01`
- **Mechanics:** A wide jagged chalk-brush silhouette sweeps diagonally across the canvas over `0.48 s` (`softLand`), spawning 35–60 speckled chalk-dust flecks along its leading edge. Behind the brush edge, the previous poster/title erodes away cleanly into the midnight chalkboard ground, revealing the opening credit (`DIRECTED BY...`) with subtle per-letter pastel chalk colors.

## T2. Syllable Stroke Draw-On
- **Reference:** `00:08–00:09`, `00:23–00:25`, `01:23`, `02:27`
- **Mechanics:** Letters appear left-to-right sequentially across `0.06–0.09 s` per character (`cruise` cadence), each glyph rising `6 px` with a rough crayon stroke pass and alternating across the 4-color chalk palette. Pair with playful wavy squiggle underlines (`~ ~ ~`) that draw on underneath (`00:24`).

## T3. Stomp Stack & Hero Crash-In
- **Reference:** `00:10–00:14`, `00:54–00:56`, `03:15`
- **Mechanics:**
  1. Line 1 (`THE LEGENDS`) pops on (`snapSettle`, `0.24 s`), Line 2 (`AND THE`) stamps below `0.28 s` later, Line 3 (`MYTHS`) slams bold in butter-yellow (`#E2CC86`) slightly larger (`1.35×`).
  2. Optional hero crash: on the final word (`THIS`), scale slams from `2.4× -> 1.0×` on `crashIn` (`peak 1.18` at `t=0.27`), layered directly in front of the previous two words (`JUST / LIKE`) with tiny radial spark ticks!

## T4. Arc Bend + Lightning Split
- **Reference:** `00:15–00:16`, `00:34–00:35`, `02:18–02:20`
- **Mechanics:**
  - **Arc Bend:** Each character is positioned along a circle whose curvature interpolates from flat (`radius = ∞`) to a rainbow arc (`arcSpan = 72°`, `radius = 0.68 H`) on `softLand` over `0.38 s`, rotating letters tangentially to the curve.
  - **Lightning Split:** On beat impact, a jagged multi-segment chalk-blue lightning bolt (`#8FB5D4`) flashes across the center for `4 stepped frames` (`0.40 s`), accompanied by concentric yellow chalk rings (`#E2CC86`) while the split halves subtly recoil `±14 px` outward!

## T5. Radial Crayon Sunburst & Confetti Puff Wipe
- **Reference:** `00:17–00:18`, `00:40`, `02:37`
- **Mechanics:**
  - **Sunburst Wipe (`00:40`):** 48–64 tapered hand-drawn crayon wedges in all 4 chalk colors shoot outward from canvas center (`r: 0 -> 1.35 * diag`) over `0.32 s` (`crashIn`), filling the frame for `2 stepped frames`, then iris-clearing from the center outward to reveal the next beat!
  - **Confetti Puff (`00:18`):** Outgoing phrase pops into a rough peach/yellow chalk smoke puff at center while `40–55` rectangular colored paper-chalk strips fly radially outward with tumbling angles (`accelExit`).

## T6. Comic Jagged Speech-Burst
- **Reference:** `00:19–00:21`
- **Mechanics:** A small jagged 12-point comic burst pops around lead word (`AND`) at top-left, then explodes outward (`popOver`, peak `1.08` at `t=0.72`) into a wide 28-spike electric blue chalk frame surrounding giant bold multicolored hero text (`BATMAN`), while slanted sub-words (`WITH HIS FISTS`) stamp diagonally below at `-14°` and `+10°`.

## T7. Eclipse Portal & Word-Split Reveal
- **Reference:** `01:31–01:36`
- **Mechanics:**
  - **Eclipse Portal (`01:31–01:32`):** A hand-drawn yellow chalk solar corona circle grows around a dark slate core (`scale: 0.18 -> 3.6` on `accelExit`), expanding until the dark inner disc swallows the entire screen as a clean slate portal for the next scene.
  - **Word-Split Reveal (`01:33–01:35`):** A centered word (`SUPERMAN`) cracks cleanly at its midpoint (`SUPE` slides left `-34% W`, `RMAN` slides right `+34% W` on `whip`) accompanied by outward chalk speed dashes, unveiling the next phrase (`A SUIT BEFORE`) right inside the opened gap!

## T8. Zoom-Through Tunnel & Concentric Beating Hearts
- **Reference:** `00:43–00:44`, `02:53–02:54`
- **Mechanics:** Outgoing bold word (`SOMEBODY`) accelerates massively toward the camera (`scale: 1.0 -> 5.5` on `crashOut`), clearing the center to reveal 3 concentric hand-drawn chalk hearts (blue outer, terracotta mid, yellow inner) pulsing outward on the beat, with tiny center text (`I CAN`) exploding into oversized slanted brush-block `KISS` (`snapSettle`).

## T9. 3D Long-Shadow Extruded Warp Text + Speed Lines
- **Reference:** `01:37–01:41`
- **Mechanics:** Render 14–18 stacked offset shadow copies behind each bold word projecting toward a vanishing point `(0.35 W, 0.95 H)` in chalk blue/stone (`#8FB5D4` / `#A9A396`), while the front chalk face rockets forward from `scale: 0.32 -> 1.45` (`accelExit`) tilted `-8°`, framed by `45` radial hyper-warp speed lines shooting from the vanishing point! Close the sequence with a central yellow paint-splat burst.

## T10. Concentric Rotating Lyric Rings -> Eye Vortex
- **Reference:** `01:13–01:16`, `02:09–02:12`
- **Mechanics:** Place the chorus phrase (`I WANT SOMETHING JUST LIKE THIS`) repeated around **3 concentric circular paths** (`r = 0.20 H, 0.33 H, 0.48 H`) rotating in alternating directions (`+22°/s`, `-16°/s`, `+12°/s` on `cruise`) around a central hand-drawn cratered moon, then hard-cut/zoom into a wide hand-drawn chalk eye whose iris spins as a hypnotic yellow galaxy spiral!

## T11. Beat-Grid Wireframe / Dashed-Outline `DOO` Pop
- **Reference:** `00:57–01:03`, `02:30–02:36`
- **Mechanics:** On each synth beat (`every 0.30–0.40 s`), hard-cut (1-frame step, zero fade!) scattered hook words (`DOO`) across an asymmetric 2×3 or diagonal layout cycling through **3 hand-drawn render styles**:
  1. **Solid Chalk Fill** (slanted italic marker)
  2. **Dashed Construction Outline** (`setLineDash([8, 6])` stepped chalk skeleton)
  3. **3D Isometric Extruded Block** (front outline + offset back face + connecting chalk ribs)
  Add tiny 6-ray hand-drawn starbursts (`✦`) flashing for `2 stepped frames` next to newly popped words.

## T12. Emblem Flag Pull-Back to Cosmic Zoom-Out
- **Reference:** `02:55–03:00`
- **Mechanics:** Arrange the final chorus inside a bold hand-drawn **diamond superhero emblem** centered on a waving striped flag (`sin(x + t*4)` stepped wave displacement). Hold for `1.2 s`, then pull the camera exponentially backward (`scale: 1.0 -> 0.14` on `accelExit`), revealing the flag planted atop a tiny hand-drawn moon drifting between a ringed Saturn planet and a sprawling chalk starfield!
