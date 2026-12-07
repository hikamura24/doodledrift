# Procedural Chalk Brush, Speed Lines & Hand-Drawn Props

Because **`doodledrift`** uses **zero Gaussian motion blur**, energy comes from expressive hand-drawn graphic elements drawn directly on HTML5 Canvas or SVG.

---

## 1. Dry-Chalk Multi-Pass Stroke Helper

Instead of calling `ctx.stroke()` once (which looks like a sterile vector line), draw **2–3 jittered chalk passes** driven by the deterministic `10 fps` `boilSeed`:

```ts
export function chalkLine(
  ctx: CanvasRenderingContext2D,
  x1: number, y1: number,
  x2: number, y2: number,
  color: string,
  width: number,
  rng: () => number,
  segments = 6,
  roughness = 2.2
) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (let pass = 0; pass < 2; pass++) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.globalAlpha = pass === 0 ? 0.92 : 0.42;
    ctx.lineWidth = pass === 0 ? width : width * 0.65;
    for (let i = 0; i <= segments; i++) {
      const p = i / segments;
      const jitter = (i === 0 || i === segments) ? roughness * 0.4 : roughness;
      const px = x1 + (x2 - x1) * p + (rng() - 0.5) * jitter * 2;
      const py = y1 + (y2 - y1) * p + (rng() - 0.5) * jitter * 2;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}
```

---

## 2. Graphic Speed-Line Grammars

Match the speed-line geometry to the direction of motion:

| Motion Type | Speed-Line Geometry | Palette Mix |
| :--- | :--- | :--- |
| **Vertical Flight / Drop (`01:19`, `02:05`)** | 18–28 vertical streaks spanning `12%–45% H`, sliding rapidly up/down at `900–1400 px/s` | Yellow + Peach + Stone |
| **Horizontal Flight (`03:23`)** | 16–24 horizontal streaks across screen with tapered ends | Peach + Yellow + Blue |
| **Radial Superhero Warp (`01:06`, `01:38`)** | 40–60 rays radiating from center or vanishing point `(0.35 W, 0.95 H)` | All 4 chalk colors alternating |
| **Micro Impact Sparks (`00:41`, `01:02`)** | 5–7 short `10–22 px` radial ticks flashing for `2 stepped frames` beside newly stamped words | Yellow + Peach |

---

## 3. Signature Storybook Props (Zero External Images Needed)

Every prop in *Something Just Like This* can be procedurally sketched in 10–30 lines of Canvas/SVG code:
- **Jagged Comic Speech Burst (`T6`):** Polar polygon with `28–36` alternating inner/outer radii (`r ± 18%`) + seeded chalk wobble.
- **Solar Eclipse Corona (`T7`):** Outer scalloped yellow chalk ring + solid `#13222B` inner disc expanding on `accelExit`.
- **Concentric Beating Hearts (`T8`):** Parametric heart curve `x = 16 sin³(θ)`, `y = -(13 cos θ - 5 cos 2θ - 2 cos 3θ - cos 4θ)` drawn at 3 nested scales with phase-shifted beat pulse.
- **Cratered Moon & Ringed Saturn (`T10`, `T12`):** Chalk circle filled with diagonal scribble hatching (`45°` rough strokes) + elliptical tilted planetary ring passing in front/behind.
- **Lightning Bolt (`T4`):** 9-segment jagged polyline splitting top-to-bottom with 2 thin branching forks, flashing at full alpha for `3–4` stepped frames.
