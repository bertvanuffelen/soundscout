/**
 * MapViewPhone — de plattegrond op een telefoon (mobiel voorstel 2).
 *
 * De plattegrond vult het scherm; knoppen zweven op de kaart. De namen staan
 * in een lijst: liggend een kolom rechts, staand een paneel van onderen via
 * "N locaties". Staand veeg je opzij door de kaart (Scene pan) of kies je
 * "Hele plaat". Data en navigatie komen uit MapView (één bron).
 */

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, List, X } from 'lucide-react';
import { Scene } from '../ui/Scene';
import { Button } from '../ui';
import TipModal from '../ui/TipModal';
import { cn } from '../../utils/cn';
import { LocationList, type LocationListItem } from './LocationList';
import { LocationMarker } from './LocationMarker';
import type { Location } from '../../types';
import type { LocationPosition } from '../../data/themes/types';

export interface MapMarker {
  position: LocationPosition;
  location: Location;
  collected: number;
  total: number;
}

interface MapViewPhoneProps {
  layout: 'portrait' | 'landscape';
  /** Plattegrond (volgt de app-taal); leeg = decoratieve achtergrond */
  mapBackground: string | undefined;
  /** Locaties op de kaart, in kaartvolgorde */
  markers: MapMarker[];
  onSelectLocation: (locationId: string) => void;
  onBack: () => void;
  onStudio: () => void;
  showHint: boolean;
  onDismissHint: () => void;
}

export function MapViewPhone({
  layout, mapBackground, markers, onSelectLocation, onBack, onStudio, showHint, onDismissHint,
}: MapViewPhoneProps) {
  const { t } = useTranslation();
  const [listOpen, setListOpen] = useState(false);
  const isPortrait = layout === 'portrait';
  const listItems: LocationListItem[] = markers.map(({ location, collected, total }) => ({
    id: location.id, name: location.name, collected, total,
  }));

  // Locatiepaneel (staande telefoon): Escape sluit
  useEffect(() => {
    if (!listOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setListOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [listOpen]);

  const selectFromList = (locationId: string) => {
    setListOpen(false);
    onSelectLocation(locationId);
  };
  const floatBtn = 'shadow-lg shrink-0 pointer-events-auto !min-h-[44px] !text-sm';

  const overlay = (
    <>
      <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
        <Button
          variant="secondary"
          size="sm"
          onClick={onBack}
          className={cn(floatBtn, isPortrait && 'w-11 px-0')}
          aria-label={t('common.back')}
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden />
          {!isPortrait && <span className="ml-1">{t('common.back')}</span>}
        </Button>
        <h1 className="min-w-0 truncate text-sm font-extrabold tracking-tight text-white bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
          {isPortrait ? t('mobile.map.pickLocation') : t('map.title')}
        </h1>
        {isPortrait ? (
          <Button variant="primary" size="sm" onClick={onStudio} className={floatBtn}>
            {t('location.toStudio')}
          </Button>
        ) : (
          <span className="w-11 shrink-0" aria-hidden />
        )}
      </div>
      {isPortrait && (
        <button
          type="button"
          onClick={() => setListOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={listOpen}
          className="absolute right-3 bottom-[var(--scene-controls-bottom,0.75rem)] z-30 flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full bg-bg-surface/95 text-text-main text-sm font-bold shadow-lg backdrop-blur-sm active:scale-95 transition-transform"
        >
          <List className="w-4 h-4" aria-hidden />
          {t('mobile.map.locationsButton', { count: listItems.length })}
        </button>
      )}
    </>
  );

  return (
    <div className={cn('relative h-dvh flex bg-brand-900 overflow-hidden', isPortrait ? 'flex-col' : 'flex-row')}>
      <TipModal isOpen={showHint} onDismiss={onDismissHint} text={t('map.firstVisitHint')} />

      <Scene pan overlay={overlay}>
        {mapBackground ? (
          <img
            src={mapBackground}
            alt={t('map.cityMapAlt')}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          // Zelfde decoratieve terugval als MapView (bewuste uitzondering op de tokenregel)
          <div className="absolute inset-0 bg-gradient-to-br from-green-200 via-blue-100 to-green-100" />
        )}
        <div className="absolute inset-0 bg-white/10" />
        {markers.map(({ position, location, collected, total }) => (
          <LocationMarker
            key={position.locationId}
            position={position}
            location={location}
            collected={collected}
            total={total}
            compact
            onClick={() => onSelectLocation(position.locationId)}
          />
        ))}
      </Scene>

      {!isPortrait && (
        <div className="shrink-0 w-[140px] flex flex-col gap-3 py-3 pl-1.5 pr-[max(0.5rem,env(safe-area-inset-right))] min-h-0">
          <Button variant="primary" size="sm" onClick={onStudio} className="w-full !min-h-[44px] !text-sm shadow-md">
            {t('location.toStudio')}
          </Button>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <LocationList items={listItems} onSelect={selectFromList} tone="dark" />
          </div>
        </div>
      )}

      {isPortrait && listOpen && (
        <div className="absolute inset-0 z-50 flex flex-col justify-end">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label={t('mobile.map.close')}
            onClick={() => setListOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="map-location-list-title"
            className="relative max-h-[75%] flex flex-col rounded-t-3xl bg-bg-app shadow-2xl pb-[max(1rem,env(safe-area-inset-bottom))]"
          >
            <div className="flex items-center justify-between gap-2 px-4 pt-3 pb-2">
              <h2 id="map-location-list-title" className="text-lg font-extrabold text-text-main">
                {t('mobile.map.listTitle')}
              </h2>
              <button
                type="button"
                onClick={() => setListOpen(false)}
                aria-label={t('mobile.map.close')}
                className="w-11 h-11 -mr-2 flex items-center justify-center rounded-full text-text-muted hover:bg-neutral-100"
              >
                <X className="w-5 h-5" aria-hidden />
              </button>
            </div>
            <div className="overflow-y-auto px-4">
              <LocationList items={listItems} onSelect={selectFromList} tone="light" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
