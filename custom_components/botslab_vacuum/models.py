"""Data models for the Botslab Vacuum Robot integration."""
from __future__ import annotations

from dataclasses import dataclass, field
import json
import math
from typing import Any


def simplify_points(
    points: list[tuple[int, int]] | list[list[int]] | tuple[tuple[int, int], ...],
    epsilon: float = 50.0,
    max_points: int = 100,
) -> list[list[int]]:
    """Simplify a list of 2D coordinates using Ramer-Douglas-Peucker algorithm.

    Reduces redundant collinear/staircase points while preserving shape fidelity,
    keeping payload size well within Home Assistant's 16KB attribute limit.
    """
    if not points:
        return []
    if len(points) <= 3:
        return [list(p) for p in points]

    n = len(points)
    stack = [(0, n - 1)]
    keep = [False] * n
    keep[0] = True
    keep[n - 1] = True

    while stack:
        start_idx, end_idx = stack.pop()
        start = points[start_idx]
        end = points[end_idx]
        dx = end[0] - start[0]
        dy = end[1] - start[1]
        line_len = math.hypot(dx, dy)

        max_dist = 0.0
        max_idx = start_idx

        for i in range(start_idx + 1, end_idx):
            p = points[i]
            if line_len == 0:
                dist = math.hypot(p[0] - start[0], p[1] - start[1])
            else:
                dist = abs(dy * p[0] - dx * p[1] + end[0] * start[1] - end[1] * start[0]) / line_len
            if dist > max_dist:
                max_dist = dist
                max_idx = i

        if max_dist > epsilon and max_idx != start_idx:
            keep[max_idx] = True
            stack.append((start_idx, max_idx))
            stack.append((max_idx, end_idx))

    res = [list(points[i]) for i in range(n) if keep[i]]
    if len(res) > max_points:
        step = math.ceil(len(res) / max_points)
        res = res[::step]
        if res[-1] != list(points[-1]):
            res.append(list(points[-1]))
    return res


def _json_utf8_size(obj: dict[str, Any]) -> int:
    """Return UTF-8 encoded byte length of JSON payload (matching HA Recorder limit)."""
    return len(json.dumps(obj, default=str, ensure_ascii=False).encode("utf-8"))


def ensure_safe_attribute_size(attrs: dict[str, Any], max_bytes: int = 14000) -> dict[str, Any]:
    """Ensure state attributes do not exceed Home Assistant's 16384 byte limit (UTF-8 bytes)."""
    try:
        if _json_utf8_size(attrs) <= max_bytes:
            return attrs
    except Exception:
        return attrs

    trimmed = dict(attrs)

    # Step 1: Remove redundant 'path' alias if both 'cleaning_path' and 'path' exist
    if "path" in trimmed and "cleaning_path" in trimmed:
        del trimmed["path"]
        if _json_utf8_size(trimmed) <= max_bytes:
            return trimmed

    # Step 2: Remove cleaning trajectories from attributes (rendered map image already shows it)
    if "cleaning_path" in trimmed:
        del trimmed["cleaning_path"]
        if _json_utf8_size(trimmed) <= max_bytes:
            return trimmed
    if "path" in trimmed:
        del trimmed["path"]
        if _json_utf8_size(trimmed) <= max_bytes:
            return trimmed

    # Step 3: Simplify rooms outlines further if rooms exist
    if "rooms" in trimmed and isinstance(trimmed["rooms"], list):
        smaller_rooms = []
        for r in trimmed["rooms"]:
            if isinstance(r, dict) and "outline" in r:
                r_copy = dict(r)
                r_copy["outline"] = simplify_points(r["outline"], epsilon=150.0, max_points=40)
                smaller_rooms.append(r_copy)
            else:
                smaller_rooms.append(r)
        trimmed["rooms"] = smaller_rooms
        if _json_utf8_size(trimmed) <= max_bytes:
            return trimmed

    # Step 4: Drop outline from available_rooms if present in vacuum entity
    if "available_rooms" in trimmed and isinstance(trimmed["available_rooms"], list):
        trimmed["available_rooms"] = [
            {k: v for k, v in r.items() if k != "outline"} if isinstance(r, dict) else r
            for r in trimmed["available_rooms"]
        ]
        if _json_utf8_size(trimmed) <= max_bytes:
            return trimmed

    # Step 5: Fallback - drop outlines from rooms, keeping labels, ids & centroids
    if "rooms" in trimmed and isinstance(trimmed["rooms"], list):
        fallback_rooms = []
        for r in trimmed["rooms"]:
            if isinstance(r, dict):
                r_copy = dict(r)
                r_copy.pop("outline", None)
                fallback_rooms.append(r_copy)
            else:
                fallback_rooms.append(r)
        trimmed["rooms"] = fallback_rooms
        if _json_utf8_size(trimmed) <= max_bytes:
            return trimmed

    # Step 6: Hard safety clamp - drop non-essential bulk keys in priority order
    for bulk_key in ("no_go_zones", "clean_zones", "zones", "maps", "available_rooms", "rooms"):
        if bulk_key in trimmed:
            del trimmed[bulk_key]
            if _json_utf8_size(trimmed) <= max_bytes:
                return trimmed

    return trimmed


def floor_map_name(map_entry: dict[str, Any], seen: set[str] | None = None) -> str:
    """Return the label used for a floor map across the integration.

    The select entity and the vacuum's ``maps`` attribute must expose the exact same
    strings, otherwise the map card sends a ``select_option`` value the entity rejects.
    Duplicate names are disambiguated with the map id.
    """
    raw_id = (
        map_entry.get("map_id")
        or map_entry.get("clean_id")
        or map_entry.get("CleanID")
        or map_entry.get("mapId")
        or map_entry.get("id")
        or ""
    )
    raw_name = (
        map_entry.get("map_name")
        or map_entry.get("name")
        or map_entry.get("Nickname")
        or map_entry.get("nickname")
        or map_entry.get("mapName")
        or ""
    )
    name = str(raw_name).strip() or f"Map {raw_id}"
    if seen is not None and name in seen:
        name = f"{name} ({raw_id})"
    return name


def floor_map_entries(
    saved_maps: list[dict[str, Any]] | None,
    current_map_id: Any = None,
) -> list[dict[str, Any]]:
    """Return ``{"id", "name"}`` for the floor maps the card and select entity expose.

    When no floor is saved yet the active map is reported with the exact label the
    select entity uses (``Map <id>``); a hard-coded placeholder such as "Current Map"
    would be rejected by ``select.select_option``. Duplicate names are disambiguated
    with the map id.
    """
    seen: set[str] = set()
    entries: list[dict[str, Any]] = []
    for m in saved_maps or []:
        if not isinstance(m, dict):
            continue
        name = floor_map_name(m, seen)
        seen.add(name)
        raw_id = (
            m.get("map_id")
            if m.get("map_id") not in (None, "")
            else (m.get("clean_id") or m.get("CleanID") or m.get("mapId") or m.get("id") or 0)
        )
        raw_id_str = str(raw_id).strip()
        entries.append(
            {
                "id": int(raw_id_str) if raw_id_str.isdigit() else raw_id,
                "name": name,
            }
        )
    if entries:
        return entries
    if current_map_id:
        cur_str = str(current_map_id).strip()
        return [
            {
                "id": int(cur_str) if cur_str.isdigit() else current_map_id,
                "name": f"Map {current_map_id}",
            }
        ]
    return []


@dataclass(slots=True)
class BotslabRoom:
    """Represents a defined room in the vacuum's map.

    ``outline`` holds the room polygon exactly as the cloud reports it, in
    robot coordinates (millimetres, origin at the map's ``x_min``/``y_min``).
    The Lovelace map card uses it to draw the room outline; it is never sent
    back to the vacuum, which only needs ``room_id``.
    """

    room_id: str
    name: str
    order: int = 0
    clean_state: int = 0
    color: str = ""
    outline: tuple[tuple[int, int], ...] = ()
    wind_mode: str = "auto"
    water_pump: int = 0

    @property
    def centroid(self) -> tuple[int, int]:
        """Return the average vertex, used to place the room label and icon."""
        if not self.outline:
            return (0, 0)
        xs = sum(p[0] for p in self.outline)
        ys = sum(p[1] for p in self.outline)
        return (round(xs / len(self.outline)), round(ys / len(self.outline)))

    @property
    def bounds(self) -> tuple[int, int, int, int] | None:
        """Return ``(min_x, min_y, max_x, max_y)`` in robot coordinates."""
        if not self.outline:
            return None
        xs = [p[0] for p in self.outline]
        ys = [p[1] for p in self.outline]
        return (min(xs), min(ys), max(xs), max(ys))


@dataclass(slots=True)
class BotslabConsumableStatus:
    """Consumable lifespans."""
    filter_life_pct: int = 100
    main_brush_life_pct: int = 100
    side_brush_life_pct: int = 100
    sensor_clean_pct: int = 100
    filter_left_hours: float = 150.0
    main_brush_left_hours: float = 300.0
    side_brush_left_hours: float = 200.0
    sensor_left_hours: float = 30.0
    filter_used_hours: float = 0.0
    main_brush_used_hours: float = 0.0
    side_brush_used_hours: float = 0.0
    sensor_used_hours: float = 0.0


@dataclass(slots=True)
class BotslabBaseStation:
    """Telemetry for self-cleaning base station."""
    status: str = "idle"
    clean_water_tank: str = "ok"
    dirty_water_tank: str = "ok"
    dust_bag_status: str = "ok"
    mop_dry_remain_seconds: int = 0


@dataclass(slots=True)
class BotslabMapInfo:
    """Geometry of the decoded cloud map.

    The cloud stores a raster grid (``width`` x ``height`` pixels) plus the
    robot-space origin and pixel size needed to place it. Without those extra
    fields a tap on the rendered image cannot be translated back into a robot
    coordinate, which is why they are carried here rather than discarded.
    """

    width: int
    height: int
    x_min: float = 0.0
    y_min: float = 0.0
    resolution: float = 0.05
    rooms: list[BotslabRoom] = field(default_factory=list)
    cmin: int = 0
    rmin: int = 0
    cmax: int = 0
    rmax: int = 0
    scale: float = 1
    dock_position: tuple[float, float] | None = None
    no_go_zones: list[dict[str, Any]] = field(default_factory=list)
    clean_zones: list[dict[str, Any]] = field(default_factory=list)
    carpets: list[dict[str, Any]] = field(default_factory=list)
    map_id: str = ""
    mirror_x: bool = False
    flip_y: bool = True
    image_width: int = 0
    image_height: int = 0
    _cached_room_attrs: tuple[tuple[int, int], list[dict[str, Any]]] | None = field(
        default=None, init=False, repr=False, compare=False
    )

    def rendered_size(self) -> tuple[int, int]:
        """Return rendered PNG (width, height) accounting for crop and 2048px cap scaling."""
        if self.image_width > 0 and self.image_height > 0:
            return (int(self.image_width), int(self.image_height))
        sc = self.scale if self.scale > 0 else 1
        if self.cmax > self.cmin or self.rmax > self.rmin:
            cols = max(1, self.cmax - self.cmin + 1)
            rows = max(1, self.rmax - self.rmin + 1)
            return (max(1, round(cols * sc)), max(1, round(rows * sc)))
        return (max(1, round(self.width * sc)), max(1, round(self.height * sc)))

    def robot_to_pixel(self, x_mm: float, y_mm: float) -> tuple[float, float]:
        """Convert a robot coordinate (mm) to a pixel on the rendered grid.

        Supports both Modern Botslab (flip_y=True, mirror_x=False) and Legacy 360
        S6/S7 (mirror_x=True, flip_y=False), including cropped and downscaled maps.
        """
        cx = (x_mm / 1000.0 - self.x_min) / self.resolution
        cy = (y_mm / 1000.0 - self.y_min) / self.resolution
        tx = (self.width - cx) if self.mirror_x else cx
        has_crop = self.cmax > self.cmin or self.rmax > self.rmin

        if has_crop:
            crop_cols = max(1, self.cmax - self.cmin + 1)
            crop_rows = max(1, self.rmax - self.rmin + 1)
            img_w, img_h = self.rendered_size()
            sx = img_w / crop_cols
            sy = img_h / crop_rows
            px = (tx - self.cmin) * sx
            py = (self.rmax - cy) * sy if self.flip_y else (cy - self.rmin) * sy
            return (px, py)

        img_w, img_h = self.rendered_size()
        sx = img_w / max(1, self.width)
        sy = img_h / max(1, self.height)
        px = tx * sx
        if self.flip_y:
            if self.scale > 1:
                return (px, (self.height - 1 - cy) * sy)
            return (px, (self.height - cy) * sy)
        return (px, cy * sy)

    def polygon_to_pixels(
        self, outline: tuple[tuple[int, int], ...]
    ) -> list[tuple[float, float]]:
        """Convert a room outline into pixel coordinates for drawing."""
        return [self.robot_to_pixel(x, y) for x, y in outline]

    def calibration_points(self) -> list[dict[str, Any]]:
        """Return map/vacuum corner pairs for dashboard map calibration.

        Three corners are enough for the standard affine transform used by
        Lovelace map cards to map taps back to robot coordinates.
        """
        has_crop = self.cmax > self.cmin or self.rmax > self.rmin
        if has_crop or self.scale != 1 or self.mirror_x or not self.flip_y:
            span_x_mm = max(1000.0, self.width * self.resolution * 1000.0)
            span_y_mm = max(1000.0, self.height * self.resolution * 1000.0)
            origin_x = self.x_min * 1000.0
            origin_y = self.y_min * 1000.0
            pts = [
                (origin_x, origin_y),
                (origin_x + span_x_mm, origin_y),
                (origin_x, origin_y + span_y_mm),
            ]
            out = []
            for vx, vy in pts:
                px, py = self.robot_to_pixel(vx, vy)
                out.append({
                    "vacuum": {"x": round(vx), "y": round(vy)},
                    "map": {"x": round(px), "y": round(py)},
                })
            return out

        left_mm = self.x_min * 1000
        bottom_mm = (self.y_min + self.height * self.resolution) * 1000
        top_mm = self.y_min * 1000
        right_mm = (self.x_min + self.width * self.resolution) * 1000
        img_w, img_h = self.rendered_size()
        return [
            {
                "vacuum": {"x": round(left_mm), "y": round(bottom_mm)},
                "map": {"x": 0, "y": 0},
            },
            {
                "vacuum": {"x": round(right_mm), "y": round(bottom_mm)},
                "map": {"x": img_w, "y": 0},
            },
            {
                "vacuum": {"x": round(left_mm), "y": round(top_mm)},
                "map": {"x": 0, "y": img_h},
            },
        ]

    def room_attributes(self) -> list[dict[str, Any]]:
        """Return room outlines in the shape Lovelace map cards expect (memoized per room list)."""
        cache_key = (id(self.rooms), len(self.rooms))
        cached = getattr(self, "_cached_room_attrs", None)
        if cached is not None and cached[0] == cache_key:
            return [dict(item) for item in cached[1]]
        attrs: list[dict[str, Any]] = []
        for room in self.rooms:
            if len(room.outline) < 3:
                continue
            cx, cy = room.centroid
            attrs.append(
                {
                    "id": room.room_id,
                    "name": room.name,
                    "outline": simplify_points(room.outline, epsilon=50.0, max_points=80),
                    "label": {"text": room.name, "x": cx, "y": cy, "offset_y": 35},
                    "icon": {"name": "mdi:floor-plan", "x": cx, "y": cy},
                }
            )
        try:
            self._cached_room_attrs = (cache_key, attrs)
        except AttributeError:
            pass
        return [dict(item) for item in attrs]


@dataclass(slots=True)
class BotslabVacuumDevice:
    """Robot vacuum device representation."""
    product_key: str
    device_name: str  # Serial Number (SN)
    device_title: str
    online: bool = True
    category_key: str = "clean"
    model: str = "Botslab S8"
    raw: dict[str, Any] = field(default_factory=dict)
    props: dict[str, Any] = field(default_factory=dict)
    rooms: list[BotslabRoom] = field(default_factory=list)
    consumables: BotslabConsumableStatus = field(default_factory=BotslabConsumableStatus)
    battery_level: int = 100
    cleaning_time_minutes: int = 0
    cleaned_area_sqm: float = 0.0
    status: str = "docked"
    fan_speed: str = "standard"
    mop_installed: bool | None = None
    water_tank_installed: bool = True
    water_level: int = 1
    mop_mode: str = "vacuum_and_mop"
    auto_boost: bool = True
    button_backlight: bool = True
    collision_protection: bool = False
    volume_level: int = 80
    current_map_id: str = ""
    clean_id: str = ""
    error_code: int = 0
    raw_error_code: int = 0
    error_message: str | None = None
    total_cleaning_area_sqm: float = 0.0
    total_cleaning_time_minutes: int = 0
    tasks_total_count: int = 0
    clean_sub_status: str | None = None
    current_location: list[int] | None = None
    dock_position: tuple[float, float] | None = None
    no_go_zones: list[dict[str, Any]] = field(default_factory=list)
    clean_zones: list[dict[str, Any]] = field(default_factory=list)
    cleaning_path: list[list[int]] = field(default_factory=list)
    robot_pose: list[float] | None = None
    map_image_bytes: bytes | None = None
    map_info: BotslabMapInfo | None = None
    has_base_station: bool = False
    has_dust_collection: bool = False
    has_mop_wash: bool = False
    has_mop_drying: bool = False
    has_child_lock: bool = False
    has_carpet_mode: bool = False
    has_multi_map: bool = False
    has_dnd: bool = True
    base_station: BotslabBaseStation = field(default_factory=BotslabBaseStation)
    child_lock: bool = False
    dnd_enabled: bool = False
    dnd_start: str = "22:00"
    dnd_end: str = "08:00"
    carpet_mode: int = 0
    saved_maps: list[dict[str, Any]] = field(default_factory=list)
    saved_carpets: list[dict[str, Any]] = field(default_factory=list)
    active_segments: list[int] = field(default_factory=list)
    ip_address: str = ""

    @property
    def unique_id(self) -> str:
        """Unique ID for HA entity registry."""
        return self.device_name
