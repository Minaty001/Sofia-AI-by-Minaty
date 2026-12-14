#!/usr/bin/env python3
"""
Process Nano Banana 2x2 character sprite sheets (sheet_a + sheet_b) into
normalized, transparent RGBA WebP spritesheets (4x2 grid) and portrait thumbnails.

Aspects:
  - realistic (default): 192x288 cells -> 768x576 sheet.webp + 160x200 thumb.webp
  - square:              192x192 cells -> 768x384 sheet.webp + 128x128 thumb.webp

Frame order in sheet.webp:
  Row 0: smile (0,0), walk (1,0), sleep (2,0), flying_kiss (3,0)
  Row 1: jump  (0,1), read_book (1,1), laser_toy (2,1), cute_work (3,1)
"""

import argparse
import collections
import math
import os
import sys
from typing import Tuple

from PIL import Image, ImageFilter


ASPECT_PRESETS = {
    "realistic": {"cell_w": 192, "cell_h": 288, "thumb_w": 160, "thumb_h": 200},
    "square": {"cell_w": 192, "cell_h": 192, "thumb_w": 128, "thumb_h": 128},
}
PAD_X = 10
PAD_TOP = 10
PAD_BOTTOM = 8


def detect_bg_color(img: Image.Image) -> Tuple[int, int, int]:
    """Sample image corners to determine the dominant chroma background color."""
    rgb = img.convert("RGB")
    w, h = rgb.size
    samples = []
    for x in (4, 12, w - 5, w - 13):
        for y in (4, 12, h - 5, h - 13):
            samples.append(rgb.getpixel((x, y)))
    # Median per channel resists JPEG compression artifacts
    rs = sorted(p[0] for p in samples)
    gs = sorted(p[1] for p in samples)
    bs = sorted(p[2] for p in samples)
    mid = len(samples) // 2
    return (rs[mid], gs[mid], bs[mid])


def chroma_mode(bg: Tuple[int, int, int]) -> str:
    r, g, b = bg
    if g > 170 and g > r + 45 and g > b + 45:
        return "green"
    if r > 170 and b > 170 and g < 120:
        return "magenta"
    if b > 170 and r < 120 and g < 120:
        return "blue"
    if r > 220 and g > 220 and b > 220:
        return "white"
    return "generic"


def remove_background_cell(cell: Image.Image, bg: Tuple[int, int, int]) -> Image.Image:
    """Flood-fill outer background + soft chroma matting + edge despill."""
    rgba = cell.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()
    mode = chroma_mode(bg)
    br, bg_g, bb = bg

    def bg_distance(r: int, g: int, b: int) -> float:
        if mode == "green":
            # Strong green dominance score
            other = max(r, b)
            green_excess = g - other
            if green_excess > 32 and g > 110:
                return max(0.0, 90.0 - green_excess)
            return math.sqrt((r - br) ** 2 + (g - bg_g) ** 2 + (b - bb) ** 2)
        if mode == "magenta":
            other = g
            mag_excess = min(r, b) - other
            if mag_excess > 32 and r > 110 and b > 110:
                return max(0.0, 90.0 - mag_excess)
            return math.sqrt((r - br) ** 2 + (g - bg_g) ** 2 + (b - bb) ** 2)
        if mode == "blue":
            other = max(r, g)
            blue_excess = b - other
            if blue_excess > 32 and b > 110:
                return max(0.0, 90.0 - blue_excess)
            return math.sqrt((r - br) ** 2 + (g - bg_g) ** 2 + (b - bb) ** 2)
        return math.sqrt((r - br) ** 2 + (g - bg_g) ** 2 + (b - bb) ** 2)

    # 1. Flood-fill from all 4 borders to isolate exterior background
    # (prevents accidentally erasing interior highlights on white/colored characters)
    visited = bytearray(w * h)
    exterior = bytearray(w * h)
    q = collections.deque()

    hard_thresh = 105.0 if mode in ("green", "magenta", "blue") else 42.0
    soft_thresh = 155.0 if mode in ("green", "magenta", "blue") else 68.0

    for x in range(w):
        for y in (0, h - 1):
            idx = y * w + x
            if not visited[idx]:
                visited[idx] = 1
                r, g, b, _ = px[x, y]
                if bg_distance(r, g, b) < soft_thresh:
                    q.append((x, y))
                    exterior[idx] = 1
    for y in range(h):
        for x in (0, w - 1):
            idx = y * w + x
            if not visited[idx]:
                visited[idx] = 1
                r, g, b, _ = px[x, y]
                if bg_distance(r, g, b) < soft_thresh:
                    q.append((x, y))
                    exterior[idx] = 1

    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                nidx = ny * w + nx
                if not visited[nidx]:
                    visited[nidx] = 1
                    r, g, b, _ = px[nx, ny]
                    if bg_distance(r, g, b) < soft_thresh:
                        exterior[nidx] = 1
                        q.append((nx, ny))

    # 2. Apply soft alpha to exterior pixels AND interior chroma pockets (green/magenta/blue)
    is_chroma = mode in ("green", "magenta", "blue")
    for y in range(h):
        for x in range(w):
            idx = y * w + x
            r, g, b, a = px[x, y]
            d = bg_distance(r, g, b)
            if exterior[idx] or (is_chroma and d <= hard_thresh):
                if d <= hard_thresh:
                    px[x, y] = (0, 0, 0, 0)
                else:
                    alpha = int(255 * min(1.0, (d - hard_thresh) / max(1.0, (soft_thresh - hard_thresh))))
                    nr, ng, nb = despill(r, g, b, mode)
                    px[x, y] = (nr, ng, nb, alpha)
            elif is_chroma and d <= soft_thresh:
                # Soft-key interior semi-transparent chroma fringes (between hair strands)
                alpha = int(255 * min(1.0, (d - hard_thresh) / max(1.0, (soft_thresh - hard_thresh))))
                nr, ng, nb = despill(r, g, b, mode)
                px[x, y] = (nr, ng, nb, min(a, alpha))
            else:
                # Check if adjacent to exterior for edge despill
                near_ext = False
                for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                    if 0 <= nx < w and 0 <= ny < h and exterior[ny * w + nx]:
                        near_ext = True
                        break
                if near_ext:
                    nr, ng, nb = despill(r, g, b, mode)
                    px[x, y] = (nr, ng, nb, a)

    # 3. Remove tiny isolated 1-2px specks and smooth alpha fringe
    alpha_band = rgba.getchannel("A")
    apx = alpha_band.load()
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            if apx[x, y] > 0:
                neighbors = sum(
                    1 for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1))
                    if apx[nx, ny] > 32
                )
                if neighbors == 0:
                    px[x, y] = (0, 0, 0, 0)

    alpha_band = rgba.getchannel("A")
    blurred = alpha_band.filter(ImageFilter.GaussianBlur(radius=0.45))
    apx = alpha_band.load()
    bpx = blurred.load()
    for y in range(h):
        for x in range(w):
            a = apx[x, y]
            if a == 0:
                continue
            ba = bpx[x, y]
            if ba < 245:
                r, g, b, _ = px[x, y]
                nr, ng, nb = despill(r, g, b, mode)
                px[x, y] = (nr, ng, nb, min(a, ba))

    return rgba


def despill(r: int, g: int, b: int, mode: str) -> Tuple[int, int, int]:
    if mode == "green":
        limit = (r + b) // 2 + 8
        if g > limit:
            return (r, limit, b)
    elif mode == "magenta":
        limit = g + 16
        if r > limit and b > limit:
            scale = min(r, b) - limit
            return (max(0, r - scale // 2), g, max(0, b - scale // 2))
    elif mode == "blue":
        limit = (r + g) // 2 + 8
        if b > limit:
            return (r, g, limit)
    return (r, g, b)


def crop_and_measure(rgba: Image.Image) -> tuple[Image.Image, int, int]:
    bbox = rgba.getbbox()
    if not bbox:
        raise ValueError("Empty sprite cell after background removal!")
    cropped = rgba.crop(bbox)
    return cropped, cropped.width, cropped.height


def fit_to_cell(
    rgba: Image.Image,
    cell_w: int,
    cell_h: int,
    anchor_bottom: bool = True,
    ref_scale: float | None = None,
) -> Image.Image:
    """Trim transparent margins and fit character inside cell_w x cell_h.

    When ref_scale is provided (from the standing smile frame), other poses
    share the same base scale (clamped to never overflow or look wildly out
    of proportion) so seated/sleeping figures keep matching head size.
    """
    cropped, cw, ch = crop_and_measure(rgba)
    max_w = cell_w - PAD_X * 2
    max_h = cell_h - PAD_TOP - PAD_BOTTOM
    fit_scale = min(max_w / cw, max_h / ch)
    if ref_scale is not None:
        # Keep pose proportions consistent with standing pose without clipping
        scale = min(fit_scale, ref_scale * 1.04)
    else:
        scale = fit_scale
    nw = max(1, round(cw * scale))
    nh = max(1, round(ch * scale))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (cell_w, cell_h), (0, 0, 0, 0))
    ox = (cell_w - nw) // 2
    if anchor_bottom:
        oy = cell_h - PAD_BOTTOM - nh
    else:
        oy = (cell_h - nh) // 2
    canvas.paste(resized, (ox, oy), resized)
    return canvas


def build_thumbnail(smile_cell: Image.Image, thumb_w: int, thumb_h: int) -> Image.Image:
    """Create a crisp bust/portrait thumbnail from the smile sprite."""
    bbox = smile_cell.getbbox()
    if not bbox:
        return smile_cell.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
    cropped = smile_cell.crop(bbox)
    cw, ch = cropped.size
    # Focus on upper bust/face (~60% for tall realistic figures, ~86% for square)
    ratio = 0.62 if thumb_h > thumb_w else 0.86
    crop_h = min(ch, max(cw, int(ch * ratio)))
    focused = cropped.crop((0, 0, cw, crop_h))
    pad = 6
    scale = min((thumb_w - pad * 2) / focused.width, (thumb_h - pad * 2) / focused.height)
    nw = max(1, round(focused.width * scale))
    nh = max(1, round(focused.height * scale))
    resized = focused.resize((nw, nh), Image.Resampling.LANCZOS)
    out = Image.new("RGBA", (thumb_w, thumb_h), (0, 0, 0, 0))
    out.paste(resized, ((thumb_w - nw) // 2, (thumb_h - nh) // 2), resized)
    return out


def slice_2x2(path: str) -> list[Image.Image]:
    img = Image.open(path)
    w, h = img.size
    bg = detect_bg_color(img)
    hw, hh = w // 2, h // 2
    quads = [
        img.crop((0, 0, hw, hh)),
        img.crop((hw, 0, w, hh)),
        img.crop((0, hh, hw, h)),
        img.crop((hw, hh, w, h)),
    ]
    return [remove_background_cell(q, bg) for q in quads]


def process_character(
    char_id: str,
    sheet_a: str,
    sheet_b: str | None,
    out_dir: str,
    aspect: str = "square",
) -> dict:
    preset = ASPECT_PRESETS.get(aspect, ASPECT_PRESETS["square"])
    cell_w, cell_h = preset["cell_w"], preset["cell_h"]
    thumb_w, thumb_h = preset["thumb_w"], preset["thumb_h"]

    frames_a = slice_2x2(sheet_a)  # smile, walk, sleep, flying_kiss
    if sheet_b:
        frames_b = slice_2x2(sheet_b)  # jump, read_book, laser_toy, cute_work
        poses_ready = 8
    else:
        # Partial 4-pose mode: temporarily populate Row 1 with matching poses until sheet_b is generated
        frames_b = [frames_a[0], frames_a[0], frames_a[1], frames_a[0]]
        poses_ready = 4
    all_frames = frames_a + frames_b

    # Measure reference standing smile frame so sleeping/wide poses match head scale
    _, ref_w, ref_h = crop_and_measure(all_frames[0])
    max_w = cell_w - PAD_X * 2
    max_h = cell_h - PAD_TOP - PAD_BOTTOM
    ref_scale = min(max_w / ref_w, max_h / ref_h)

    sheet = Image.new("RGBA", (cell_w * 4, cell_h * 2), (0, 0, 0, 0))
    fitted_cells = []
    for idx, frame in enumerate(all_frames):
        cell = fit_to_cell(
            frame,
            cell_w,
            cell_h,
            anchor_bottom=(idx != 4),
            ref_scale=(None if idx == 0 else ref_scale),
        )
        fitted_cells.append(cell)
        col = idx % 4
        row = idx // 4
        sheet.paste(cell, (col * cell_w, row * cell_h), cell)

    char_out = os.path.join(out_dir, char_id)
    os.makedirs(char_out, exist_ok=True)
    sheet_path = os.path.join(char_out, "sheet.webp")
    thumb_path = os.path.join(char_out, "thumb.webp")

    sheet.save(sheet_path, "WEBP", quality=88, method=6)
    thumb = build_thumbnail(fitted_cells[0], thumb_w, thumb_h)
    thumb.save(thumb_path, "WEBP", quality=88, method=6)

    return {
        "id": char_id,
        "aspect": aspect,
        "poses_ready": poses_ready,
        "sheet_size": (cell_w * 4, cell_h * 2),
        "thumb_size": (thumb_w, thumb_h),
        "sheet_bytes": os.path.getsize(sheet_path),
        "thumb_bytes": os.path.getsize(thumb_path),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Process Nano Banana 2x2 character sprite sheets.")
    parser.add_argument("--id", required=True, help="Character ID")
    parser.add_argument("--sheet-a", required=True, help="Path to 2x2 sheet A (smile, walk, sleep, kiss)")
    parser.add_argument("--sheet-b", default=None, help="Optional path to 2x2 sheet B (jump, book, laser, work)")
    parser.add_argument("--out-dir", default="assets/mascots", help="Output directory")
    parser.add_argument("--aspect", choices=("realistic", "square"), default="square", help="Cell aspect preset")
    args = parser.parse_args()

    res = process_character(args.id, args.sheet_a, args.sheet_b, args.out_dir, aspect=args.aspect)
    print(f"[{res['id']}] aspect={res['aspect']} poses={res['poses_ready']}/8 sheet={res['sheet_size']} ({res['sheet_bytes']/1024:.1f} KB), thumb={res['thumb_size']} ({res['thumb_bytes']/1024:.1f} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
