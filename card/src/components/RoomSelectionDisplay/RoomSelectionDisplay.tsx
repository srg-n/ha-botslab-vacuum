import { Fragment } from 'react';
import { ArrowRight, ListOrdered, Sparkles, X } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

interface RoomSelectionDisplayProps {
  selectedRooms: Map<number, string>;
  cleanInOrder: boolean;
  onToggleCleanInOrder: () => void;
  onRemoveRoom?: (roomId: number, roomName: string) => void;
  disabled?: boolean;
}

export function RoomSelectionDisplay({
  selectedRooms,
  cleanInOrder,
  onToggleCleanInOrder,
  onRemoveRoom,
  disabled = false,
}: RoomSelectionDisplayProps) {
  const { t } = useTranslation();
  const entries = Array.from(selectedRooms.entries());

  return (
    <div className="room-selection-display">
      <div className="room-selection-display__top">
        <span className="room-selection-display__label">
          {entries.length > 0
            ? cleanInOrder
              ? t('room_display.cleaning_order_label')
              : t('room_display.selected_label')
            : cleanInOrder
              ? t('room_display.clean_in_order_hint')
              : t('room_display.auto_order_hint')}
        </span>

        <button
          type="button"
          className={`room-selection-display__order-toggle ${cleanInOrder ? 'room-selection-display__order-toggle--active' : ''}`}
          onClick={onToggleCleanInOrder}
          disabled={disabled}
          aria-pressed={cleanInOrder}
          title={cleanInOrder ? t('room_display.clean_in_order_hint') : t('room_display.auto_order_hint')}
        >
          {cleanInOrder ? <ListOrdered size={15} /> : <Sparkles size={15} />}
          <span>{cleanInOrder ? t('room_display.clean_in_order') : t('room_display.auto_order')}</span>
        </button>
      </div>

      {entries.length > 0 && (
        <div className="room-selection-display__sequence">
          {entries.map(([roomId, roomName], idx) => (
            <Fragment key={roomId}>
              {cleanInOrder && idx > 0 && (
                <ArrowRight size={13} className="room-selection-display__arrow" aria-hidden="true" />
              )}
              {onRemoveRoom && !disabled ? (
                <button
                  type="button"
                  className="room-selection-display__chip room-selection-display__chip--interactive"
                  onClick={() => onRemoveRoom(roomId, roomName)}
                  aria-label={t('room_display.remove_room', { name: roomName })}
                  title={t('room_display.remove_room', { name: roomName })}
                >
                  {cleanInOrder && <span className="room-selection-display__badge">{idx + 1}</span>}
                  <span className="room-selection-display__chip-name">{roomName}</span>
                  <X size={12} className="room-selection-display__chip-remove" aria-hidden="true" />
                </button>
              ) : (
                <span className="room-selection-display__chip">
                  {cleanInOrder && <span className="room-selection-display__badge">{idx + 1}</span>}
                  <span className="room-selection-display__chip-name">{roomName}</span>
                </span>
              )}
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
