#!/usr/bin/env python3
"""Remove backgrounds from pixel-art sprites (checkerboard or solid beige)."""

from __future__ import annotations

import argparse
from collections import deque
from pathlib import Path

from PIL import Image


def color_dist(c1: tuple[int, int, int], c2: tuple[int, int, int]) -> float:
    return ((c1[0] - c2[0]) ** 2 + (c1[1] - c2[1]) ** 2 + (c1[2] - c2[2]) ** 2) ** 0.5


def sample_corner_colors(img: Image.Image) -> list[tuple[int, int, int]]:
    px = img.load()
    w, h = img.size
    coords = [
        (0, 0),
        (w - 1, 0),
        (0, h - 1),
        (w - 1, h - 1),
        (w // 2, 0),
        (0, h // 2),
    ]
    colors: list[tuple[int, int, int]] = []
    for x, y in coords:
        r, g, b, _ = px[x, y]
        colors.append((r, g, b))
    return colors


def is_neutral_light(r: int, g: int, b: int, spread_max: int, min_avg: int) -> bool:
    spread = max(r, g, b) - min(r, g, b)
    if spread > spread_max:
        return False
    return (r + g + b) / 3 >= min_avg


def detect_mode(img: Image.Image) -> str:
    corners = sample_corner_colors(img)
    neutral = sum(1 for c in corners if is_neutral_light(*c, spread_max=25, min_avg=170))
    # Checkerboard: multiple light neutral grays/whites at corners
    grays = [c for c in corners if is_neutral_light(*c, spread_max=20, min_avg=175)]
    if len(grays) >= 3:
        unique = len({(r // 8, g // 8, b // 8) for r, g, b in grays})
        if unique >= 2:
            return "checkerboard"
    if neutral >= 4:
        avg = sum(sum(c) for c in corners) / (len(corners) * 3)
        if 175 <= avg <= 245:
            return "checkerboard"
    return "beige"


def remove_checkerboard(
    img: Image.Image,
    tolerance: float,
    spread_max: int,
    min_avg: int,
) -> tuple[Image.Image, int]:
    out = img.convert("RGBA")
    px = out.load()
    w, h = out.size
    corner_colors = sample_corner_colors(out)

    def is_background(r: int, g: int, b: int) -> bool:
        if not is_neutral_light(r, g, b, spread_max, min_avg):
            return False
        return min(color_dist((r, g, b), c) for c in corner_colors) <= tolerance

    visited = [[False] * w for _ in range(h)]
    q: deque[tuple[int, int]] = deque()
    removed = 0

    def try_seed(x: int, y: int) -> None:
        if visited[y][x]:
            return
        r, g, b, _ = px[x, y]
        if is_background(r, g, b):
            visited[y][x] = True
            q.append((x, y))

    for x in range(w):
        try_seed(x, 0)
        try_seed(x, h - 1)
    for y in range(h):
        try_seed(0, y)
        try_seed(w - 1, y)

    while q:
        x, y = q.popleft()
        r, g, b, _ = px[x, y]
        px[x, y] = (r, g, b, 0)
        removed += 1
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h:
                try_seed(nx, ny)

    return out, removed


def remove_beige(
    img: Image.Image,
    tolerance: float,
) -> tuple[Image.Image, int]:
    out = img.convert("RGBA")
    px = out.load()
    w, h = out.size
    corner_colors = sample_corner_colors(out)
    # Use most common corner as primary bg; all within tolerance are bg
    bg = corner_colors[0]
    removed = 0

    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if min(color_dist((r, g, b), c) for c in corner_colors) <= tolerance:
                px[x, y] = (r, g, b, 0)
                removed += 1

    return out, removed


def remove_background(
    img: Image.Image,
    mode: str = "auto",
    tolerance: float = 28.0,
    spread_max: int = 20,
    min_avg: int = 175,
) -> tuple[Image.Image, int, str]:
    resolved = detect_mode(img) if mode == "auto" else mode
    if resolved == "checkerboard":
        result, removed = remove_checkerboard(img, tolerance, spread_max, min_avg)
    else:
        result, removed = remove_beige(img, tolerance)
    return result, removed, resolved


def process_file(
    input_path: Path,
    output_path: Path,
    mode: str,
    tolerance: float,
    spread_max: int,
    min_avg: int,
) -> dict:
    img = Image.open(input_path)
    total = img.size[0] * img.size[1]
    out, removed, resolved = remove_background(
        img, mode=mode, tolerance=tolerance, spread_max=spread_max, min_avg=min_avg
    )
    output_path.parent.mkdir(parents=True, exist_ok=True)
    out.save(output_path, "PNG")
    return {
        "input": str(input_path),
        "output": str(output_path),
        "mode": resolved,
        "size": img.size,
        "total_pixels": total,
        "transparent_pixels": removed,
        "opaque_pixels": total - removed,
        "percent_removed": round(100 * removed / total, 1),
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Remove pixel-art sprite backgrounds")
    parser.add_argument("input", type=Path, help="Input PNG path")
    parser.add_argument("-o", "--output", type=Path, help="Output PNG path")
    parser.add_argument(
        "-m",
        "--mode",
        choices=["auto", "checkerboard", "beige"],
        default="auto",
        help="Background type (default: auto)",
    )
    parser.add_argument(
        "-t",
        "--tolerance",
        type=float,
        default=28.0,
        help="Color distance tolerance (default: 28)",
    )
    parser.add_argument(
        "--spread-max",
        type=int,
        default=20,
        help="Max RGB spread for neutral checkerboard cells (default: 20)",
    )
    parser.add_argument(
        "--min-avg",
        type=int,
        default=175,
        help="Min average brightness for bg candidates (default: 175)",
    )
    args = parser.parse_args()

    output = args.output or args.input.with_stem(args.input.stem + "_clean")
    stats = process_file(
        args.input,
        output,
        args.mode,
        args.tolerance,
        args.spread_max,
        args.min_avg,
    )

    print(f"Input:      {stats['input']}")
    print(f"Output:     {stats['output']}")
    print(f"Mode:       {stats['mode']}")
    print(f"Size:       {stats['size'][0]}x{stats['size'][1]}")
    print(f"Transparent: {stats['transparent_pixels']} px ({stats['percent_removed']}%)")
    print(f"Opaque:      {stats['opaque_pixels']} px")


if __name__ == "__main__":
    main()
