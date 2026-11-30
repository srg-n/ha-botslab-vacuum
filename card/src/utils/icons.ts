/**
 * Utility functions for icon mappings
 * Maps various vacuum states and modes to SVG or emoji icons
 */

import type { ReactElement } from 'react';
import {
  VACUUM_ICON_SVG,
  MOP_ICON_SVG,
  VACUUM_MOP_ICON_SVG,
  MOP_AFTER_VACUUM_ICON_SVG,
  SUCTION_QUIET_ICON_SVG,
  SUCTION_STANDARD_ICON_SVG,
  SUCTION_STRONG_ICON_SVG,
  SUCTION_TURBO_ICON_SVG,
  CLEANING_ROUTE_QUICK_ICON_SVG,
  CLEANING_ROUTE_STANDARD_ICON_SVG,
  CLEANING_ROUTE_INTENSIVE_ICON_SVG,
  CLEANING_ROUTE_DEEP_ICON_SVG,
  MOP_WASHING_FREQUENCY_BY_AREA_ICON_SVG,
  MOP_WASHING_FREQUENCY_BY_TIME_ICON_SVG,
  MOP_WASHING_FREQUENCY_BY_ROOM_ICON_SVG,
  CUSTOMIZE_ICON_SVG,
  WATER_VOLUME_ICON_SVG,
  WATER_VOLUME_LOW_ICON_SVG,
  WATER_VOLUME_MEDIUM_ICON_SVG,
  WATER_VOLUME_HIGH_ICON_SVG,
} from '@/constants';
import { formatSelectOptionLabel, selectOptionKey } from './converters';

export function getCleaningModeIcon(mode: string): ReactElement | string {
  switch (selectOptionKey(mode)) {
    case 'sweeping':
    case 'vacuum_only':
    case 'vacuum':
      return VACUUM_ICON_SVG;
    case 'mopping':
    case 'mop_only':
    case 'mop':
      return MOP_ICON_SVG;
    case 'sweeping_and_mopping':
    case 'vacuum_and_mop':
      return VACUUM_MOP_ICON_SVG;
    case 'mopping_after_sweeping':
    case 'mop_after_vacuum':
      return MOP_AFTER_VACUUM_ICON_SVG;
    case 'customize':
      return CUSTOMIZE_ICON_SVG;
    default:
      return VACUUM_MOP_ICON_SVG;
  }
}

export function getCleanGeniusModeIcon(mode: string): ReactElement | string {
  switch (selectOptionKey(mode)) {
    case 'vacuum_and_mop':
      return VACUUM_MOP_ICON_SVG;
    case 'mop_after_vacuum':
      return MOP_AFTER_VACUUM_ICON_SVG;
    default:
      return VACUUM_MOP_ICON_SVG;
  }
}

export function getSuctionLevelIcon(level: string): ReactElement | string {
  switch (selectOptionKey(level)) {
    case 'quiet':
    case 'silent':
    case 'gentle':
    case 'low':
      return SUCTION_QUIET_ICON_SVG;
    case 'standard':
    case 'normal':
    case 'auto':
      return SUCTION_STANDARD_ICON_SVG;
    case 'medium':
    case 'strong':
    case 'powerful':
    case 'high':
      return SUCTION_STRONG_ICON_SVG;
    case 'turbo':
    case 'max':
    case 'max_plus':
      return SUCTION_TURBO_ICON_SVG;
    default:
      return SUCTION_STANDARD_ICON_SVG;
  }
}

export function getCleaningRouteIcon(route: string): ReactElement | string {
  switch (selectOptionKey(route)) {
    case 'quick':
      return CLEANING_ROUTE_QUICK_ICON_SVG;
    case 'standard':
      return CLEANING_ROUTE_STANDARD_ICON_SVG;
    case 'intensive':
      return CLEANING_ROUTE_INTENSIVE_ICON_SVG;
    case 'deep':
      return CLEANING_ROUTE_DEEP_ICON_SVG;
    default:
      return CLEANING_ROUTE_STANDARD_ICON_SVG;
  }
}

export function getSelfCleanFrequencyIcon(frequency: string): ReactElement | string {
  switch (selectOptionKey(frequency)) {
    case 'by_area':
      return MOP_WASHING_FREQUENCY_BY_AREA_ICON_SVG;
    case 'by_time':
      return MOP_WASHING_FREQUENCY_BY_TIME_ICON_SVG;
    case 'by_room':
      return MOP_WASHING_FREQUENCY_BY_ROOM_ICON_SVG;
    default:
      return MOP_WASHING_FREQUENCY_BY_AREA_ICON_SVG;
  }
}

export function getWaterVolumeIcon(level: string): ReactElement {
  switch (selectOptionKey(level)) {
    case 'low':
    case 'slightly_dry':
      return WATER_VOLUME_LOW_ICON_SVG;
    case 'medium':
    case 'moist':
      return WATER_VOLUME_MEDIUM_ICON_SVG;
    case 'high':
    case 'wet':
      return WATER_VOLUME_HIGH_ICON_SVG;
    default:
      return WATER_VOLUME_ICON_SVG;
  }
}

type TranslateFunction = (key: string, params?: Record<string, string | number>) => string;

export function getWaterVolumeFriendlyName(level: string, t?: TranslateFunction): string {
  const key = selectOptionKey(level);
  if (t) {
    switch (key) {
      case 'low':
        return t('custom_mode.water_low');
      case 'medium':
        return t('custom_mode.water_medium');
      case 'high':
        return t('custom_mode.water_high');
    }
  }
  return formatSelectOptionLabel(level);
}

export function getMopPadHumidityIcon(level: string): ReactElement {
  return getWaterVolumeIcon(level);
}

export function getMopPadHumidityFriendlyName(level: string, t?: TranslateFunction): string {
  const key = selectOptionKey(level);
  if (t) {
    switch (key) {
      case 'slightly_dry':
        return t('custom_mode.slightly_dry');
      case 'moist':
        return t('custom_mode.moist');
      case 'wet':
        return t('custom_mode.wet');
    }
  }
  return formatSelectOptionLabel(level);
}
