import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Clock,
  Loader2,
  Map as MapIcon,
  Maximize2,
  RefreshCw,
  X,
} from 'lucide-react';
import { Modal } from '@/components/common';
import { useTranslation, getEntityState, readSelectEntity } from '@/hooks';
import { useEntity, useHass, useDeviceEntities } from '@/contexts';
import { CARD_COMPANION_ENTITIES } from '@/constants';
import { logger } from '@/utils/logger';

interface MapInfo {
  id: string | number;
  name: string;
  custom_name?: string | null;
}

type PreviewStatus = 'loading' | 'ok' | 'expired' | 'unavailable';

interface MapPreviewData {
  status: PreviewStatus;
  image: string | null;
  rooms: string[];
  room_count: number;
  date: string;
  bookmark: boolean;
  is_current: boolean;
}

interface WsMapPreviewResponse {
  map_id?: string;
  status?: PreviewStatus;
  image?: string | null;
  rooms?: string[];
  room_count?: number;
  date?: string;
  bookmark?: boolean;
  is_current?: boolean;
}

interface MapSelectorProps {
  onToast?: (message: string) => void;
  isSwitchingFloor?: boolean;
  mapEntityId?: string;
}

/**
 * Pick the option string the select entity actually accepts for this map.
 *
 * The integration and the card can be updated independently, so never assume
 * ``map.name`` is valid: prefer custom/exact name, then the ``Map <id>`` fallback
 * the select entity uses when no saved floors exist, then a de-duplicated option.
 */
function resolveSelectOption(map: MapInfo, options: string[]): string {
  if (map.custom_name && options.includes(map.custom_name)) return map.custom_name;
  if (options.includes(map.name)) return map.name;
  const byId = `Map ${map.id}`;
  if (options.includes(byId)) return byId;
  const disambiguated = options.find((option) => option.startsWith(`${map.name} (`) || option.startsWith(`${byId} (`));
  if (disambiguated) return disambiguated;
  if (options.length === 1) return options[0];
  return map.custom_name || map.name;
}

function sameMapId(left: unknown, right: unknown): boolean {
  if (left === undefined || left === null || right === undefined || right === null) return false;
  const a = String(left).trim();
  const b = String(right).trim();
  return a.length > 0 && a === b;
}

function extractLiveRoomNames(rawRooms: unknown): string[] {
  if (!rawRooms) return [];
  if (Array.isArray(rawRooms)) {
    return rawRooms
      .map((room) => (room && typeof room === 'object' ? String((room as { name?: unknown }).name ?? '').trim() : ''))
      .filter((name) => name.length > 0);
  }
  if (typeof rawRooms === 'object') {
    const names: string[] = [];
    for (const val of Object.values(rawRooms as Record<string, unknown>)) {
      if (Array.isArray(val)) {
        for (const item of val) {
          if (item && typeof item === 'object') {
            const name = String((item as { name?: unknown }).name ?? '').trim();
            if (name) names.push(name);
          }
        }
      } else if (val && typeof val === 'object') {
        const name = String((val as { name?: unknown }).name ?? '').trim();
        if (name) names.push(name);
      }
    }
    return names;
  }
  return [];
}

function isUnknownWsCommandError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = String((err as { code?: unknown }).code ?? '').toLowerCase();
  const msg = String((err as { message?: unknown }).message ?? '').toLowerCase();
  return code === 'unknown_command' || msg.includes('unknown command');
}

export function MapSelector({ onToast, isSwitchingFloor = false, mapEntityId }: MapSelectorProps) {
  const { t } = useTranslation();
  const entity = useEntity();
  const hass = useHass();
  const [isOpen, setIsOpen] = useState(false);
  const [isPendingSwitch, setIsPendingSwitch] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [previews, setPreviews] = useState<Record<string, MapPreviewData>>({});
  const [wsSupported, setWsSupported] = useState(true);
  const [inspectedMapId, setInspectedMapId] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [syncNonce, setSyncNonce] = useState(0);
  const requestedKeysRef = useRef<Set<string>>(new Set());

  const { get } = useDeviceEntities();
  const attributes = entity.attributes;

  // Discover the floor-select entity via registry first, then fallback scan of hass.states
  const selectEntityId = useMemo(() => {
    const discovered =
      get(CARD_COMPANION_ENTITIES.selectedMap.platform, CARD_COMPANION_ENTITIES.selectedMap.key) ??
      get('select', 'active_floor');
    if (discovered) return discovered;

    const vacPrefix = entity.entity_id.replace(/^vacuum\./, '');
    return Object.keys(hass.states).find(
      (id) =>
        id.startsWith('select.') &&
        (id.includes(vacPrefix) || vacPrefix.length === 0) &&
        (id.endsWith('_selected_map') || id.endsWith('_active_floor') || id.includes('selected_map'))
    );
  }, [entity.entity_id, get, hass.states]);

  const syncButtonEntityId = useMemo(() => {
    const discovered = get('button', 'sync_map');
    if (discovered) return discovered;

    const vacPrefix = entity.entity_id.replace(/^vacuum\./, '');
    return Object.keys(hass.states).find(
      (id) => id.startsWith('button.') && id.includes(vacPrefix) && id.includes('sync_map')
    );
  }, [entity.entity_id, get, hass.states]);

  const selectState = getEntityState(hass, selectEntityId);
  const selectEntity = useMemo(() => readSelectEntity(selectState.entity), [selectState.entity]);

  // Live camera entity for 0ms instant preview of the currently active floor
  const liveCameraEntity = mapEntityId ? hass.states[mapEntityId] : undefined;
  const liveCameraPicture = useMemo(() => {
    const raw = liveCameraEntity?.attributes?.entity_picture;
    if (typeof raw !== 'string' || !raw.trim()) return null;
    if (raw.startsWith('data:') || raw.startsWith('http://') || raw.startsWith('https://')) {
      return raw;
    }
    return hass.hassUrl ? hass.hassUrl(raw) : raw;
  }, [hass, liveCameraEntity?.attributes?.entity_picture]);

  const liveRoomNames = useMemo(() => {
    const fromCam = extractLiveRoomNames(liveCameraEntity?.attributes?.rooms);
    if (fromCam.length > 0) return fromCam;
    return extractLiveRoomNames(attributes.available_rooms ?? attributes.rooms);
  }, [attributes.available_rooms, attributes.rooms, liveCameraEntity?.attributes?.rooms]);

  // Build normalized floor map list from vacuum attributes, falling back to select entity options
  const maps = useMemo<MapInfo[]>(() => {
    const rawMaps = attributes.maps as Array<Record<string, unknown>> | undefined;
    if (Array.isArray(rawMaps) && rawMaps.length > 0) {
      return rawMaps
        .map((item, idx) => {
          const id = (item.id ?? item.map_id ?? item.clean_id ?? idx) as string | number;
          const name = String(item.custom_name || item.name || `Map ${id}`);
          const customName = typeof item.custom_name === 'string' && item.custom_name.trim() ? item.custom_name : null;
          return { id, name, custom_name: customName };
        })
        .filter((item) => String(item.id).trim().length > 0);
    }

    if (selectEntity.options.length > 0) {
      return selectEntity.options.map((option) => ({
        id: option,
        name: option,
      }));
    }

    return [];
  }, [attributes.maps, selectEntity.options]);

  const selectedMapId = attributes.selected_map_id ?? attributes.selected_map;
  const isSwitching = isPendingSwitch || isSwitchingFloor;
  const isDisabled = selectState.unavailable && maps.length === 0;
  const hasMultipleMaps = maps.length > 1;

  // Resolve the currently selected map (matching by ID string or by select entity state)
  const selectedMap = useMemo(() => {
    const byId = maps.find((m) => sameMapId(m.id, selectedMapId));
    if (byId) return byId;
    if (selectEntity.value) {
      return maps.find((m) => m.name === selectEntity.value || m.custom_name === selectEntity.value);
    }
    return undefined;
  }, [maps, selectedMapId, selectEntity.value]);

  const selectedMapName =
    selectedMap?.custom_name ||
    selectedMap?.name ||
    selectEntity.value ||
    (typeof attributes.selected_map === 'string' && attributes.selected_map) ||
    t('map_selector.unknown');

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setInspectedMapId(null);
  }, []);

  const canCallWs = wsSupported && typeof hass.callWS === 'function';

  // Reset cached previews when switching vacuum entities
  useEffect(() => {
    requestedKeysRef.current.clear();
    setPreviews({});
    setBrokenImages({});
    setWsSupported(true);
  }, [entity.entity_id]);

  // Clear transient unavailable preview results on modal close so reopening retries them
  useEffect(() => {
    if (isOpen) return;
    setPreviews((prev) => {
      let changed = false;
      const next: Record<string, MapPreviewData> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (v.status === 'unavailable') {
          requestedKeysRef.current.delete(k);
          changed = true;
        } else {
          next[k] = v;
        }
      }
      return changed ? next : prev;
    });
  }, [isOpen]);

  // Load non-active map previews progressively via HA WebSocket API when the sheet opens
  useEffect(() => {
    if (!isOpen || !hasMultipleMaps || !canCallWs) return;
    let cancelled = false;

    for (const map of maps) {
      const key = String(map.id);
      const isActive = selectedMap ? sameMapId(map.id, selectedMap.id) : sameMapId(map.id, selectedMapId);

      // Active floor already renders immediately from live camera entity_picture
      if (isActive && liveCameraPicture) {
        continue;
      }

      if (requestedKeysRef.current.has(key)) {
        continue;
      }
      requestedKeysRef.current.add(key);

      void hass
        .callWS<WsMapPreviewResponse>({
          type: 'botslab_vacuum/map_preview',
          entity_id: entity.entity_id,
          map_id: key,
        })
        .then((res) => {
          if (cancelled) {
            requestedKeysRef.current.delete(key);
            return;
          }
          const status: PreviewStatus =
            res?.status === 'ok' || res?.status === 'expired' || res?.status === 'unavailable'
              ? res.status
              : res?.image
                ? 'ok'
                : 'unavailable';
          const rooms = Array.isArray(res?.rooms) ? res.rooms.filter((r): r is string => typeof r === 'string') : [];
          setPreviews((prev) => ({
            ...prev,
            [key]: {
              status,
              image: typeof res?.image === 'string' && res.image ? res.image : null,
              rooms,
              room_count: typeof res?.room_count === 'number' ? res.room_count : rooms.length,
              date: typeof res?.date === 'string' ? res.date : '',
              bookmark: Boolean(res?.bookmark),
              is_current: Boolean(res?.is_current),
            },
          }));
        })
        .catch((err) => {
          if (cancelled) {
            requestedKeysRef.current.delete(key);
            return;
          }
          if (isUnknownWsCommandError(err)) {
            setWsSupported(false);
          } else {
            logger.debug('MapSelector', `Preview fetch failed for map ${key}`, err);
          }
          setPreviews((prev) => ({
            ...prev,
            [key]: {
              status: 'unavailable',
              image: null,
              rooms: [],
              room_count: 0,
              date: '',
              bookmark: false,
              is_current: isActive,
            },
          }));
        });
    }

    return () => {
      cancelled = true;
    };
  }, [canCallWs, entity.entity_id, hasMultipleMaps, hass, isOpen, liveCameraPicture, maps, selectedMap, selectedMapId, syncNonce]);

  const getMapPreview = useCallback(
    (map: MapInfo, isSelected: boolean): MapPreviewData | undefined => {
      const key = String(map.id);
      const cached = previews[key];
      if (isSelected && liveCameraPicture) {
        return {
          status: 'ok',
          image: liveCameraPicture,
          rooms: liveRoomNames,
          room_count: liveRoomNames.length,
          date: cached?.date ?? '',
          bookmark: cached?.bookmark ?? false,
          is_current: true,
        };
      }
      if (cached) return cached;
      if (!canCallWs) {
        return {
          status: 'unavailable',
          image: null,
          rooms: [],
          room_count: 0,
          date: '',
          bookmark: false,
          is_current: isSelected,
        };
      }
      if (isOpen) {
        return {
          status: 'loading',
          image: null,
          rooms: [],
          room_count: 0,
          date: '',
          bookmark: false,
          is_current: isSelected,
        };
      }
      return undefined;
    },
    [canCallWs, isOpen, liveCameraPicture, liveRoomNames, previews]
  );

  // Handle floor map selection via select entity (primary) or botslab_vacuum.switch_floor_map (fallback)
  const handleMapSelect = useCallback(
    async (map: MapInfo) => {
      handleClose();
      if (selectedMap && sameMapId(selectedMap.id, map.id)) {
        return;
      }

      const displayName = map.custom_name || map.name;
      setIsPendingSwitch(true);
      onToast?.(t('toast.switching_map', { name: displayName }));

      try {
        if (selectEntityId && hass.states[selectEntityId] && selectEntity.options.length > 0) {
          await hass.callService('select', 'select_option', {
            entity_id: selectEntityId,
            option: resolveSelectOption(map, selectEntity.options),
          });
        } else {
          await hass.callService('botslab_vacuum', 'switch_floor_map', {
            entity_id: entity.entity_id,
            map_id: String(map.id),
          });
        }
      } catch (err) {
        logger.error('MapSelector', 'Failed to switch floor map', err);
        onToast?.(t('toast.map_switch_failed'));
      } finally {
        setIsPendingSwitch(false);
      }
    },
    [entity.entity_id, handleClose, hass, onToast, selectEntity.options, selectEntityId, selectedMap, t]
  );

  // Trigger map sync from vacuum / cloud and clear cached previews so fresh ones load
  const handleSyncMap = useCallback(async () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setPreviews({});
    setBrokenImages({});
    requestedKeysRef.current.clear();
    setSyncNonce((n) => n + 1);
    onToast?.(t('toast.syncing_map'));

    try {
      if (syncButtonEntityId && hass.states[syncButtonEntityId]) {
        await hass.callService('button', 'press', { entity_id: syncButtonEntityId });
      } else {
        await hass.callService('botslab_vacuum', 'sync_map', { entity_id: entity.entity_id });
      }
    } catch (err) {
      logger.error('MapSelector', 'Failed to sync map', err);
      onToast?.(t('toast.map_sync_failed'));
    } finally {
      window.setTimeout(() => setIsSyncing(false), 900);
    }
  }, [entity.entity_id, hass, isSyncing, onToast, syncButtonEntityId, t]);

  const inspectedMap = useMemo(
    () => (inspectedMapId ? maps.find((m) => String(m.id) === inspectedMapId) ?? null : null),
    [inspectedMapId, maps]
  );

  const buildMetaParts = useCallback(
    (isSelected: boolean, preview?: MapPreviewData): string[] => {
      const parts: string[] = [];
      if (isSelected) {
        parts.push(t('map_selector.active'));
      } else if (preview?.bookmark) {
        parts.push(t('map_selector.saved'));
      }
      if (preview?.date) {
        parts.push(preview.date);
      }
      if (preview?.status === 'ok' && preview.room_count > 0) {
        parts.push(t('map_selector.rooms_count', { count: preview.room_count }));
      } else if (preview?.status === 'loading') {
        parts.push(t('map_selector.preview_loading'));
      } else if (preview?.status === 'expired') {
        parts.push(t('map_selector.preview_expired'));
      }
      return parts;
    },
    [t]
  );

  const renderThumbnail = (mapKey: string, displayName: string, preview?: MapPreviewData, large = false) => {
    const imgSrc = preview?.status === 'ok' && preview.image && !brokenImages[mapKey] ? preview.image : null;

    if (imgSrc) {
      return (
        <img
          src={imgSrc}
          alt={displayName}
          className={large ? 'map-selector-modal__stage-img' : 'map-selector-modal__thumb-img'}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setBrokenImages((prev) => ({ ...prev, [mapKey]: true }))}
        />
      );
    }

    if (preview?.status === 'loading') {
      return (
        <div
          className={`map-selector-modal__thumb-fallback ${large ? 'map-selector-modal__thumb-fallback--large' : ''}`}
          aria-hidden="true"
        >
          <Loader2 size={large ? 22 : 16} className="map-selector__spinner" />
        </div>
      );
    }

    if (preview?.status === 'expired') {
      return (
        <div
          className={`map-selector-modal__thumb-fallback map-selector-modal__thumb-fallback--expired ${large ? 'map-selector-modal__thumb-fallback--large' : ''}`}
          aria-hidden="true"
        >
          <Clock size={large ? 24 : 16} />
          {large && <span>{t('map_selector.preview_expired')}</span>}
        </div>
      );
    }

    return (
      <div
        className={`map-selector-modal__thumb-fallback ${large ? 'map-selector-modal__thumb-fallback--large' : ''}`}
        aria-hidden="true"
      >
        <MapIcon size={large ? 24 : 16} />
        {large && <span>{t('map_selector.preview_unavailable')}</span>}
      </div>
    );
  };

  return (
    <div className="map-selector">
      <div className="map-selector__bar">
        <div className="map-selector__picker">
          <button
            className={`map-selector__button ${isOpen ? 'map-selector__button--open' : ''} ${isDisabled ? 'map-selector__button--disabled' : ''} ${!hasMultipleMaps ? 'map-selector__button--static' : ''}`}
            onClick={() => hasMultipleMaps && !isDisabled && !isPendingSwitch && setIsOpen((prev) => !prev)}
            type="button"
            disabled={isDisabled || !hasMultipleMaps}
            aria-expanded={hasMultipleMaps ? isOpen : undefined}
            aria-haspopup={hasMultipleMaps ? 'dialog' : undefined}
          >
            <span className="map-selector__icon">
              {isSwitching ? <Loader2 size={15} className="map-selector__spinner" /> : <MapIcon size={15} />}
            </span>
            <span className="map-selector__label">
              {isPendingSwitch ? t('map_selector.switching') : selectedMapName}
            </span>
            {hasMultipleMaps && (
              <ChevronDown
                size={15}
                className={`map-selector__chevron ${isOpen ? 'map-selector__chevron--open' : ''}`}
              />
            )}
          </button>
        </div>

        <button
          className={`map-selector__sync-btn ${isSyncing ? 'map-selector__sync-btn--syncing' : ''}`}
          onClick={() => void handleSyncMap()}
          type="button"
          disabled={isSyncing}
          aria-label={t('map_selector.sync_map')}
          title={t('map_selector.sync_map')}
        >
          <RefreshCw size={15} className={isSyncing ? 'map-selector__spinner' : undefined} />
        </button>
      </div>

      {hasMultipleMaps && (
        <Modal opened={isOpen} onClose={handleClose} className="map-selector-modal">
          {inspectedMap ? (
            (() => {
              const key = String(inspectedMap.id);
              const displayName = inspectedMap.custom_name || inspectedMap.name;
              const isSelected = selectedMap
                ? sameMapId(inspectedMap.id, selectedMap.id)
                : sameMapId(inspectedMap.id, selectedMapId);
              const preview = getMapPreview(inspectedMap, isSelected);
              const metaParts = buildMetaParts(isSelected, preview);

              return (
                <div className="map-selector-modal__body">
                  <div className="map-selector-modal__header">
                    <button
                      type="button"
                      className="map-selector-modal__icon-btn"
                      onClick={() => setInspectedMapId(null)}
                      aria-label={t('map_selector.back')}
                    >
                      <ArrowLeft size={18} />
                    </button>
                    <div className="map-selector-modal__title-wrap">
                      <h3 className="map-selector-modal__title">{displayName}</h3>
                      {metaParts.length > 0 && (
                        <p className="map-selector-modal__subtitle">{metaParts.join(' · ')}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      className="map-selector-modal__icon-btn"
                      onClick={handleClose}
                      aria-label={t('map_selector.close')}
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="map-selector-modal__inspect">
                    <div className="map-selector-modal__stage">
                      {renderThumbnail(key, displayName, preview, true)}
                    </div>

                    <div className="map-selector-modal__rooms-line">
                      {preview?.rooms && preview.rooms.length > 0
                        ? preview.rooms.join(' · ')
                        : preview?.status === 'expired'
                          ? t('map_selector.preview_expired')
                          : t('map_selector.no_rooms_named')}
                    </div>

                    <button
                      type="button"
                      className={`map-selector-modal__primary-cta ${isSelected ? 'map-selector-modal__primary-cta--active' : ''}`}
                      disabled={isSelected || isPendingSwitch}
                      onClick={() => void handleMapSelect(inspectedMap)}
                    >
                      {isSelected ? (
                        <>
                          <Check size={16} />
                          <span>{t('map_selector.currently_active')}</span>
                        </>
                      ) : (
                        <span>{t('map_selector.switch_to_map')}</span>
                      )}
                    </button>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="map-selector-modal__body">
              <div className="map-selector-modal__header">
                <div className="map-selector-modal__title-wrap">
                  <h3 className="map-selector-modal__title">{t('map_selector.title')}</h3>
                  <p className="map-selector-modal__subtitle">
                    {t('map_selector.floors_count', { count: maps.length })}
                  </p>
                </div>
                <button
                  type="button"
                  className="map-selector-modal__icon-btn"
                  onClick={handleClose}
                  aria-label={t('map_selector.close')}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="map-selector-modal__list" role="listbox" aria-label={t('map_selector.title')}>
                {maps.map((map) => {
                  const key = String(map.id);
                  const isSelected = selectedMap
                    ? sameMapId(map.id, selectedMap.id)
                    : sameMapId(map.id, selectedMapId);
                  const displayName = map.custom_name || map.name;
                  const preview = getMapPreview(map, isSelected);
                  const metaParts = buildMetaParts(isSelected, preview);
                  const isExpired = preview?.status === 'expired';

                  return (
                    <div
                      key={key}
                      className={`map-selector-modal__item ${isSelected ? 'map-selector-modal__item--selected' : ''} ${isExpired ? 'map-selector-modal__item--expired' : ''}`}
                    >
                      <button
                        type="button"
                        className="map-selector-modal__thumb-btn"
                        onClick={() => setInspectedMapId(key)}
                        aria-label={`${t('map_selector.inspect_map')}: ${displayName}`}
                      >
                        {renderThumbnail(key, displayName, preview, false)}
                      </button>

                      <button
                        type="button"
                        className="map-selector-modal__select-btn"
                        onClick={() => void handleMapSelect(map)}
                        role="option"
                        aria-selected={isSelected}
                      >
                        <span className="map-selector-modal__item-name">{displayName}</span>
                        {metaParts.length > 0 && (
                          <span className="map-selector-modal__item-meta">{metaParts.join(' · ')}</span>
                        )}
                      </button>

                      <div className="map-selector-modal__item-actions">
                        {isSelected && <Check size={16} className="map-selector-modal__item-check" />}
                        <button
                          type="button"
                          className="map-selector-modal__inspect-btn"
                          onClick={() => setInspectedMapId(key)}
                          aria-label={`${t('map_selector.inspect_map')}: ${displayName}`}
                          title={t('map_selector.inspect_map')}
                        >
                          <Maximize2 size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
