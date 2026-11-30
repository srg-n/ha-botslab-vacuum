import { useMemo } from 'react';
import type { Room } from '@/types/homeassistant';
import type { MapTransform } from '@/utils/mapTransform';

interface RoomLabelsProps {
  rooms: Room[];
  transform: MapTransform;
  imageWidth: number;
  imageHeight: number;
  /** Scale factor for the label size, 1 = default. Clamped to a sane range. */
  scale?: number;
  /** Selected rooms in exact tap/cleaning order. */
  selectedRooms?: Map<number, string>;
  /** When true, selected rooms display 1-based circular sequence badges (1, 2, 3...). */
  cleanInOrder?: boolean;
  /** When true, only selected rooms are rendered (used when general room_labels overlay is off). */
  onlySelected?: boolean;
}

// Label height as a fraction of the map's longer edge at scale 1.
const BASE_FONT_RATIO = 0.025;
const MIN_SCALE = 0.2;
const MAX_SCALE = 3;

export function RoomLabels({
  rooms,
  transform,
  imageWidth,
  imageHeight,
  scale = 1,
  selectedRooms,
  cleanInOrder = true,
  onlySelected = false,
}: RoomLabelsProps) {
  const safeScale = Number.isFinite(scale) ? Math.min(Math.max(scale, MIN_SCALE), MAX_SCALE) : 1;
  const fontSize = Math.max(imageWidth, imageHeight) * BASE_FONT_RATIO * safeScale;
  const paddingX = fontSize * 0.6;
  const paddingY = fontSize * 0.4;
  const badgeRadius = fontSize * 0.62;
  const badgeDiameter = badgeRadius * 2;
  const badgeGap = fontSize * 0.42;

  const orderMap = useMemo(() => {
    const map = new Map<number, number>();
    if (!selectedRooms) return map;
    let index = 1;
    for (const roomId of selectedRooms.keys()) {
      map.set(roomId, index++);
    }
    return map;
  }, [selectedRooms]);

  const labels = useMemo(() => {
    return rooms
      .filter((room) => room.visibility !== 'Hidden')
      .filter((room) => !onlySelected || orderMap.has(room.id))
      .filter((room) => {
        const hasCenter = room.x !== undefined && room.y !== undefined;
        const hasBounds =
          room.x0 !== undefined && room.y0 !== undefined && room.x1 !== undefined && room.y1 !== undefined;
        return hasCenter || hasBounds;
      })
      .map((room) => {
        const centerX = room.x ?? (room.x0! + room.x1!) / 2;
        const centerY = room.y ?? (room.y0! + room.y1!) / 2;
        const pos = transform.vacuumToMap({ x: centerX, y: centerY });
        return {
          id: room.id,
          name: room.name,
          x: pos.x,
          y: pos.y,
          order: orderMap.get(room.id) ?? null,
        };
      });
  }, [rooms, transform, onlySelected, orderMap]);

  if (labels.length === 0) {
    return null;
  }

  return (
    <svg className="room-labels" viewBox={`0 0 ${imageWidth} ${imageHeight}`} preserveAspectRatio="xMidYMid meet">
      {labels.map((label) => {
        const isSelected = label.order !== null;
        const showBadge = isSelected;
        const textWidth = Math.max(label.name.length * fontSize * 0.58, fontSize * 1.4);
        const rectHeight = Math.max(fontSize + paddingY * 2, badgeDiameter + paddingY * 0.9);
        const borderRadius = rectHeight / 2;

        if (!showBadge) {
          const rectWidth = textWidth + paddingX * 2;
          return (
            <g key={label.id} transform={`translate(${label.x}, ${label.y})`}>
              <rect
                className="room-labels__bg"
                x={-rectWidth / 2}
                y={-rectHeight / 2}
                width={rectWidth}
                height={rectHeight}
                rx={borderRadius}
              />
              <text className="room-labels__text" textAnchor="middle" dominantBaseline="central" fontSize={fontSize}>
                {label.name}
              </text>
            </g>
          );
        }

        const leftPad = paddingY * 0.55;
        const rightPad = paddingX * 1.05;
        const rectWidth = leftPad + badgeDiameter + badgeGap + textWidth + rightPad;
        const leftEdge = -rectWidth / 2;
        const badgeCenterX = leftEdge + leftPad + badgeRadius;
        const textStartX = leftEdge + leftPad + badgeDiameter + badgeGap;
        const badgeFontSize = label.order! >= 10 ? fontSize * 0.78 : fontSize * 0.88;

        return (
          <g
            key={label.id}
            className="room-labels__group room-labels__group--selected"
            transform={`translate(${label.x}, ${label.y})`}
          >
            <rect
              className="room-labels__bg room-labels__bg--selected"
              x={leftEdge}
              y={-rectHeight / 2}
              width={rectWidth}
              height={rectHeight}
              rx={borderRadius}
              strokeWidth={Math.max(1.2, fontSize * 0.08)}
            />
            <circle className="room-labels__badge" cx={badgeCenterX} cy={0} r={badgeRadius} />
            {cleanInOrder ? (
              <text
                className="room-labels__badge-text"
                x={badgeCenterX}
                y={0}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={badgeFontSize}
              >
                {label.order}
              </text>
            ) : (
              <path
                className="room-labels__badge-check"
                d={`M ${badgeCenterX - badgeRadius * 0.38} ${badgeRadius * 0.02} L ${badgeCenterX - badgeRadius * 0.1} ${badgeRadius * 0.32} L ${badgeCenterX + badgeRadius * 0.4} ${-badgeRadius * 0.28}`}
                strokeWidth={Math.max(1.4, fontSize * 0.12)}
              />
            )}
            <text
              className="room-labels__text room-labels__text--selected"
              x={textStartX}
              y={0}
              textAnchor="start"
              dominantBaseline="central"
              fontSize={fontSize}
            >
              {label.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
