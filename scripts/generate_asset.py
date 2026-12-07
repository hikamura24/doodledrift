#!/usr/bin/env python3
"""
doodledrift BYOK Asset Generator (by Raze24)

Generates hand-drawn midnight-chalkboard & pastel-crayon props/backdrops using
the user's own GEMINI_API_KEY via the official Google GenAI Interactions API
(gemini-nano-banana-2.1).

Usage:
  export GEMINI_API_KEY="your-key"
  python scripts/generate_asset.py "superhero kid flying past ringed Saturn" --out custom-assets/hero-flight.png

  # Print the style-locked prompt for manual use in Google Flow (no API call):
  python scripts/generate_asset.py "alien DJ band on spaceship" --dry-run
"""

from __future__ import annotations

import argparse
import base64
import os
import sys
from pathlib import Path

STYLE_LOCK = (
    "Hand-drawn 2D cel-animation chalk and pastel crayon illustration on a flat "
    "deep midnight slate chalkboard background (#13222B). Strictly use ONLY four "
    "muted pastel chalk stick colors: butter yellow (#E2CC86), terracotta peach "
    "(#D9966E), chalk sky blue (#8FB5D4), and warm chalk stone (#A9A396). "
    "Rough dry-crayon textured outlines, playful storybook sketch energy, slight "
    "hand-drawn imperfection, centered composition with generous negative slate "
    "space around edges for easy compositing. No photorealism, no 3D glossy "
    "rendering, no gradients, no neon glow, no text or watermarks."
)

PRESETS = {
    "prop": "Isolated single hand-drawn doodle prop centered cleanly on solid #13222B midnight slate.",
    "backdrop": "Full-bleed starry midnight chalkboard scene (#13222B) with twinkling hand-drawn chalk stars and loose negative space in center for kinetic lyrics.",
    "character": "Playful sketchy hand-drawn character silhouette in rough chalk strokes with minimal cross-hatching on solid #13222B slate.",
    "burst": "Dynamic comic-book hand-drawn graphic accent (speed lines, radial crayon rays, or jagged chalk burst) centered on solid #13222B slate.",
}


def build_prompt(subject: str, preset: str) -> str:
    preset_hint = PRESETS.get(preset, PRESETS["prop"])
    return f"{subject.strip()}. {preset_hint} {STYLE_LOCK}"


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Generate doodledrift style-locked chalk assets using your own GEMINI_API_KEY."
    )
    parser.add_argument("subject", help="What to draw (e.g. 'vintage telescope with stars')")
    parser.add_argument(
        "--preset",
        choices=sorted(PRESETS.keys()),
        default="prop",
        help="Composition preset (default: prop)",
    )
    parser.add_argument(
        "--model",
        default="gemini-nano-banana-2.1",
        help="Gemini image model (default: gemini-nano-banana-2.1; also gemini-3-pro-image or gemini-3.1-flash-lite-image)",
    )
    parser.add_argument(
        "--aspect-ratio",
        default="1:1",
        help="Output aspect ratio (e.g. 1:1, 16:9, 9:16; default: 1:1)",
    )
    parser.add_argument(
        "--size",
        default="1K",
        choices=["1K", "2K", "4K"],
        help="Image resolution tier (default: 1K)",
    )
    parser.add_argument(
        "--out",
        default="custom-assets/generated-prop.png",
        help="Output PNG path (default: custom-assets/generated-prop.png)",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Print the style-locked prompt (ready to paste into Google Flow or Gemini CLI) without calling the API.",
    )
    args = parser.parse_args()

    prompt = build_prompt(args.subject, args.preset)

    if args.dry_run:
        print("=== doodledrift Style-Locked Prompt (Google Flow / Gemini API) ===\n")
        print(prompt)
        return 0

    if not os.environ.get("GEMINI_API_KEY"):
        print(
            "Error: GEMINI_API_KEY is not set.\n"
            "Set your own API key first:\n"
            "  PowerShell: $env:GEMINI_API_KEY = 'your-key'\n"
            "  bash/zsh:   export GEMINI_API_KEY='your-key'\n"
            "Or pass --dry-run to print a Google Flow-ready prompt without an API key.",
            file=sys.stderr,
        )
        return 1

    try:
        from google import genai
    except ImportError:
        print(
            "Error: google-genai SDK is not installed.\n"
            "Install it with: pip install -U google-genai",
            file=sys.stderr,
        )
        return 1

    client = genai.Client()
    print(f"Generating with {args.model} ({args.aspect_ratio}, {args.size})...")
    interaction = client.interactions.create(
        model=args.model,
        input=prompt,
        response_format={
            "type": "image",
            "aspect_ratio": args.aspect_ratio,
            "image_size": args.size,
        },
    )

    output_image = getattr(interaction, "output_image", None)
    if not output_image or not getattr(output_image, "data", None):
        print("Error: No image returned by the Gemini API.", file=sys.stderr)
        return 1

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_bytes(base64.b64decode(output_image.data))
    print(f"Saved style-locked chalk asset -> {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
