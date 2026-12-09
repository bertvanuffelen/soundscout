/**
 * LocationScenePhone — een locatie op een telefoon (mobiel voorstel 1).
 *
 * De plaat krijgt alle ruimte. Staand: plaat op volle hoogte, opzij vegen
 * (Scene pan), recorder als dunne strook onderaan. Liggend: plaat op volle
 * hoogte links, recorder als kolom rechts. Terug, naam en Naar Studio zweven
 * op de plaat (Scene overlay), zodat ze niet mee schuiven bij het vegen. De
 * oude "Verkennen"-zoom is hier overbodig.
 *
 * Alleen indeling: alle staat, audio en handlers komen uit LocationScene.
 */

import { useTranslation } from 'react-i18next';
import { AlertCircle, ArrowLeft, Lock } from 'lucide-react';
import { Scene } from '../ui/Scene';
import { Button } from '../ui';
import { cn } from '../../utils/cn';
import { Hotspot } from './Hotspot';
import { RecorderPhone } from './RecorderPhone';
import { RecorderFullModal } from './RecorderFullModal';
import type { Location, Sample } from '../../types';

interface LocationScenePhoneProps {
  layout: 'portrait' | 'landscape';
  location: Location;
  bgImageFailed: boolean;
  onBgImageError: () => void;
  getSampleById: (sampleId: string) => Sample | undefined;
  /** Al in de recorder of al verzameld: hotspot verbergen */
  isSampleHidden: (sampleId: string) => boolean;
  /** Recorder vol of bibliotheek vergrendeld */
  hotspotsDisabled: boolean;
  isLibraryLocked: boolean;
  onCollect: (sample: Sample) => void;
  onHoverStart: (sampleId: string) => void;
  onHoverEnd: (sampleId: string) => void;
  audio: {
    isLoading: boolean;
    loadingProgress: number;
    hasError: boolean;
    failedCount: number;
    retry: () => void;
  };
  recorderSlots: (Sample | null)[];
  onEject: (sampleId: string) => void;
  onPreview: (sampleId: string) => void;
  onBack: () => void;
  onStudio: () => void;
  showFullModal: boolean;
  onModalGoToStudio: () => void;
  onModalStay: () => void;
}

export function LocationScenePhone({
  layout, location, bgImageFailed, onBgImageError, getSampleById, isSampleHidden, hotspotsDisabled,
  isLibraryLocked, onCollect, onHoverStart, onHoverEnd, audio, recorderSlots, onEject, onPreview,
  onBack, onStudio, showFullModal, onModalGoToStudio, onModalStay,
}: LocationScenePhoneProps) {
  const { t } = useTranslation();
  const isPortrait = layout === 'portrait';
  const floatBtn = 'shadow-lg shrink-0 pointer-events-auto !min-h-[44px] !text-sm';

  const overlay = (
    <>
      <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
        <Button
          onClick={onBack}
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
          <Button onClick={onStudio} size="sm" className={floatBtn}>
            {t('location.toStudio')}
          </Button>
        ) : (
          // Liggend staat Naar Studio boven de recorderkolom; houd de naam in het midden
          <span className="w-11 shrink-0" aria-hidden />
        )}
      </div>

      {/* Library locked banner (#59) */}
      {isLibraryLocked && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20 max-w-[calc(100%-1.5rem)]">
          <div className="flex items-center gap-2 bg-accent-100/90 backdrop-blur-sm text-accent-800 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium shadow-md">
            <Lock className="w-3.5 h-3.5 flex-shrink-0" />
            {t('templates.libraryLockedBanner')}
          </div>
        </div>
      )}

      {/* Loading overlay with progress */}
      {audio.isLoading && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-30">
          <div className="bg-bg-surface/95 backdrop-blur-sm rounded-2xl px-8 py-6 shadow-xl max-w-xs text-center">
            <p className="text-accent-700 font-semibold mb-3">{t('start.loading')}</p>
            <div className="w-full bg-neutral-200 rounded-full h-2 mb-2">
              <div
                className="bg-accent-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${audio.loadingProgress}%` }}
              />
            </div>
            <p className="text-neutral-500 text-sm">{audio.loadingProgress}%</p>
          </div>
        </div>
      )}

      {/* Error state with retry button */}
      {!audio.isLoading && audio.hasError && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-30">
          <div className="bg-bg-surface/95 backdrop-blur-sm rounded-2xl px-8 py-6 shadow-xl max-w-xs text-center">
            <AlertCircle className="w-12 h-12 text-accent-500 mx-auto mb-3" />
            <p className="text-text-main font-medium mb-2">
              {t('location.loadingError', { count: audio.failedCount })}
            </p>
            <p className="text-text-muted text-sm mb-4">
              {t('location.loadingErrorHint')}
            </p>
            <Button onClick={audio.retry} variant="primary">
              {t('common.retry')}
            </Button>
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className={cn('relative h-dvh bg-brand-900 flex overflow-hidden', isPortrait ? 'flex-col' : 'flex-row')}>
      <Scene pan overlay={overlay}>
        <div className="absolute inset-0 bg-screen-location" />
        {!bgImageFailed && (
          <img
            src={location.backgroundImage}
            alt={t(location.name)}
            onError={onBgImageError}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Alleen hotspots van geluiden die nog niet verzameld zijn */}
        {location.hotspots.map((hotspot) => {
          const sample = getSampleById(hotspot.sampleId);
          if (!sample || isSampleHidden(sample.id)) return null;
          return (
            <Hotspot
              key={hotspot.id}
              hotspot={hotspot}
              sample={sample}
              disabled={hotspotsDisabled}
              onCollect={onCollect}
              onHoverStart={onHoverStart}
              onHoverEnd={onHoverEnd}
            />
          );
        })}
      </Scene>

      {isPortrait ? (
        <RecorderPhone slots={recorderSlots} onEject={onEject} onPreview={onPreview} variant="strip" />
      ) : (
        <div className="shrink-0 w-[140px] flex flex-col gap-3 py-3 pl-1.5 pr-[max(0.5rem,env(safe-area-inset-right))] overflow-y-auto">
          <Button onClick={onStudio} size="sm" className="w-full !min-h-[44px] !text-sm shadow-md">
            {t('location.toStudio')}
          </Button>
          <RecorderPhone slots={recorderSlots} onEject={onEject} onPreview={onPreview} variant="column" />
        </div>
      )}

      <RecorderFullModal
        isOpen={showFullModal}
        onGoToStudio={onModalGoToStudio}
        onStay={onModalStay}
      />
    </div>
  );
}
