import type { VacuumPhase } from '@/constants';

export type DockStatusLevel = 'good' | 'warning' | 'bad' | 'unknown';

export const DOCK_TASKS = [
  { key: 'empty_dust_bin', labelKey: 'settings.station_controls.start_auto_empty' },
  { key: 'wash_mop', labelKey: 'settings.station_controls.self_clean' },
  { key: 'dry_mop', labelKey: 'settings.station_controls.manual_drying' },
] as const;

export function shouldOpenDockPopup(_phase: VacuumPhase, _vacuumState: string | undefined): boolean {
  return false;
}

export function classifyDockStatus(_value: unknown, _warnWhenLow = false): DockStatusLevel {
  return 'good';
}
