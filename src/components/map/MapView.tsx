/**
 * MapView - City map screen showing all locations
 *
 * Displays a visual map with clickable location markers.
 * Users can select a location to visit and collect samples.
 */

import { Scene } from '../ui/Scene';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, ArrowLeft, List, X } from 'lucide-react';
import { usePhoneLayout } from '../../hooks/usePhoneLayout';
import { LocationList, type LocationListItem } from './LocationList';
import { useAppStore } from '../../stores/appStore';
import { useThemeStore } from '../../stores/themeStore';
import { useLibraryStore } from '../../stores/libraryStore';
import { Button } from '../ui';
import { cn } from '../../utils/cn';
import { LocationMarker } from './LocationMarker';
import TipModal from '../ui/TipModal';
import { hasSeenFirstRun, markFirstRunSeen } from '../../utils/firstRun';
import { getMapBackgroundImage } from '../../data/themes';

export function MapView() {
  const { t, i18n } = useTranslation();
  const goToStart = useAppStore((s) => s.goToStart);
  const goToLocation = useAppStore((s) => s.goToLocation);
  const goToStudio = useAppStore((s) => s.goToStudio);
  const phone = usePhoneLayout();
  const [listOpen, setListOpen] = useState(false);

  // Eenmalige hint (week 3): wat doe je op deze kaart?
  const [showMapHint, setShowMapHint] = useState(() => !hasSeenFirstRun('map-hint'));
  const dismissMapHint = () => {
    markFirstRunSeen('map-hint');
    setShowMapHint(false);
  };

  const theme = useThemeStore((s) => s.theme);
  const mapConfig = useThemeStore((s) => s.getMapConfig());
  const locations = useThemeStore((s) => s.getLocations());

  const isSampleCollected = useLibraryStore((s) => s.isSampleCollected);

  // De plattegrond bevat plaatsnamen, dus die volgt de app-taal (EN-kaart bij EN-sessie)
  const mapBackground = getMapBackgroundImage(mapConfig, i18n.language);

  // Get collected sample count per location
  const getCollectedCountForLocation = (locationId: string) => {
    const location = locations.find((l) => l.id === locationId);
    if (!location) return { collected: 0, total: 0 };

    const totalSamples = location.hotspots.length;
    const collectedSamples = location.hotspots.filter((h) =>
      isSampleCollected(h.sampleId)
    ).length;

    return { collected: collectedSamples, total: totalSamples };
  };

  // Locatiepaneel (staande telefoon): Escape sluit
  useEffect(() => {
    if (!listOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setListOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [listOpen]);

  const handleLocationClick = (locationId: string) => {
    // Eerste locatiebezoek = doel van de kaart begrepen; hint vervalt
    if (showMapHint) dismissMapHint();
    goToLocation(locationId);
  };

  if (!theme || !mapConfig) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-brand-900">
        <div className="text-brand-300">{t('map.loadingTheme')}</div>
      </div>
    );
  }

  // Kaartbeeld + markers, gedeeld door alle indelingen
  const mapContent = (compact: boolean) => (
    <>
      {/* Background Image */}
      {mapBackground ? (
        <img
          src={mapBackground}
          alt={t('map.cityMapAlt')}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <>{/* Decorative map fallback (only shown if the map image fails to load).
               DELIBERATE exception to the design-token rule: the soft green/blue reads as
               "outdoors/map"; there is no token equivalent and neutral grey would degrade it. */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-200 via-blue-100 to-green-100" /></>
      )}

      {/* Map overlay for better marker visibility */}
      <div className="absolute inset-0 bg-white/10" />

      {/* Location Markers */}
      {mapConfig.locationPositions.map((pos) => {
        const location = locations.find((l) => l.id === pos.locationId);
        if (!location) return null;

        const { collected, total } = getCollectedCountForLocation(pos.locationId);

        return (
          <LocationMarker
            key={pos.locationId}
            position={pos}
            location={location}
            collected={collected}
            total={total}
            compact={compact}
            onClick={() => handleLocationClick(pos.locationId)}
          />
        );
      })}
    </>
  );

  // --- Telefoon (mobiel voorstel 2): de plattegrond vult het scherm ---
  // Knoppen zweven op de kaart; de namen staan in een lijst (liggend een kolom
  // rechts, staand een paneel van onderen via "N locaties"). Staand veeg je
  // opzij door de kaart (Scene pan) of kies je "Hele plaat".
  if (phone) {
    const isPortrait = phone === 'portrait';
    const listItems: LocationListItem[] = mapConfig.locationPositions.flatMap((pos) => {
      const location = locations.find((l) => l.id === pos.locationId);
      if (!location) return [];
      return [{ id: location.id, name: location.name, ...getCollectedCountForLocation(location.id) }];
    });
    const selectFromList = (locationId: string) => {
      setListOpen(false);
      handleLocationClick(locationId);
    };
    const floatBtn = 'shadow-lg shrink-0 pointer-events-auto !min-h-[44px] !text-sm';

    const overlay = (
      <>
        <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
          <Button
            variant="secondary"
            size="sm"
            onClick={goToStart}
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
            <Button variant="primary" size="sm" onClick={goToStudio} className={floatBtn}>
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
        <TipModal isOpen={showMapHint} onDismiss={dismissMapHint} text={t('map.firstVisitHint')} />

        <Scene pan overlay={overlay}>
          {mapContent(true)}
        </Scene>

        {!isPortrait && (
          <div className="shrink-0 w-[140px] flex flex-col gap-3 py-3 pl-1.5 pr-[max(0.5rem,env(safe-area-inset-right))] min-h-0">
            <Button variant="primary" size="sm" onClick={goToStudio} className="w-full !min-h-[44px] !text-sm shadow-md">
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

  return (
    <div className="h-dvh flex flex-col bg-brand-900 md:bg-bg-app overflow-hidden">
      {/* Header - branding donkerblauw op mobile, wit op desktop */}
      <div className="flex items-center justify-between px-2 sm:px-4 py-2 sm:py-3 bg-brand-800/90 md:bg-bg-surface border-b border-brand-700 md:border-border-subtle shrink-0">
        <Button variant="secondary" size="sm" onClick={goToStart} className="bg-brand-700 md:bg-white text-white md:text-text-main border-brand-600 md:border-border-subtle hover:bg-brand-600 md:hover:bg-neutral-50">
          <ArrowLeft className="w-4 h-4 mr-0.5 sm:mr-1" />
          {t('common.back')}
        </Button>
        <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-white md:text-text-main flex items-center gap-1.5 sm:gap-2">
          <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-accent-400" />
          <span className="hidden sm:inline">{t('map.title')}</span>
        </h1>
        <Button variant="primary" size="sm" onClick={goToStudio}>

          <span className="hidden sm:inline">{t('studio.title')}</span>
          <span className="sm:hidden">{t('map.studioShort')}</span>
        </Button>
      </div>

      {/* Eenmalige tip: wat doe je op deze kaart? Als opvallende TipModal
          (testronde 2 — de oude inline balk viel niet op) */}
      <TipModal isOpen={showMapHint} onDismiss={dismissMapHint} text={t('map.firstVisitHint')} />

      {/* Map Area - Desktop: white card with minimal padding, Mobile: full bleed */}
      {/* V2 Fase 1: de kaart past ALTIJD in de ruimte onder de kop (Scene rekent
          met de echte beschikbare ruimte — geen 100vh en geen vaste kopmaten
          meer; dat gaf 62px overloop op een Chromebook). */}
      <Scene
        className="p-2 md:p-4"
        frameClassName="rounded-lg md:rounded-2xl shadow-2xl md:shadow-lg md:ring-[12px] md:ring-bg-surface"
      >
          {mapContent(false)}
      </Scene>

      {/* Footer with theme info (dev only) */}
      {import.meta.env.DEV && (
        <div className="px-4 py-2 bg-brand-800 md:bg-neutral-200 text-brand-300 md:text-neutral-500 text-xs text-center shrink-0">
          Thema: {theme.id} | Locaties: {locations.length}
        </div>
      )}
    </div>
  );
}
