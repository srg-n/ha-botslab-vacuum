export interface SavedNoGoZoneItem {
  type?: string;
  active?: string;
  forbidType?: string;
  points?: number[];
  vertexs?: number[][];
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  [key: string]: unknown;
}

const CLEANING_ACTIVE_VALUES = new Set([
  'normal',
  'depth',
  'normal_circle',
  'depth_circle',
  'normal_poly',
  'depth_poly',
]);

const CLEANING_TYPE_VALUES = new Set(['normal', 'depth', 'clean', 'zone']);

/** Normalize the many spellings the integration / robot may use for an area kind. */
export function resolveZoneKind(zone: SavedNoGoZoneItem): 'nogo' | 'nomop' | 'wall' | null {
  const raw = String(zone.type ?? '').trim().toLowerCase();
  const active = String(zone.active ?? '').trim().toLowerCase();
  if (CLEANING_ACTIVE_VALUES.has(active) || CLEANING_TYPE_VALUES.has(raw)) return null;
  if (raw === 'line' || raw === 'wall' || raw === 'virtual_wall' || active === 'line') return 'wall';
  if (raw === 'mop' || raw === 'no_mop' || raw === 'nomop') return 'nomop';
  if (raw === 'forbid' || raw === 'no_go' || raw === 'nogo' || raw === 'sweep') return 'nogo';
  const forbidType = String(zone.forbidType ?? '').trim().toLowerCase();
  if (forbidType === 'mop') return 'nomop';
  return 'nogo';
}

/** Resolve per-room repeat count so default stored "1" never overrides an explicit x2/x3 card selection. */
export function resolveRoomRepeatTimes(
  repeatCount: number,
  storedCleaningTimes?: number | string | null
): number {
  const parsedStored = Number(storedCleaningTimes);
  const storedTimes = Number.isFinite(parsedStored) && parsedStored >= 1 ? Math.floor(parsedStored) : 1;
  const parsedMain = Number(repeatCount);
  const mainRepeats = Number.isFinite(parsedMain) && parsedMain >= 1 ? Math.floor(parsedMain) : 1;
  return mainRepeats > 1 ? Math.max(mainRepeats, storedTimes) : storedTimes;
}

/** Reset repeat count only when transitioning out of an active cleaning run. */
export function shouldResetRepeatCount(wasCleaning: boolean, isCleaning: boolean): boolean {
  return wasCleaning && !isCleaning;
}
