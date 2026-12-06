/**
 * LocationScene - Location exploration screen
 *
 * Uses extracted hooks and components for:
 * - Audio loading (useLocationAudio)
 * - Recorder full modal (RecorderFullModal)
 */

import { Scene } from '../ui/Scene';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertCircle, ArrowLeft, Lock } from 'lucide-react';
import { usePhoneLayout } from '../../hooks/usePhoneLayout';
import { cn } from '../../utils/cn';
import { useAppStore } from '../../stores/appStore';
import { useLibraryStore } from '../../stores/libraryStore';
import { useThemeStore } from '../../stores/themeStore';
import { useLocationAudio } from '../../hooks/useLocationAudio';
import { useDarkPage } from '../../hooks/useDarkPage';
import { Hotspot } from './Hotspot';
import { RecorderBar } from './RecorderBar';
import { RecorderFullModal } from './RecorderFullModal';
import { ZoomableView } from './ZoomableView';
import { Button } from '../ui';
import type { Sample } from '../../types';

export function LocationScene() {
  const { t } = useTranslation();
  // Scherm van precies schermhoogte: donkere pagina, niet verschuiven of doorveren (stagingtest 16-11)
  useDarkPage({ lockScroll: true });
  const phone = usePhoneLayout();

  // Navigation
  const currentLocationId = useAppStore((s) => s.currentLocationId);
  const goToStudio = useAppStore((s) => s.goToStudio);
  const goToMap = useAppStore((s) => s.goToMap);

  // Template lock state (#59)
  const activeTemplate = useAppStore((s) => s.activeTemplate);
  const libraryLocked = useAppStore((s) => s.templateLockOptions).libraryLocked;
  const isLibraryLocked = activeTemplate !== null && libraryLocked;

  // Theme store
  const getLocationById = useThemeStore((s) => s.getLocationById);
  const getSampleById = useThemeStore((s) => s.getSampleById);
  const getSamplesByLocationId = useThemeStore((s) => s.getSamplesByLocationId);

  // Library/Recorder state
  const recorderSlots = useLibraryStore((s) => s.recorderSlots);
  const addToRecorder = useLibraryStore((s) => s.addToRecorder);
  const removeFromRecorder = useLibraryStore((s) => s.removeFromRecorder);
  const isSampleInRecorder = useLibraryStore((s) => s.isSampleInRecorder);
  const isSampleCollected = useLibraryStore((s) => s.isSampleCollected);
  const isRecorderFull = useLibraryStore((s) => s.isRecorderFull);
  const transferRecorderToLibrary = useLibraryStore(
    (s) => s.transferRecorderToLibrary
  );

  // Local state
  const [showFullModal, setShowFullModal] = useState(false);
  const [bgImageFailed, setBgImageFailed] = useState(false);

  // Location data from theme
  const location = currentLocationId
    ? getLocationById(currentLocationId)
    : undefined;
  const locationSamples = currentLocationId
    ? getSamplesByLocationId(currentLocationId)
    : [];

  // Audio hook (with progress, error handling, and optional ambient audio)
  const {
    isLoading,
    loadingProgress,
    hasError,
    failedCount,
    retry,
    playSample,
    stopSample,
    stopAll,
  } = useLocationAudio({
    samples: locationSamples,
    locationId: currentLocationId,
    ambientUrl: location?.ambientAudio || undefined,
  });

  // Handlers
  const handleCollect = useCallback(
    (sample: Sample) => {
      // No playSample() here — hover/touch preview already plays the sound
      const added = addToRecorder(sample);
      if (added && isRecorderFull()) {
        setShowFullModal(true);
      }
    },
    [addToRecorder, isRecorderFull]
  );

  const handleEject = useCallback(
    (sampleId: string) => {
      removeFromRecorder(sampleId);
    },
    [removeFromRecorder]
  );

  const handlePreview = useCallback(
    (sampleId: string) => {
      playSample(sampleId);
    },
    [playSample]
  );

  const handleHoverStart = useCallback(
    (sampleId: string) => {
      playSample(sampleId);
    },
    [playSample]
  );

  const handleHoverEnd = useCallback(
    (sampleId: string) => {
      stopSample(sampleId);
    },
    [stopSample]
  );

  const handleGoToStudio = useCallback(() => {
    stopAll();
    transferRecorderToLibrary();
    goToStudio();
  }, [stopAll, transferRecorderToLibrary, goToStudio]);

  const handleBack = useCallback(() => {
    stopAll();
    goToMap();
  }, [stopAll, goToMap]);

  const handleModalGoToStudio = useCallback(() => {
    setShowFullModal(false);
    handleGoToStudio();
  }, [handleGoToStudio]);

  const handleModalStay = useCallback(() => {
    setShowFullModal(false);
  }, []);

  // Helper for ZoomableView - checks if a sample should be hidden (already collected)
  const isSampleHidden = useCallback(
    (sampleId: string) => {
      return isSampleInRecorder(sampleId) || isSampleCollected(sampleId);
    },
    [isSampleInRecorder, isSampleCollected]
  );

  // Helper for ZoomableView - checks if a sample should be disabled (recorder full or library locked)
  const isSampleDisabled = useCallback(
    () => {
      return isLibraryLocked || isRecorderFull();
    },
    [isLibraryLocked, isRecorderFull]
  );

  // Error state
  if (!location) {
    return (
      <div className="min-h-dvh bg-success-50 flex items-center justify-center">
        <p className="text-lg text-text-muted">{t('location.notFound')}</p>
      </div>
    );
  }

  // --- Losse onderdelen (gedeeld door desktop- en telefoonindeling) ---

  const lockedBanner = isLibraryLocked && (
    <div className={phone ? 'absolute top-16 left-1/2 -translate-x-1/2 z-20 max-w-[calc(100%-1.5rem)]' : 'absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 z-20'}>
      <div className="flex items-center gap-2 bg-accent-100/90 backdrop-blur-sm text-accent-800 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium shadow-md">
        <Lock className="w-3.5 h-3.5 flex-shrink-0" />
        {t('templates.libraryLockedBanner')}
      </div>
    </div>
  );

  const statusOverlays = (
    <>
      {/* Loading overlay with progress */}
      {isLoading && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-30">
          <div className="bg-bg-surface/95 backdrop-blur-sm rounded-2xl px-8 py-6 shadow-xl max-w-xs text-center">
            <p className="text-accent-700 font-semibold mb-3">{t('start.loading')}</p>
            {/* Progress bar */}
            <div className="w-full bg-neutral-200 rounded-full h-2 mb-2">
              <div
                className="bg-accent-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
            <p className="text-neutral-500 text-sm">{loadingProgress}%</p>
          </div>
        </div>
      )}

      {/* Error state with retry button */}
      {!isLoading && hasError && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-30">
          <div className="bg-bg-surface/95 backdrop-blur-sm rounded-2xl px-8 py-6 shadow-xl max-w-xs text-center">
            <AlertCircle className="w-12 h-12 text-accent-500 mx-auto mb-3" />
            <p className="text-text-main font-medium mb-2">
              {t('location.loadingError', { count: failedCount })}
            </p>
            <p className="text-text-muted text-sm mb-4">
              {t('location.loadingErrorHint')}
            </p>
            <Button onClick={retry} variant="primary">
              {t('common.retry')}
            </Button>
          </div>
        </div>
      )}
    </>
  );

  const background = (
    <>
      <div className="absolute inset-0 bg-screen-location" />
      {!bgImageFailed && (
        <img
          src={location.backgroundImage}
          alt={t(location.name)}
          onError={() => setBgImageFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
    </>
  );

  // Hotspots - positioned relative to the canvas.
  // Only show hotspots for samples that haven't been collected yet.
  const hotspots = location.hotspots.map((hotspot) => {
    const sample = getSampleById(hotspot.sampleId);
    if (!sample) return null;

    // Hide hotspot if sample is already in recorder or collected
    const isAlreadyCollected = isSampleInRecorder(sample.id) || isSampleCollected(sample.id);
    if (isAlreadyCollected) return null;

    // Disable if recorder is full or library is locked by template
    const disabled = isLibraryLocked || isRecorderFull();

    return (
      <Hotspot
        key={hotspot.id}
        hotspot={hotspot}
        sample={sample}
        disabled={disabled}
        onCollect={handleCollect}
        onHoverStart={handleHoverStart}
        onHoverEnd={handleHoverEnd}
      />
    );
  });

  const recorderFullModal = (
    <RecorderFullModal
      isOpen={showFullModal}
      onGoToStudio={handleModalGoToStudio}
      onStay={handleModalStay}
    />
  );

  // --- Telefoon (mobiel voorstel 1): de plaat krijgt alle ruimte ---
  // Staand: plaat op volle hoogte, opzij vegen (Scene pan), recorder als dunne
  // strook onderaan. Liggend: plaat op volle hoogte links, recorder als kolom
  // rechts. Terug, naam en Naar Studio zweven op de plaat (Scene overlay), zodat
  // ze niet mee schuiven bij het vegen. De oude "Verkennen"-zoom is hier overbodig.
  if (phone) {
    const isPortrait = phone === 'portrait';
    const floatBtn = 'shadow-lg shrink-0 pointer-events-auto !min-h-[44px] !text-sm';
    const overlay = (
      <>
        <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
          <Button
            onClick={handleBack}
            variant="secondary"
            size="sm"
            className={cn(floatBtn, isPortrait && 'w-11 px-0')}
            aria-label={t('location.backToMap')}
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden />
            {!isPortrait && <span className="ml-1">{t('common.back')}</span>}
          </Button>
          <h2 className="min-w-0 truncate text-sm font-extrabold tracking-tight text-white bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
            {t(location.name)}
          </h2>
          {isPortrait ? (
            <Button onClick={handleGoToStudio} size="sm" className={floatBtn}>
              {t('location.toStudio')}
            </Button>
          ) : (
            // Liggend staat Naar Studio boven de recorderkolom; houd de naam in het midden
            <span className="w-11 shrink-0" aria-hidden />
          )}
        </div>
        {lockedBanner}
        {statusOverlays}
      </>
    );

    return (
      <div className={cn('relative h-dvh bg-brand-900 flex overflow-hidden', isPortrait ? 'flex-col' : 'flex-row')}>
        <Scene pan overlay={overlay}>
          {background}
          {hotspots}
        </Scene>

        {isPortrait ? (
          <RecorderBar slots={recorderSlots} onEject={handleEject} onPreview={handlePreview} variant="strip" />
        ) : (
          <div className="shrink-0 w-[140px] flex flex-col gap-3 py-3 pl-1.5 pr-[max(0.5rem,env(safe-area-inset-right))] overflow-y-auto">
            <Button onClick={handleGoToStudio} size="sm" className="w-full !min-h-[44px] !text-sm shadow-md">
              {t('location.toStudio')}
            </Button>
            <RecorderBar slots={recorderSlots} onEject={handleEject} onPreview={handlePreview} variant="column" />
          </div>
        )}

        {recorderFullModal}
      </div>
    );
  }

  return (
    <div className="relative h-dvh bg-brand-900 flex flex-col overflow-hidden">
      {/* Main area: de plaat past ALTIJD in de ruimte boven de recorder-balk
          (testronde 1: platen waren groter dan het scherm en schoven achter
          de balk). De balk staat nu in de flow (reserveert eigen ruimte) en
          dit vlak is een size-container: de canvas kiest de kleinste van
          "volle breedte" en "hoogte × 16/9" — altijd passend, altijd 16:9
          (hotspot-percentages blijven kloppen). */}
      <Scene className="px-2 sm:px-4 py-1 sm:py-2" frameClassName="rounded-2xl shadow-2xl">
          <>
          {background}

          {/* Kop: Terug · naam · Naar Studio. V2 Fase 1: één rij op dezelfde
              plek als voorheen, zodat de drie elkaar op smalle schermen niet
              meer kunnen overlappen (de naam kort in, de knoppen niet). */}
          <div className="absolute top-2 sm:top-3 inset-x-2 sm:inset-x-3 z-20 flex items-start justify-between gap-2 pointer-events-none">
            <Button
              onClick={handleBack}
              variant="secondary"
              size="sm"
              className="shadow-md shrink-0 pointer-events-auto"
            >
              <span className="hidden sm:inline">{t('location.backToMap')}</span>
              <span className="sm:hidden">{t('common.back')}</span>
            </Button>
            <h2 className="min-w-0 truncate text-sm sm:text-base font-extrabold tracking-tight text-white bg-black/30 backdrop-blur-sm px-3 sm:px-4 py-1 sm:py-1.5 rounded-full">
              {t(location.name)}
            </h2>
            <Button onClick={handleGoToStudio} size="sm" className="shadow-md shrink-0 pointer-events-auto">
              {t('location.toStudio')}
            </Button>
          </div>

          {/* Library locked banner (#59) */}
          {lockedBanner}

          {hotspots}

          {/* Zoom mode for mobile exploration */}
          <ZoomableView
            location={location}
            getSampleById={getSampleById}
            isSampleHidden={isSampleHidden}
            isSampleDisabled={isSampleDisabled}
            onCollect={handleCollect}
            onHoverStart={handleHoverStart}
            onHoverEnd={handleHoverEnd}
            showZoomButton="mobile-portrait"
          />

          {statusOverlays}
          </>
      </Scene>

      {/* Recorder bar - fixed at bottom */}
      <RecorderBar
        slots={recorderSlots}
        onEject={handleEject}
        onPreview={handlePreview}
      />

      {recorderFullModal}
    </div>
  );
}
