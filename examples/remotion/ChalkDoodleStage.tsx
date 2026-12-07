// doodledrift — Midnight Chalkboard & Crayon Cel-Animated Lyric Engine (by Raze24)
// Inspired by James Zwadlo (Something Just Like This) × motionmaxxing crisp-steps curves.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, useCurrentFrame, useVideoConfig } from "remotion";

export const CHALK_PALETTE = {
  groundDeep: "#0f1c24",
  groundMid: "#172934",
  yellow: "#E2CC86",
  peach: "#D9966E",
  blue: "#8FB5D4",
  stone: "#A9A396",
} as const;

const STICKS = [
  CHALK_PALETTE.yellow,
  CHALK_PALETTE.peach,
  CHALK_PALETTE.blue,
  CHALK_PALETTE.stone,
];

// motionmaxxing measured curves (crisp-steps compatible)
const clamp01 = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : v);
const guard = (f: (t: number) => number) => (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : f(t));
const powerOut = (p: number) => (t: number) => 1 - Math.pow(1 - t, p);
const powerIn = (p: number) => (t: number) => Math.pow(t, p);
const expoOut = (k: number) => {
  const d = 1 - Math.exp(-k);
  return (t: number) => (1 - Math.exp(-k * t)) / d;
};
const snapRamp = (w: number, tau: number) => {
  const n = w * (1 - Math.exp(-1 / tau)) + (1 - w);
  return (t: number) => (w * (1 - Math.exp(-t / tau)) + (1 - w) * t) / n;
};
const snapOver = (A: number, ta: number, td: number) => {
  const f = (t: number) => (1 + A * Math.exp(-t / td)) * (1 - Math.exp(-t / ta));
  const n = f(1);
  return (t: number) => f(t) / n;
};
const spring = (c: number, om: number) => {
  const f = (t: number) => 1 - Math.exp(-c * t) * (Math.cos(om * t) + (c / om) * Math.sin(om * t));
  const n = f(1);
  return (t: number) => f(t) / n;
};

export const EASE = {
  crashIn: guard(snapOver(2.0, 0.19, 0.218)),
  popOver: guard(spring(2.67, 4.36)),
  snapSettle: guard(snapRamp(0.942, 0.118)),
  softLand: guard(expoOut(3.41)),
  whip: guard(powerOut(2.52)),
  accelExit: guard(powerIn(2.6)),
  crashOut: guard(powerIn(3.97)),
};

export type DoodleTransition =
  | "chalk-wipe"   // T1
  | "draw-on"      // T2
  | "stomp-crash"  // T3
  | "arc-bolt"     // T4
  | "sunburst"     // T5
  | "comic-burst"  // T6
  | "eclipse-split"// T7
  | "heart-tunnel" // T8
  | "warp-3d"      // T9
  | "lyric-rings"  // T10
  | "doo-pop"      // T11
  | "flag-zoom";   // T12

export interface ChalkCue {
  id: string;
  transition: DoodleTransition;
  startSec: number;
  endSec: number;
  lines: string[];
  accentWord?: string;
  /** Optional custom PNG/SVG/MP4 asset (from scripts/generate_asset.py, Google Flow, or Procreate) */
  propSrc?: string;
  propType?: "image" | "video";
  propPosition?: "behind" | "above" | "background";
  propScale?: number;
}

export interface ChalkDoodleStageProps {
  cues: ChalkCue[];
  boilFps?: number;
  blockFont?: string;
  scriptFont?: string;
}

/**
 * Deterministic seek-safe Remotion stage rendering doodledrift's
 * midnight chalkboard world, 10fps on-twos SVG chalk line-boil,
 * 4-color pastel sticks, and crisp-steps graphic transitions.
 */
export const ChalkDoodleStage: React.FC<ChalkDoodleStageProps> = ({
  cues,
  boilFps = 10,
  blockFont = '"Fredoka", "Segoe Print", cursive',
  scriptFont = '"Patrick Hand", "Segoe Print", cursive',
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const boilSeed = (Math.floor(t * boilFps) % 24) + 1;
  const unit = Math.min(width, height);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, ${CHALK_PALETTE.groundMid}, ${CHALK_PALETTE.groundDeep})`,
        overflow: "hidden",
      }}
    >
      {/* Seek-safe 10fps chalk-edge boil filter (zero Gaussian motion blur!) */}
      <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden>
        <defs>
          <filter id="dd-chalk-boil" x="-12%" y="-12%" width="124%" height="124%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.036"
              numOctaves={2}
              seed={boilSeed}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={2.4}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Subtle twinkling starfield */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0, filter: "url(#dd-chalk-boil)" }}
      >
        {Array.from({ length: 28 }).map((_, i) => {
          const sx = ((i * 197.3 + t * (i % 2 === 0 ? 5 : -3)) % width + width) % width;
          const sy = (i * 131.7) % height;
          const op = 0.4 + 0.35 * Math.sin(t * 2.2 + i);
          return (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={1.8 + (i % 3)}
              fill={i % 3 === 0 ? CHALK_PALETTE.yellow : CHALK_PALETTE.stone}
              opacity={op}
            />
          );
        })}
      </svg>

      {cues.map((cue, cIdx) => {
        if (t < cue.startSec || t > cue.endSec) return null;
        const local = t - cue.startSec;
        const dur = Math.max(0.01, cue.endSec - cue.startSec);

        // Compute transition transform & graphic overlay (zero Gaussian blur)
        let scale = 1;
        let rot = -2;
        if (cue.transition === "stomp-crash") {
          scale = 0.4 + EASE.crashIn(clamp01(local / 0.36)) * 0.6;
        } else if (cue.transition === "comic-burst") {
          scale = EASE.popOver(clamp01(local / 0.5));
        } else if (cue.transition === "warp-3d") {
          scale = 0.65 + EASE.accelExit(clamp01(local / dur)) * 0.7;
          rot = -8;
        } else if (cue.transition === "flag-zoom") {
          scale = 1 - EASE.accelExit(clamp01((local - dur * 0.4) / (dur * 0.6))) * 0.8;
        }

        return (
          <AbsoluteFill
            key={cue.id}
            style={{
              justifyContent: "center",
              alignItems: "center",
              filter: "url(#dd-chalk-boil)",
              transform: `scale(${scale}) rotate(${rot}deg)`,
            }}
          >
            {/* Optional custom image/SVG/video prop (blends #13222B chalkboard seamlessly via lighten) */}
            {cue.propSrc && (() => {
              const pos = cue.propPosition ?? "behind";
              const pScale = cue.propScale ?? (pos === "background" ? 1 : 0.72);
              const mediaStyle: React.CSSProperties =
                pos === "background"
                  ? {
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      mixBlendMode: "lighten",
                      opacity: 0.9,
                    }
                  : {
                      position: "absolute",
                      maxWidth: `${Math.round(58 * pScale)}%`,
                      maxHeight: `${Math.round(58 * pScale)}%`,
                      top: pos === "above" ? "10%" : undefined,
                      objectFit: "contain",
                      mixBlendMode: "lighten",
                      opacity: pos === "behind" ? 0.55 : 0.94,
                    };

              return cue.propType === "video" ? (
                <OffthreadVideo src={cue.propSrc} style={mediaStyle} muted />
              ) : (
                <Img src={cue.propSrc} style={mediaStyle} />
              );
            })()}

            {/* Optional comic burst ring for T6 */}
            {cue.transition === "comic-burst" && (
              <svg
                width={width * 0.75}
                height={height * 0.45}
                viewBox="0 0 800 320"
                style={{ position: "absolute" }}
              >
                <polygon
                  points="40,40 140,65 240,25 360,55 480,20 600,55 740,30 710,130 780,175 705,220 750,290 610,260 490,300 370,265 250,295 140,260 35,285 80,195 20,145 85,105"
                  fill="none"
                  stroke={CHALK_PALETTE.blue}
                  strokeWidth={6}
                />
              </svg>
            )}

            {/* Multicolored chalk lines */}
            <div style={{ textAlign: "center", lineHeight: 1.15 }}>
              {cue.lines.map((line, li) => {
                const chars = Array.from(line);
                const visible =
                  cue.transition === "draw-on"
                    ? Math.floor(clamp01((local - li * 0.6) / 0.85) * (chars.length + 1))
                    : chars.length;

                return (
                  <div
                    key={li}
                    style={{
                      fontFamily: li === 0 && cue.transition === "draw-on" ? scriptFont : blockFont,
                      fontSize: unit * (li === cue.lines.length - 1 ? 0.12 : 0.095),
                      fontWeight: 700,
                      letterSpacing: "0.03em",
                      textShadow:
                        cue.transition === "warp-3d"
                          ? `-6px 8px 0 ${CHALK_PALETTE.blue}, -12px 16px 0 ${CHALK_PALETTE.blue}, -18px 24px 0 ${CHALK_PALETTE.stone}`
                          : "3px 4px 0 rgba(9,16,22,0.65)",
                    }}
                  >
                    {chars.map((ch, ci) => (
                      <span
                        key={ci}
                        style={{
                          display: "inline-block",
                          opacity: ci < visible ? 0.94 : 0,
                          color: STICKS[(ci + li + cIdx) % STICKS.length],
                          transform: `translateY(${Math.sin(ci * 1.3) * 4}px)`,
                        }}
                      >
                        {ch === " " ? "\u00A0" : ch}
                      </span>
                    ))}
                  </div>
                );
              })}
            </div>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
