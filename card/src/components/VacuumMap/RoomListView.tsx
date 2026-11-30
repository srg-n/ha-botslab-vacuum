import { useMemo } from 'react';
import { Check } from 'lucide-react';
import type { Room } from '@/types/homeassistant';
import { useTranslation } from '@/hooks';

interface RoomListViewProps {
  rooms: Room[];
  selectedRooms: Map<number, string>;
  onRoomToggle: (roomId: number, roomName: string) => void;
  cleanInOrder?: boolean;
}

export function RoomListView({ rooms, selectedRooms, onRoomToggle, cleanInOrder = true }: RoomListViewProps) {
  const { t } = useTranslation();

  const orderMap = useMemo(() => {
    const map = new Map<number, number>();
    let index = 1;
    for (const roomId of selectedRooms.keys()) {
      map.set(roomId, index++);
    }
    return map;
  }, [selectedRooms]);

  if (rooms.length === 0) {
    return (
      <div className="room-list-view">
        <div className="room-list-view__empty">{t('vacuum_map.no_rooms')}</div>
      </div>
    );
  }

  return (
    <div className="room-list-view">
      <div className="room-list-view__header">{t('vacuum_map.room_list_overlay')}</div>
      <div className="room-list-view__list">
        {rooms.map((room) => {
          const order = orderMap.get(room.id) ?? null;
          const isSelected = order !== null;
          return (
            <button
              key={room.id}
              type="button"
              className={`room-list-view__item ${isSelected ? 'room-list-view__item--selected' : ''}`}
              onClick={() => onRoomToggle(room.id, room.name)}
            >
              <span className="room-list-view__item-name">{room.name}</span>
              <span className="room-list-view__item-check">
                {isSelected &&
                  (cleanInOrder ? (
                    <span className="room-list-view__item-order">{order}</span>
                  ) : (
                    <Check size={18} />
                  ))}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
