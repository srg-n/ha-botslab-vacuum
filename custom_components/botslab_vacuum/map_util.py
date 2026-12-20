"""Pure-Python LZ4 block decompressor and PNG map renderer for Botslab vacuums.

Features:
  - Pure-Python LZ4 block decompressor (safe bounded copy, zero native deps).
  - Pure-Python scanline polygon filler and raw PNG encoder (fallback).
  - High-resolution cropped rendering with Pillow:
      * Auto-crop (removes empty background margins).
      * Nearest-neighbor crisp scaling.
      * Translucent room color fills, boundary outlines, and room labels.
      * Red translucent forbidden / no-go zone overlays.
      * Charging dock station glyph.
      * Live robot circle marker + directional heading arrow.
      * Live cleaning trail / trajectory path.
  - Room polygon decomposition into axis-aligned rectangles (room_cover_rects)
    as a robust fallback clean strategy.
"""
from __future__ import annotations

import base64
import binascii
import io
import math
import struct
import zlib
from typing import Any

MAX_MAP_CELLS = 1_000_000
MAX_MAP_SIDE_PX = 2048
MAX_ENCODED_MAP_LENGTH = 3_000_000

PIXEL_ENCODING_MODERN = "modern"
PIXEL_ENCODING_LEGACY_360 = "legacy_360"

# Color Palette (RGB / RGBA) - Modern sleek transparent dark-mode palette
C_UNKNOWN = (0, 0, 0, 0)
C_FLOOR = (24, 26, 30, 140)
C_WALL = (75, 90, 120, 255)
C_OBSTACLE = (38, 44, 58, 255)
C_CARPET_FILL = (56, 217, 255, 75)
C_CARPET_BORDER = (255, 255, 255, 200)
C_NOGO_FILL = (235, 60, 60, 90)
C_NOGO_LINE = (235, 60, 60, 230)
C_ZONE_FILL = (41, 140, 255, 60)
C_ZONE_LINE = (41, 140, 255, 220)
C_DOCK = (46, 196, 110, 255)
C_ROBOT = (255, 140, 0, 255)
C_PATH = (255, 255, 255, 240)

ROOM_PALETTE: list[tuple[int, int, int]] = [
    (255, 150, 85),   # Living room warm orange
    (90, 200, 250),   # Sky blue / cyan
    (245, 185, 65),   # Warm golden yellow
    (122, 156, 214),  # Soft slate blue
    (180, 130, 200),  # Mauve / purple
    (235, 105, 95),   # Coral red
    (95, 215, 140),   # Mint green
    (91, 147, 230),   # Royal blue
    (230, 135, 175),  # Rose
    (150, 200, 214),  # Aqua
]


def normalize_base64(value: str) -> str:
    """Normalize form/URL-decoded base64 strings (space -> '+') and restore '=' padding."""
    # Only strip line breaks/tabs so a leading or trailing space that was a
    # form-decoded '+' character is preserved as '+'.
    cleaned = value.strip("\r\n\t").replace(" ", "+")
    pad = -len(cleaned) % 4
    if pad:
        cleaned += "=" * pad
    return cleaned


def decode_base64_payload(value: str, *, strict: bool = True) -> bytes:
    """Decode base64 payload after restoring form-decoded '+' signs and padding."""
    if not isinstance(value, str) or not value.strip("\r\n\t"):
        raise ValueError("Map payload is empty")
    normalized = normalize_base64(value)
    try:
        return base64.b64decode(normalized, validate=strict)
    except (ValueError, binascii.Error) as err:
        raise ValueError("Invalid Base64 map payload") from err


def decompress_lz4_block(src: bytes, uncompressed_size: int) -> bytes:
    """Decompress raw LZ4 block into bytes.

    Returns at most ``uncompressed_size`` bytes. Cloud payloads are
    untrusted input, so output is clamped at every copy step and a malformed
    offset terminates the block instead of raising: a bad map should render as
    a partial or blank camera frame, never take the entity down.
    """
    if uncompressed_size <= 0 or not src:
        return b""
    dst = bytearray()
    src_len = len(src)
    ip = 0
    while ip < src_len and len(dst) < uncompressed_size:
        token = src[ip]
        ip += 1
        lit_len = token >> 4
        if lit_len == 15:
            while ip < src_len:
                s = src[ip]
                ip += 1
                lit_len += s
                if s != 255:
                    break
        lit_len = min(lit_len, uncompressed_size - len(dst), src_len - ip)
        dst.extend(src[ip : ip + lit_len])
        ip += lit_len
        if len(dst) >= uncompressed_size or ip + 1 >= src_len:
            break
        offset = src[ip] | (src[ip + 1] << 8)
        ip += 2
        match_len = (token & 0x0F) + 4
        if (token & 0x0F) == 15:
            while ip < src_len:
                s = src[ip]
                ip += 1
                match_len += s
                if s != 255:
                    break
        if offset == 0 or offset > len(dst):
            break
        match_len = min(match_len, uncompressed_size - len(dst))
        start = len(dst) - offset
        if match_len <= offset:
            dst.extend(dst[start : start + match_len])
        else:
            pattern = dst[start:]
            repeats, remainder = divmod(match_len, offset)
            dst.extend(pattern * repeats)
            if remainder:
                dst.extend(pattern[:remainder])
    return bytes(dst)


def decode_lz4_map_grid(
    map_b64: str,
    width: int,
    height: int,
    *,
    lz4_len: int | None = None,
    max_cells: int = MAX_MAP_CELLS,
    decompressor: Any = None,
) -> bytes:
    """Validate grid bounds, normalize Base64, verify lz4_len, and decompress LZ4 cells."""
    if isinstance(width, bool) or isinstance(height, bool) or width <= 0 or height <= 0:
        raise ValueError(f"Invalid map dimensions: {width}x{height}")
    cell_count = width * height
    if cell_count > max_cells:
        raise ValueError(f"Map grid {width}x{height} exceeds maximum {max_cells} cells")
    if not isinstance(map_b64, str) or not map_b64.strip("\r\n\t"):
        raise ValueError("Map payload is missing")

    encoded_limit = min(MAX_ENCODED_MAP_LENGTH, 4 * ((2 * cell_count + 3) // 3) + 16)
    if len(map_b64) > encoded_limit:
        raise ValueError("Encoded map grid exceeds supported input limit")

    compressed = decode_base64_payload(map_b64, strict=True)
    if lz4_len is not None:
        if isinstance(lz4_len, bool) or not isinstance(lz4_len, int) or lz4_len < 0:
            raise ValueError("MapInfo lz4_len must be a non-negative integer")
        if lz4_len != len(compressed):
            raise ValueError(
                f"MapInfo lz4_len {lz4_len} does not match compressed payload size {len(compressed)}"
            )

    decomp_fn = decompressor or decompress_lz4_block
    pixels = decomp_fn(compressed, cell_count)
    if len(pixels) != cell_count:
        raise ValueError(f"decompressed size {len(pixels)} != expected {cell_count}")
    return pixels


# ---------------------------------------------------------------------------
# Room Polygon Decomposition (room_cover_rects fallback)
# ---------------------------------------------------------------------------

def _rasterize_poly(poly: list[list[float]] | list[tuple[float, float]], cell: int):
    """Rasterize a polygon (mm) to a boolean occupancy grid of `cell`-mm cells."""
    xs = [p[0] for p in poly]
    ys = [p[1] for p in poly]
    x0, y0, x1, y1 = min(xs), min(ys), max(xs), max(ys)
    w = max(1, int((x1 - x0) // cell) + 1)
    h = max(1, int((y1 - y0) // cell) + 1)
    n = len(poly)
    grid = [[False] * w for _ in range(h)]
    for r in range(h):
        cy = y0 + (r + 0.5) * cell
        xc: list[float] = []
        for i in range(n):
            ax, ay = poly[i]
            bx, by = poly[(i + 1) % n]
            if (ay <= cy < by) or (by <= cy < ay):
                xc.append(ax + (bx - ax) * (cy - ay) / (by - ay))
        xc.sort()
        for k in range(0, len(xc) - 1, 2):
            ca = max(0, int((xc[k] - x0) // cell))
            cb = min(w - 1, int((xc[k + 1] - x0) // cell))
            for c in range(ca, cb + 1):
                grid[r][c] = True
    return grid, x0, y0, w, h


def _largest_rect(grid: list[list[bool]], used: list[list[bool]], w: int, h: int):
    """Find largest all-free axis-aligned rectangle via histogram stack."""
    best = (0, 0, 0, 0, 0)  # area, r0, c0, r1, c1
    heights = [0] * w
    for r in range(h):
        for c in range(w):
            heights[c] = heights[c] + 1 if (grid[r][c] and not used[r][c]) else 0
        stack: list[tuple[int, int]] = []
        for c in range(w + 1):
            cur = heights[c] if c < w else 0
            start = c
            while stack and stack[-1][1] > cur:
                sc, sh = stack.pop()
                area = sh * (c - sc)
                if area > best[0]:
                    best = (area, r - sh + 1, sc, r, c - 1)
                start = sc
            stack.append((start, cur))
    return best


def room_cover_rects(
    poly: list[list[float]] | list[tuple[float, float]],
    cell: int = 100,
    max_rects: int = 10,
    min_cov: float = 0.93,
) -> list[list[int]]:
    """Cover a room polygon with axis-aligned bounding rectangles.

    Useful fallback clean strategy for firmware/models where native
    StartCleanInAreas is unavailable. Returns ``[[x1, y1, x2, y2], ...]`` (mm).
    """
    if len(poly) < 3:
        return []
    grid, x0, y0, w, h = _rasterize_poly(poly, cell)
    total = sum(row.count(True) for row in grid)
    if not total:
        return []
    used = [[False] * w for _ in range(h)]
    rects: list[list[int]] = []
    covered = 0
    for _ in range(max_rects):
        area, r0, c0, r1, c1 = _largest_rect(grid, used, w, h)
        if area <= 0:
            break
        for r in range(r0, r1 + 1):
            for c in range(c0, c1 + 1):
                used[r][c] = True
        covered += area
        rects.append([
            int(x0 + c0 * cell), int(y0 + r0 * cell),
            int(x0 + (c1 + 1) * cell), int(y0 + (r1 + 1) * cell),
        ])
        if covered / total >= min_cov:
            break
    return rects


# ---------------------------------------------------------------------------
# Pure-Python Scanline Renderer (fallback if Pillow is unavailable)
# ---------------------------------------------------------------------------

def fill_polygon(
    width: int,
    height: int,
    polygon: list[tuple[float, float]],
) -> dict[int, list[tuple[int, int]]]:
    """Scanline-fill a polygon, returning per-row ``(x_start, x_end)`` spans."""
    if len(polygon) < 3:
        return {}

    y_min = max(0, int(min(p[1] for p in polygon)))
    y_max = min(height - 1, int(max(p[1] for p in polygon)))
    spans: dict[int, list[tuple[int, int]]] = {}
    n = len(polygon)

    for y in range(y_min, y_max + 1):
        scan = y + 0.5
        crossings: list[float] = []
        for i in range(n):
            x1, y1 = polygon[i]
            x2, y2 = polygon[(i + 1) % n]
            if (y1 <= scan < y2) or (y2 <= scan < y1):
                t = (scan - y1) / (y2 - y1)
                crossings.append(x1 + t * (x2 - x1))
        if len(crossings) < 2:
            continue
        crossings.sort()
        for i in range(0, len(crossings) - 1, 2):
            start = max(0, int(round(crossings[i])))
            end = min(width - 1, int(round(crossings[i + 1])))
            if end >= start:
                spans.setdefault(y, []).append((start, end))
    return spans


def render_map_png(
    width: int,
    height: int,
    pixels: bytes,
    room_polygons: list[tuple[list[tuple[float, float]], tuple[int, int, int]]] | None = None,
    *,
    pixel_encoding: str = PIXEL_ENCODING_MODERN,
    mirror_x: bool = False,
    flip_y: bool = True,
) -> bytes:
    """Render 2D grid pixels into PNG bytes with dark theme styling (pure Python)."""
    overlay: dict[int, dict[int, tuple[int, int, int]]] = {}
    for polygon, color in room_polygons or []:
        for y, spans in fill_polygon(width, height, polygon).items():
            row = overlay.setdefault(y, {})
            for start, end in spans:
                for x in range(start, end + 1):
                    row[x] = color

    floor_values = (255,) if pixel_encoding == PIXEL_ENCODING_LEGACY_360 else (1, 127)
    raw_rows = bytearray()
    for y in range(height):
        raw_rows.append(0)  # Filter type: None
        row_y = (height - 1 - y) if flip_y else y
        row_overlay = overlay.get(y, {})
        base = row_y * width
        for x in range(width):
            src_x = (width - 1 - x) if mirror_x else x
            val = pixels[base + src_x]
            # Obstacles & walls (val == 0) are strictly prioritized on top and never overwritten by room overlay
            if val == 0:
                raw_rows.extend(C_OBSTACLE)
            elif val in floor_values:  # Explored floor
                if (color := row_overlay.get(x)) is not None:
                    raw_rows.extend((color[0], color[1], color[2], 255))
                else:
                    raw_rows.extend(C_FLOOR)
            else:  # Unexplored background - fully transparent
                raw_rows.extend(C_UNKNOWN)

    compressed_idat = zlib.compress(bytes(raw_rows), 6)

    def chunk(tag: bytes, data: bytes) -> bytes:
        return (
            struct.pack(">I", len(data))
            + tag
            + data
            + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
        )

    header = b"\x89PNG\r\n\x1a\n"
    ihdr = chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0))
    idat = chunk(b"IDAT", compressed_idat)
    iend = chunk(b"IEND", b"")
    return header + ihdr + idat + iend


# ---------------------------------------------------------------------------
# Pillow High-Resolution Crop & Overlay Renderer
# ---------------------------------------------------------------------------

def _heading_rad(
    angle_raw: float,
    *,
    mirror_x: bool = False,
    flip_y: bool = True,
) -> float:
    """Convert device angle (degrees CCW) to screen radians matching map orientation."""
    rad = math.radians(angle_raw)
    if mirror_x and not flip_y:
        return math.pi - rad
    if mirror_x and flip_y:
        return math.pi + rad
    if not flip_y:
        return rad
    return -rad


def render_map_advanced(
    width: int,
    height: int,
    pixels: bytes,
    resolution: float,
    x_min: float,
    y_min: float,
    rooms: list[Any] | None = None,
    no_go_zones: list[dict[str, Any]] | None = None,
    clean_zones: list[dict[str, Any]] | None = None,
    dock_pos: tuple[float, float] | None = None,
    robot_pose: list[float] | tuple[float, ...] | None = None,
    cleaning_path: list[list[int]] | None = None,
    carpets: list[dict[str, Any]] | None = None,
    scale: int = 4,
    margin_cells: int = 4,
    draw_robot: bool = False,
    *,
    pixel_encoding: str = PIXEL_ENCODING_MODERN,
    mirror_x: bool = False,
    flip_y: bool = True,
    max_side_px: int = MAX_MAP_SIDE_PX,
) -> tuple[bytes, tuple[int, int, int, int, int | float]]:
    """Render high-resolution map with Pillow adhering to native Botslab/360 layer order.

    Modern Botslab profile (default):
      - floor cells: 1, 127; obstacle: 0; unknown: 255/other
      - orientation: mirror_x=False, flip_y=True

    Legacy 360 profile (S6/S7):
      - floor cells: 255; obstacle: 0; unknown: 127/other
      - orientation: mirror_x=True, flip_y=False (row 0 = y_min at top)

    Oversized grids are downscaled so the longest rendered side does not exceed
    ``max_side_px`` (default 2048px), preserving crisp 4x on all normal/large homes.
    """
    try:
        from PIL import Image, ImageDraw, ImageFilter
    except ImportError:
        # Fallback to pure-Python render
        fallback_bytes = render_map_png(
            width,
            height,
            pixels,
            pixel_encoding=pixel_encoding,
            mirror_x=mirror_x,
            flip_y=flip_y,
        )
        return fallback_bytes, (0, width - 1, 0, height - 1, 1)

    floor_values = (255,) if pixel_encoding == PIXEL_ENCODING_LEGACY_360 else (1, 127)
    active_values = (0, *floor_values)

    # 1. Base occupancy grid image with profile-specific orientation
    lflip = Image.frombytes("L", (width, height), pixels)
    if mirror_x:
        lflip = lflip.transpose(Image.FLIP_LEFT_RIGHT)
    if flip_y:
        lflip = lflip.transpose(Image.FLIP_TOP_BOTTOM)

    # 2. Determine non-empty content bounding box
    alpha = lflip.point(lambda v: 255 if v in active_values else 0)
    bbox = alpha.getbbox()
    if bbox is None:
        bbox = (0, 0, width, height)

    left, upper, right, lower = bbox
    left = max(0, left - margin_cells)
    upper = max(0, upper - margin_cells)
    right = min(width, right + margin_cells)
    lower = min(height, lower + margin_cells)

    cmin = left
    cmax = max(left, right - 1)
    if flip_y:
        rmin = max(0, height - lower)
        rmax = max(rmin, height - 1 - upper)
    else:
        rmin = upper
        rmax = max(upper, lower - 1)

    crop_cols = max(1, right - left)
    crop_rows = max(1, lower - upper)
    longest_cells = max(crop_cols, crop_rows)
    cap = int(max_side_px) if max_side_px and max_side_px > 0 else 0
    if cap and longest_cells * scale > cap:
        eff_scale: int | float = cap / longest_cells
        crop_w = max(1, min(cap, round(crop_cols * eff_scale)))
        crop_h = max(1, min(cap, round(crop_rows * eff_scale)))
    else:
        eff_scale = scale
        crop_w = max(1, crop_cols * scale)
        crop_h = max(1, crop_rows * scale)

    sx = crop_w / crop_cols
    sy = crop_h / crop_rows
    stroke_scale = max(1.0, min(sx, sy))

    # Helper coordinate transform: world (mm) -> cropped pixel (x, y)
    def w2p(wx_mm: float, wy_mm: float) -> tuple[float, float]:
        cx = (wx_mm / 1000.0 - x_min) / resolution
        cy = (wy_mm / 1000.0 - y_min) / resolution
        tx = (width - cx) if mirror_x else cx
        if flip_y:
            return ((tx - cmin) * sx, (rmax - cy) * sy)
        return ((tx - cmin) * sx, (cy - rmin) * sy)

    # 3. Crop occupancy grid BEFORE building RGBA floor and obstacle masks (saves CPU/RAM)
    cropped_lflip = lflip.crop((left, upper, right, lower))

    floor_lut_r = bytearray(256)
    floor_lut_g = bytearray(256)
    floor_lut_b = bytearray(256)
    floor_lut_a = bytearray(256)
    for fv in floor_values:
        floor_lut_r[fv], floor_lut_g[fv], floor_lut_b[fv], floor_lut_a[fv] = C_FLOOR

    floor_rgba = Image.merge(
        "RGBA",
        (
            cropped_lflip.point(bytes(floor_lut_r)),
            cropped_lflip.point(bytes(floor_lut_g)),
            cropped_lflip.point(bytes(floor_lut_b)),
            cropped_lflip.point(bytes(floor_lut_a)),
        ),
    )
    crop_floor = floor_rgba.resize((crop_w, crop_h), Image.NEAREST)

    # 4. Create Layer 2: Room Fills Canvas (Drawn ON TOP of floor, but UNDER obstacles)
    room_layer = Image.new("RGBA", (crop_w, crop_h), (0, 0, 0, 0))
    room_draw = ImageDraw.Draw(room_layer, "RGBA")

    for idx, r in enumerate(rooms or []):
        v = (
            getattr(r, "outline", None)
            or (r.get("vertexs") if isinstance(r, dict) else None)
            or (r.get("points") if isinstance(r, dict) else None)
            or []
        )
        if len(v) < 3:
            continue
        poly = [w2p(pt[0], pt[1]) for pt in v]
        col = ROOM_PALETTE[idx % len(ROOM_PALETTE)]
        # Vibrant room floor fill (alpha 160)
        room_draw.polygon(poly, fill=(col[0], col[1], col[2], 160))
        # Crisp room dividing border outline (alpha 240)
        room_draw.line(
            poly + [poly[0]], fill=(col[0], col[1], col[2], 240), width=max(1, int(stroke_scale // 2))
        )

    base_canvas = Image.alpha_composite(crop_floor, room_layer)

    # 5. Create Layer 3: OBSTACLES & WALLS (STAMPED ON TOP)
    raw_obstacle_mask = cropped_lflip.point(lambda v: 255 if v == 0 else 0)
    scaled_obstacle_mask = raw_obstacle_mask.resize((crop_w, crop_h), Image.NEAREST)
    dilated_obstacle_mask = (
        scaled_obstacle_mask.filter(ImageFilter.MaxFilter(size=3))
        if stroke_scale >= 2.0
        else scaled_obstacle_mask
    )

    obstacle_layer = Image.new("RGBA", (crop_w, crop_h), C_OBSTACLE)
    final_canvas = Image.composite(obstacle_layer, base_canvas, dilated_obstacle_mask)
    draw = ImageDraw.Draw(final_canvas, "RGBA")

    line_w = max(1, int(stroke_scale // 2))
    wall_w = max(2, int(round(stroke_scale)))

    # 6. Draw Carpet Areas (if available)
    for carpet in carpets or []:
        v = (
            (carpet.get("vertexs") if isinstance(carpet, dict) else None)
            or (carpet.get("points") if isinstance(carpet, dict) else None)
            or []
        )
        if len(v) >= 3:
            poly = [w2p(pt[0], pt[1]) for pt in v]
            draw.polygon(poly, fill=C_CARPET_FILL)
            draw.line(poly + [poly[0]], fill=C_CARPET_BORDER, width=line_w)

    # 7. Draw Active Cleaning Zones (Area Clean)
    for zone in clean_zones or []:
        v = (
            (zone.get("vertexs") if isinstance(zone, dict) else None)
            or (zone.get("points") if isinstance(zone, dict) else None)
            or []
        )
        if len(v) >= 3:
            poly = [w2p(pt[0], pt[1]) for pt in v]
            draw.polygon(poly, fill=C_ZONE_FILL)
            draw.line(poly + [poly[0]], fill=C_ZONE_LINE, width=line_w)

    # 8. Draw No-Go Zones (Forbidden Areas), No-Mop Zones & Virtual Walls
    C_MOP_NOGO_FILL = (56, 189, 248, 65)
    C_MOP_NOGO_LINE = (14, 165, 233, 220)
    C_WALL_LINE = (59, 130, 246, 255)
    for zone in no_go_zones or []:
        if not isinstance(zone, dict):
            continue
        active_val = str(zone.get("active") or "").strip().lower()
        ztype = str(zone.get("type") or active_val or "forbid").strip().lower()
        if (
            active_val in ("normal", "depth", "normal_circle", "depth_circle", "normal_poly", "depth_poly")
            or ztype in ("normal", "depth", "clean", "zone")
        ):
            continue
        if ztype == "line":
            ztype = "wall"

        v = zone.get("vertexs") or zone.get("points") or []
        if ztype == "wall":
            # Virtual walls are stored as two real vertices plus [0, 0] padding points.
            # Only strip [0, 0] for virtual walls so rectangles touching (0, 0) stay intact.
            if isinstance(v, list) and v and isinstance(v[0], (list, tuple)):
                v = [pt for pt in v if not (len(pt) >= 2 and pt[0] == 0 and pt[1] == 0)]
            if len(v) >= 2 and isinstance(v[0], (list, tuple)):
                p1 = w2p(v[0][0], v[0][1])
                p2 = w2p(v[1][0], v[1][1])
                draw.line([p1, p2], fill=C_WALL_LINE, width=wall_w)
            continue

        fill_col = C_MOP_NOGO_FILL if ztype == "mop" else C_NOGO_FILL
        line_col = C_MOP_NOGO_LINE if ztype == "mop" else C_NOGO_LINE

        if len(v) == 4 and isinstance(v[0], (int, float)):
            p1 = w2p(v[0], v[1])
            p2 = w2p(v[2], v[3])
            rect = [p1, (p2[0], p1[1]), p2, (p1[0], p2[1])]
            draw.polygon(rect, fill=fill_col)
            draw.line(rect + [rect[0]], fill=line_col, width=line_w)
        elif len(v) >= 3 and isinstance(v[0], (list, tuple)):
            poly = [w2p(pt[0], pt[1]) for pt in v]
            draw.polygon(poly, fill=fill_col)
            draw.line(poly + [poly[0]], fill=line_col, width=line_w)
        elif len(v) == 2 and isinstance(v[0], (list, tuple)):
            p1 = w2p(v[0][0], v[0][1])
            p2 = w2p(v[1][0], v[1][1])
            draw.line([p1, p2], fill=line_col, width=wall_w)

    # 9. Draw Charging Dock Station
    if dock_pos and len(dock_pos) >= 2:
        dx, dy = w2p(dock_pos[0], dock_pos[1])
        s = max(6.0, stroke_scale * 2.0)
        draw.rectangle(
            [dx - s, dy - s * 0.7, dx + s, dy + s * 0.7],
            fill=C_DOCK,
            outline=(255, 255, 255, 255),
            width=2,
        )
        draw.polygon(
            [(dx - s, dy - s * 0.7), (dx, dy - s * 1.4), (dx + s, dy - s * 0.7)],
            fill=C_DOCK,
            outline=(255, 255, 255, 255),
        )

    # 10. Draw Live Cleaning Trajectory / Path
    path_w = max(2, line_w)
    if cleaning_path and len(cleaning_path) >= 2:
        seg: list[tuple[float, float]] = []
        last_pt: tuple[float, float] | None = None
        for p in cleaning_path:
            if not isinstance(p, (list, tuple)) or len(p) < 2:
                continue
            px, py = float(p[0]), float(p[1])
            if last_pt is not None:
                # If distance > 4000mm (4 meters) between consecutive points, break segment
                if (px - last_pt[0]) ** 2 + (py - last_pt[1]) ** 2 > 16_000_000:
                    if len(seg) >= 2:
                        draw.line(seg, fill=C_PATH, width=path_w, joint="curve")
                    seg = []
            seg.append(w2p(px, py))
            last_pt = (px, py)
        if len(seg) >= 2:
            draw.line(seg, fill=C_PATH, width=path_w, joint="curve")

    # 11. Draw Live Robot Position & Directional Arrow
    if draw_robot and robot_pose and len(robot_pose) >= 2:
        rx, ry = float(robot_pose[0]), float(robot_pose[1])
        ang = float(robot_pose[2]) if len(robot_pose) >= 3 else 0.0
        rcx, rcy = w2p(rx, ry)
        r = max(5, int(stroke_scale * 2.2))
        hr = _heading_rad(ang, mirror_x=mirror_x, flip_y=flip_y)
        tip = (rcx + math.cos(hr) * r * 1.8, rcy + math.sin(hr) * r * 1.8)
        base_l = (rcx + math.cos(hr + 2.5) * r, rcy + math.sin(hr + 2.5) * r)
        base_r = (rcx + math.cos(hr - 2.5) * r, rcy + math.sin(hr - 2.5) * r)
        draw.polygon([tip, base_l, base_r], fill=(255, 255, 255, 230))
        draw.ellipse(
            [rcx - r, rcy - r, rcx + r, rcy + r],
            fill=C_ROBOT,
            outline=(255, 255, 255, 255),
            width=max(2, int(stroke_scale // 3)),
        )

    buf = io.BytesIO()
    final_canvas.save(buf, format="PNG")
    return buf.getvalue(), (cmin, cmax, rmin, rmax, eff_scale)


def decode_and_render_map(
    map_json: dict[str, Any],
    *,
    pixel_encoding: str = PIXEL_ENCODING_MODERN,
    mirror_x: bool = False,
    flip_y: bool = True,
    max_side_px: int = MAX_MAP_SIDE_PX,
) -> bytes | None:
    """Decode Botslab/360 map JSON and return PNG bytes."""
    try:
        w = map_json.get("width")
        h = map_json.get("height")
        b64_map = map_json.get("map")
        if not w or not h or not b64_map:
            return None
        lz4_len = map_json.get("lz4_len")
        raw = decode_lz4_map_grid(
            b64_map,
            int(w),
            int(h),
            lz4_len=lz4_len if isinstance(lz4_len, int) and not isinstance(lz4_len, bool) else None,
        )
        carpets = map_json.get("carpets") or map_json.get("carpet_rect") or []
        res, _ = render_map_advanced(
            width=int(w),
            height=int(h),
            pixels=raw,
            resolution=float(map_json.get("resolution") or 0.05),
            x_min=float(map_json.get("x_min") or 0.0),
            y_min=float(map_json.get("y_min") or 0.0),
            carpets=carpets if isinstance(carpets, list) else None,
            pixel_encoding=pixel_encoding,
            mirror_x=mirror_x,
            flip_y=flip_y,
            max_side_px=max_side_px,
        )
        return res
    except Exception:
        return None
