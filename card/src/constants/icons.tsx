/**
 * SVG icon definitions
 */

import {
  Plus,
  Bookmark,
  ArrowBigRightDash,
  BrushCleaning,
  Droplet,
  Zap,
  Route,
  WavesArrowDown,
  Scan,
  Grid2x2Check,
  Timer,
  Shell,
  PanelBottomClose,
  BatteryCharging,
  Battery,
  BatteryLow,
  BatteryMedium,
  BatteryFull,
  History,
  Play,
  Pause,
  StepForward,
  OctagonX,
  SlidersHorizontal,
} from 'lucide-react';

function SuctionBarsIcon({ level }: { level: 1 | 2 | 3 | 4 }) {
  const bars = [
    { x: 5, y2: 15 },
    { x: 9.67, y2: 12 },
    { x: 14.33, y2: 9 },
    { x: 19, y2: 5.5 },
  ];
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {bars.map((bar, idx) => (
        <line key={bar.x} x1={bar.x} y1={19} x2={bar.x} y2={bar.y2} opacity={idx < level ? 1 : 0.22} />
      ))}
    </svg>
  );
}

function WaterLevelDropsIcon({ level }: { level: 1 | 2 | 3 }) {
  const drops = [
    { cx: 4.6, cy: 14.5, scale: 0.3 },
    { cx: 11.3, cy: 13.5, scale: 0.37 },
    { cx: 18.8, cy: 12.4, scale: 0.44 },
  ];
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {drops.map((d, idx) => {
        const active = idx < level;
        return (
          <g
            key={d.cx}
            transform={`translate(${d.cx}, ${d.cy}) scale(${d.scale}) translate(-12, -12)`}
            opacity={active ? 1 : 0.22}
          >
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          </g>
        );
      })}
    </svg>
  );
}

// Header

export const BATTERY_EMPTY_ICON_SVG = <Battery />;

export const BATTERY_CHARGING_ICON_SVG = <BatteryCharging />;

export const BATTERY_LOW_ICON_SVG = <BatteryLow />;

export const BATTERY_MEDIUM_ICON_SVG = <BatteryMedium />;

export const BATTERY_FULL_ICON_SVG = <BatteryFull />;

export const HISTORY_ICON_SVG = <History />;

export const AREA_ICON_SVG = <Scan />;

// Action buttons

export const START_CLEANING_ICON_SVG = <Play />;

export const PAUSE_CLEANING_ICON_SVG = <Pause />;

export const RESUME_CLEANING_ICON_SVG = <StepForward />;

export const STOP_CLEANING_ICON_SVG = <OctagonX />;

export const DOCK_ICON_SVG = <PanelBottomClose />;

// Shortcuts

export const SHORTCUTS_ICON_SVG = <Bookmark />;

// Vacuum and mop icons
export const VACUUM_ICON_SVG = <BrushCleaning />;

export const MOP_ICON_SVG = <Droplet />;

export const VACUUM_MOP_ICON_SVG = (
  <>
    <BrushCleaning />
    <Plus />
    <Droplet />
  </>
);

export const MOP_AFTER_VACUUM_ICON_SVG = (
  <>
    <BrushCleaning />
    <ArrowBigRightDash />
    <Droplet />
  </>
);

// Suction level icons (optically centered 4-bar power meter)
export const SUCTION_QUIET_ICON_SVG = <SuctionBarsIcon level={1} />;

export const SUCTION_STANDARD_ICON_SVG = <SuctionBarsIcon level={2} />;

export const SUCTION_STRONG_ICON_SVG = <SuctionBarsIcon level={3} />;

export const SUCTION_TURBO_ICON_SVG = <SuctionBarsIcon level={4} />;

// Mop washing frequency icons

export const MOP_WASHING_FREQUENCY_BY_AREA_ICON_SVG = <Scan />;

export const MOP_WASHING_FREQUENCY_BY_TIME_ICON_SVG = <Timer />;

export const MOP_WASHING_FREQUENCY_BY_ROOM_ICON_SVG = <Grid2x2Check />;

// Cleaning route icons

export const CLEANING_ROUTE_QUICK_ICON_SVG = <Zap />;

export const CLEANING_ROUTE_STANDARD_ICON_SVG = <Route />;

export const CLEANING_ROUTE_INTENSIVE_ICON_SVG = <Shell />;

export const CLEANING_ROUTE_DEEP_ICON_SVG = <WavesArrowDown />;

// Customize mode icon
export const CUSTOMIZE_ICON_SVG = <SlidersHorizontal />;

// Water volume icons
export const WATER_VOLUME_ICON_SVG = <Droplet />;
export const WATER_VOLUME_LOW_ICON_SVG = <WaterLevelDropsIcon level={1} />;
export const WATER_VOLUME_MEDIUM_ICON_SVG = <WaterLevelDropsIcon level={2} />;
export const WATER_VOLUME_HIGH_ICON_SVG = <WaterLevelDropsIcon level={3} />;
