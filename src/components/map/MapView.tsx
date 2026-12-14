/**
 * MapView - City map screen showing all locations
 *
 * Displays a visual map with clickable location markers.
 * Users can select a location to visit and collect samples.
 */

import { Scene } from '../ui/Scene';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, ArrowLeft } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { useThemeStore } from '../../stores/themeStore';
import { useLibraryStore } from '../../stores/libraryStore';
import { Button } from '../ui';
import { LocationMarker } from './LocationMarker';
import TipModal from '../ui/TipModal';
import { hasSeenFirstRun, markFirstRunSeen } from '../../utils/firstRun';
import { getMapBackgroundImage } from '../../data/themes';
import { usePhoneLayout } from '../../hooks/usePhoneLayout';
import { MapViewPhone, type MapMarker } from './MapViewPhone';

export function MapView() {
  const { t, i18n } = useTranslation();
  const goToStart = useAppStore((s) => s.goToStart);
  const goToLocation = useAppStore((s) => s.goToLocation);
  const goToStudio = useAppStore((s) => s.goToStudio);
  const phone = usePhoneLayout();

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

  // --- Telefoon (mobiel voorstel 2): de plattegrond vult het scherm (MapViewPhone) ---
  if (phone) {
    const markers: MapMarker[] = mapConfig.locationPositions.flatMap((pos) => {
      const location = locations.find((l) => l.id === pos.locationId);
      if (!location) return [];
      return [{ position: pos, location, ...getCollectedCountForLocation(pos.locationId) }];
    });
    return (
      <MapViewPhone
        layout={phone}
        mapBackground={mapBackground}
        markers={markers}
        onSelectLocation={handleLocationClick}
        onBack={goToStart}
        onStudio={goToStudio}
        showHint={showMapHint}
        onDismissHint={dismissMapHint}
      />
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
                  onClick={() => handleLocationClick(pos.locationId)}
                />
              );
            })}
          </>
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
