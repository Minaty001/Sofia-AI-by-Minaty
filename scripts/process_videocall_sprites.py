#!/usr/bin/env python3
"""
Process Video Call character portrait images (single or 2x2 outfit grids)
into normalized transparent RGBA WebP sprites and compute per-portrait face
anchors (eyeY, mouthY, faceCenterX, skinColor) for 60fps real-time lip-sync,
blinking, blushing, and facial reaction overlays.
"""

import argparse
import json
import os
import sys
from typing import Dict, List, Optional, Tuple

from PIL import Image, ImageDraw

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if REPO_ROOT not in sys.path:
    sys.path.insert(0, REPO_ROOT)

from scripts.process_chibi_sprites import detect_bg_color, remove_background_cell

TARGET_W = 480
TARGET_H = 640


def _find_split_coord(img: Image.Image, bg: Tuple[int, int, int], axis: int) -> int:
    """Find cleanest empty chroma-background seam near center along axis (0=X, 1=Y)."""
    rgb = img.convert("RGB")
    w, h = rgb.size
    px = rgb.load()
    br, bg_g, bb = bg
    span = w if axis == 0 else h
    other = h if axis == 0 else w
    lo = int(span * 0.42)
    hi = int(span * 0.58)
    best_pos = span // 2
    best_score = -1

    for pos in range(lo, hi + 1):
        bg_count = 0
        for o in range(0, other, 4):
            r, g, b = px[pos, o] if axis == 0 else px[o, pos]
            if abs(r - br) + abs(g - bg_g) + abs(b - bb) < 90 or (g - max(r, b) > 40 and g > 120):
                bg_count += 1
        score = bg_count * 10 - abs(pos - span // 2)
        if score > best_score:
            best_score = score
            best_pos = pos
    return best_pos


def split_grid_2x2(img: Image.Image) -> Dict[str, Image.Image]:
    """Split a 2x2 outfit grid into top_left, top_right, bottom_left, bottom_right."""
    bg = detect_bg_color(img)
    sx = _find_split_coord(img, bg, axis=0)
    sy = _find_split_coord(img, bg, axis=1)
    w, h = img.size
    return {
        "top_left": img.crop((0, 0, sx, sy)),
        "top_right": img.crop((sx, 0, w, sy)),
        "bottom_left": img.crop((0, sy, sx, h)),
        "bottom_right": img.crop((sx, sy, w, h)),
    }


def _trim_and_fit(rgba: Image.Image, target_w: int = TARGET_W, target_h: int = TARGET_H) -> Image.Image:
    """Trim transparent margin, scale to fill height cleanly, and bottom-center on canvas."""
    bbox = rgba.getbbox()
    if not bbox:
        return Image.new("RGBA", (target_w, target_h), (0, 0, 0, 0))
    cropped = rgba.crop(bbox)
    cw, ch = cropped.size
    pad_x = 16
    pad_top = 18
    avail_w = target_w - 2 * pad_x
    avail_h = target_h - pad_top
    scale = min(avail_w / max(1, cw), avail_h / max(1, ch))
    nw = max(1, int(round(cw * scale)))
    nh = max(1, int(round(ch * scale)))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (target_w, target_h), (0, 0, 0, 0))
    ox = (target_w - nw) // 2
    oy = target_h - nh
    canvas.paste(resized, (ox, oy), resized)
    return canvas


def _is_skin_pixel(r: int, g: int, b: int, a: int) -> bool:
    if a < 200:
        return False
    # Warm anime skin tones: bright, red >= blue, moderate saturation
    return (
        r > 175
        and g > 135
        and b > 105
        and r >= g - 12
        and r > b + 6
        and (r - b) < 115
    )


def detect_face_landmarks(rgba: Image.Image) -> Dict[str, object]:
    """
    Locate head bounding region, eye line, mouth center, and sampled skin/lip RGB
    in normalized [0..1] coordinates for real-time lip-sync and blink overlays.
    """
    w, h = rgba.size
    px = rgba.load()
    bbox = rgba.getbbox() or (0, 0, w, h)
    top_y = bbox[1]
    bot_y = bbox[3]
    char_h = max(1, bot_y - top_y)

    # Scan upper face zone (14% to 44% down from head top) for skin centroid
    y_start = int(top_y + char_h * 0.14)
    y_end = int(top_y + char_h * 0.44)
    skin_xs: List[int] = []
    skin_ys: List[int] = []
    skin_rgb: List[Tuple[int, int, int]] = []
    row_skin_x: Dict[int, List[int]] = {}

    for y in range(max(0, y_start), min(h, y_end)):
        xs_here = []
        for x in range(int(w * 0.25), int(w * 0.75)):
            r, g, b, a = px[x, y]
            if _is_skin_pixel(r, g, b, a):
                skin_xs.append(x)
                skin_ys.append(y)
                skin_rgb.append((r, g, b))
                xs_here.append(x)
        if len(xs_here) >= 18:
            row_skin_x[y] = xs_here

    if not skin_xs:
        return {
            "faceCenterX": 0.5,
            "eyeY": 0.23,
            "eyeSpan": 0.12,
            "eyeW": 0.048,
            "eyeH": 0.036,
            "mouthY": 0.305,
            "mouthW": 0.052,
            "blushY": 0.268,
            "skinHex": "#FCE0D2",
            "shadowHex": "#E3B29E",
        }

    skin_xs_sorted = sorted(skin_xs)
    face_cx = skin_xs_sorted[len(skin_xs_sorted) // 2]

    # Sample median skin color from middle cheek band
    rs = sorted(c[0] for c in skin_rgb)
    gs = sorted(c[1] for c in skin_rgb)
    bs = sorted(c[2] for c in skin_rgb)
    mid = len(skin_rgb) // 2
    sr, sg, sb = rs[mid], gs[mid], bs[mid]
    skin_hex = f"#{sr:02x}{sg:02x}{sb:02x}"
    shadow_hex = f"#{max(0, sr - 26):02x}{max(0, sg - 34):02x}{max(0, sb - 30):02x}"

    # Determine actual face box (rows with wide cheek skin) to skip narrow forehead bangs & neck
    wide_rows = [y for y, xs_here in row_skin_x.items() if (max(xs_here) - min(xs_here)) > w * 0.14]
    face_top = min(wide_rows) if wide_rows else min(skin_ys)
    face_bot = max(wide_rows) if wide_rows else max(skin_ys)
    face_h = max(36, face_bot - face_top)

    # Locate eye row inside the wide face band (skipping top 15% forehead/bangs)
    eye_search_lo = int(face_top + face_h * 0.18)
    eye_search_hi = int(face_top + face_h * 0.54)
    best_eye_y = int(face_top + face_h * 0.34)
    best_eye_score = -1.0

    for y in range(eye_search_lo, eye_search_hi):
        if y not in row_skin_x:
            continue
        row_cx = int(round((min(row_skin_x[y]) + max(row_skin_x[y])) / 2))
        dark_left = 0
        dark_right = 0
        for dx in range(12, 46):
            lx = row_cx - dx
            rx = row_cx + dx
            if 0 <= lx < w:
                r, g, b, a = px[lx, y]
                if a > 200 and (r + g + b) < (sr + sg + sb) - 105:
                    dark_left += 1
            if 0 <= rx < w:
                r, g, b, a = px[rx, y]
                if a > 200 and (r + g + b) < (sr + sg + sb) - 105:
                    dark_right += 1
        sym_score = min(dark_left, dark_right) * 2.2 + (dark_left + dark_right) * 0.2
        if sym_score > best_eye_score:
            best_eye_score = sym_score
            best_eye_y = y

    # Measure horizontal eye centers around best_eye_y
    eye_cx = face_cx
    if best_eye_y in row_skin_x:
        eye_cx = int(round((min(row_skin_x[best_eye_y]) + max(row_skin_x[best_eye_y])) / 2))

    left_eye_xs: List[int] = []
    right_eye_xs: List[int] = []
    for y in range(max(0, best_eye_y - 6), min(h, best_eye_y + 7)):
        for dx in range(12, 48):
            lx = eye_cx - dx
            rx = eye_cx + dx
            if 0 <= lx < w:
                r, g, b, a = px[lx, y]
                if a > 200 and (r + g + b) < (sr + sg + sb) - 115:
                    left_eye_xs.append(lx)
            if 0 <= rx < w:
                r, g, b, a = px[rx, y]
                if a > 200 and (r + g + b) < (sr + sg + sb) - 115:
                    right_eye_xs.append(rx)

    eye_span = 0.125
    if left_eye_xs and right_eye_xs:
        lx_c = sum(left_eye_xs) / len(left_eye_xs)
        rx_c = sum(right_eye_xs) / len(right_eye_xs)
        eye_span = max(0.09, min(0.165, (rx_c - lx_c) / w))
        eye_cx = int(round((lx_c + rx_c) / 2))

    # Locate mouth row: strictly between (best_eye_y + 0.36*face_h) and (face_bot - 12px) so chin line is excluded
    mouth_lo = min(h - 6, int(best_eye_y + max(28, face_h * 0.36)))
    mouth_hi = min(h - 2, max(mouth_lo + 4, min(face_bot - 12, int(best_eye_y + face_h * 0.72))))
    best_mouth_y = min(h - 2, int(best_eye_y + face_h * 0.50))
    best_mouth_score = -1.0

    # Refine horizontal center of lower face for mouth (handles 3/4 head tilt cleanly)
    mouth_cx = eye_cx
    for y in range(mouth_lo, mouth_hi):
        if y in row_skin_x:
            row_cx = int(round((min(row_skin_x[y]) + max(row_skin_x[y])) / 2))
        else:
            row_cx = eye_cx
        row_score = 0.0
        for x in range(max(0, row_cx - 14), min(w, row_cx + 15)):
            r, g, b, a = px[x, y]
            if a > 200:
                lum = (r + g + b) / 3.0
                skin_lum = (sr + sg + sb) / 3.0
                diff = skin_lum - lum
                if diff > 16:
                    row_score += diff * (1.0 - abs(x - row_cx) / 20.0)
        if row_score > best_mouth_score:
            best_mouth_score = row_score
            best_mouth_y = y
            mouth_cx = row_cx

    return {
        "faceCenterX": round(eye_cx / w, 4),
        "mouthCenterX": round(mouth_cx / w, 4),
        "eyeY": round(best_eye_y / h, 4),
        "eyeSpan": round(eye_span, 4),
        "eyeW": round(eye_span * 0.44, 4),
        "eyeH": round(eye_span * 0.32, 4),
        "mouthY": round(best_mouth_y / h, 4),
        "mouthW": round(max(0.044, eye_span * 0.44), 4),
        "blushY": round((best_eye_y + (best_mouth_y - best_eye_y) * 0.45) / h, 4),
        "skinHex": skin_hex,
        "shadowHex": shadow_hex,
    }


def process_portrait(
    raw_img: Image.Image,
    out_path: str,
    debug_dir: Optional[str] = None,
) -> Dict[str, object]:
    """Chroma-key remove green bg, normalize canvas, save WebP, and return face landmarks."""
    bg = detect_bg_color(raw_img)
    rgba = remove_background_cell(raw_img, bg)
    fitted = _trim_and_fit(rgba, TARGET_W, TARGET_H)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    fitted.save(out_path, "WEBP", quality=92, method=6)
    landmarks = detect_face_landmarks(fitted)

    if debug_dir:
        os.makedirs(debug_dir, exist_ok=True)
        dbg = fitted.copy()
        draw = ImageDraw.Draw(dbg)
        cx = int(landmarks["faceCenterX"] * TARGET_W)
        ey = int(landmarks["eyeY"] * TARGET_H)
        my = int(landmarks["mouthY"] * TARGET_H)
        half_span = int(landmarks["eyeSpan"] * TARGET_W / 2)
        draw.ellipse((cx - half_span - 6, ey - 6, cx - half_span + 6, ey + 6), outline=(0, 255, 255, 255), width=2)
        draw.ellipse((cx + half_span - 6, ey - 6, cx + half_span + 6, ey + 6), outline=(0, 255, 255, 255), width=2)
        draw.rectangle((cx - 14, my - 4, cx + 14, my + 4), outline=(255, 0, 128, 255), width=2)
        dbg_name = os.path.basename(os.path.dirname(out_path)) + "_" + os.path.basename(out_path).replace(".webp", ".png")
        dbg.save(os.path.join(debug_dir, dbg_name), "PNG")

    return landmarks


def build_videocall_assets(
    sources: Dict[str, Dict[str, object]],
    out_root: str,
    debug_dir: Optional[str] = None,
) -> Dict[str, object]:
    """Process all configured character outfit images and write manifest.json."""
    manifest: Dict[str, object] = {"characters": {}}

    for char_id, cfg in sources.items():
        char_out_dir = os.path.join(out_root, char_id)
        os.makedirs(char_out_dir, exist_ok=True)
        outfits_meta: Dict[str, object] = {}

        for single_outfit, single_path in cfg.get("singles", {}).items():
            if not os.path.exists(single_path):
                continue
            with Image.open(single_path) as im:
                lm = process_portrait(im, os.path.join(char_out_dir, f"{single_outfit}.webp"), debug_dir=debug_dir)
            outfits_meta[single_outfit] = {
                "url": f"assets/videocall/{char_id}/{single_outfit}.webp",
                "width": TARGET_W,
                "height": TARGET_H,
                "landmarks": lm,
            }

        for grid_cfg in cfg.get("grids", []):
            grid_path = grid_cfg["path"]
            mapping = grid_cfg["mapping"]
            if not os.path.exists(grid_path):
                continue
            with Image.open(grid_path) as im:
                cells = split_grid_2x2(im)
            for quad_key, outfit_id in mapping.items():
                cell_im = cells[quad_key]
                lm = process_portrait(cell_im, os.path.join(char_out_dir, f"{outfit_id}.webp"), debug_dir=debug_dir)
                outfits_meta[outfit_id] = {
                    "url": f"assets/videocall/{char_id}/{outfit_id}.webp",
                    "width": TARGET_W,
                    "height": TARGET_H,
                    "landmarks": lm,
                }

        manifest["characters"][char_id] = outfits_meta

    os.makedirs(out_root, exist_ok=True)
    manifest_path = os.path.join(out_root, "manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    return manifest


def main():
    parser = argparse.ArgumentParser(description="Process Video Call outfit sprites")
    parser.add_argument("--out-dir", default=os.path.join(REPO_ROOT, "assets", "videocall"))
    parser.add_argument("--debug-dir", default="")
    args = parser.parse_args()

    artifact_dir = "/root/.gemini/antigravity-cli/brain/296c4cd2-b232-4033-a938-1e041e2efc58"
    sources = {
        "sofia": {
            "singles": {
                "casual": os.path.join(artifact_dir, "test_sofia_1797540603270.jpg"),
            },
            "grids": [
                {
                    "path": os.path.join(artifact_dir, "sofia_outfits_grid_1797540732162.jpg"),
                    "mapping": {
                        "top_left": "office_suit",
                        "top_right": "formal_dress",
                        "bottom_left": "nighty",
                        "bottom_right": "swimsuit",
                    },
                }
            ],
        },
        "yumiella": {
            "grids": [
                {
                    "path": os.path.join(artifact_dir, "yumiella_outfits_grid_1797540694628.jpg"),
                    "mapping": {
                        "top_left": "casual",
                        "top_right": "office_suit",
                        "bottom_left": "formal_dress",
                        "bottom_right": "nighty",
                    },
                }
            ],
        },
    }
    res = build_videocall_assets(sources, args.out_dir, debug_dir=args.debug_dir or None)
    print(json.dumps(res, indent=2))


if __name__ == "__main__":
    main()
