import { describe, it, expect } from 'vitest';
import {
  resolveZoneKind,
  resolveRoomRepeatTimes,
  shouldResetRepeatCount,
} from '../cleaningHelpers';

describe('resolveZoneKind', () => {
  it('ignores normal and 2x depth cleaning zones even when forbidType is set', () => {
    expect(resolveZoneKind({ active: 'normal', forbidType: 'all', points: [0, 0, 10, 10] })).toBeNull();
    expect(resolveZoneKind({ active: 'depth', forbidType: 'all', points: [0, 0, 10, 10] })).toBeNull();
    expect(resolveZoneKind({ active: 'normal', forbidType: 'mop', points: [0, 0, 10, 10] })).toBeNull();
    expect(resolveZoneKind({ active: 'depth_circle', forbidType: 'all', points: [0, 0, 10, 10] })).toBeNull();
    expect(resolveZoneKind({ active: 'depth_poly', forbidType: 'all', points: [0, 0, 10, 10] })).toBeNull();
    expect(resolveZoneKind({ type: 'normal', points: [0, 0, 10, 10] })).toBeNull();
    expect(resolveZoneKind({ type: 'depth', points: [0, 0, 10, 10] })).toBeNull();
    expect(resolveZoneKind({ type: 'clean', points: [0, 0, 10, 10] })).toBeNull();
    expect(resolveZoneKind({ type: 'zone', points: [0, 0, 10, 10] })).toBeNull();
  });

  it('classifies forbid, mop, and line zones accurately', () => {
    expect(resolveZoneKind({ type: 'forbid', points: [0, 0, 10, 10] })).toBe('nogo');
    expect(resolveZoneKind({ active: 'forbid', forbidType: 'all', points: [0, 0, 10, 10] })).toBe('nogo');
    expect(resolveZoneKind({ type: 'mop', points: [0, 0, 10, 10] })).toBe('nomop');
    expect(resolveZoneKind({ active: 'forbid', forbidType: 'mop', points: [0, 0, 10, 10] })).toBe('nomop');
    expect(resolveZoneKind({ type: 'line', vertexs: [[0, 0], [10, 10]] })).toBe('wall');
    expect(resolveZoneKind({ active: 'line', vertexs: [[0, 0], [10, 10]] })).toBe('wall');
  });
});

describe('resolveRoomRepeatTimes', () => {
  it('lets explicit card x2/x3 override default stored 1x room config', () => {
    expect(resolveRoomRepeatTimes(2, '1')).toBe(2);
    expect(resolveRoomRepeatTimes(3, 1)).toBe(3);
    expect(resolveRoomRepeatTimes(2, undefined)).toBe(2);
  });

  it('preserves higher stored room repeat count when card repeatCount is 1 or lower', () => {
    expect(resolveRoomRepeatTimes(1, '2')).toBe(2);
    expect(resolveRoomRepeatTimes(1, 3)).toBe(3);
    expect(resolveRoomRepeatTimes(2, '3')).toBe(3);
  });
});

describe('shouldResetRepeatCount', () => {
  it('does not reset on docked mount or steady cleaning, only on cleaning->stopped transition', () => {
    expect(shouldResetRepeatCount(false, false)).toBe(false);
    expect(shouldResetRepeatCount(false, true)).toBe(false);
    expect(shouldResetRepeatCount(true, true)).toBe(false);
    expect(shouldResetRepeatCount(true, false)).toBe(true);
  });
});
