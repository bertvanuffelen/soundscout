/**
 * Studiobalk voor telefoons: één donkere balk in plaats van drie balken
 * boven de tijdlijn. Terug naar de kaart · (staand: titel) · ongedaan maken ·
 * opnieuw · ⋯-menu · Podium. Liggend staan ook afspelen, terug, herhalen en
 * tempo hierin (er is dan geen afspeelbalk onderaan).
 */

import type { ReactNode, RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import { Map as MapIcon, Undo2, Redo2 } from 'lucide-react';
import { cn } from '../../../utils/cn';
import type { Sample } from '../../../types';
import { ClassSessionBadge } from '../../ui/ClassSessionBadge';
import { PhoneTimelineMenu } from './PhoneTimelineMenu';

const ICON_BTN = 'w-11 h-11 shrink-0 flex items-center justify-center rounded-xl text-white hover:bg-brand-800 active:bg-brand-700 transition-colors disabled:opacity-30 disabled:pointer-events-none';

interface PhoneStudioTopBarProps {
  orientation: 'portrait' | 'landscape';
  onBack: () => void;
  onGoToStage: () => void;
  canGoToStage: boolean;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  samples: Sample[];
  scrollRef?: RefObject<HTMLDivElement | null>;
  /** Liggend: afspeelknoppen + tempo (TransportControls variant 'inline') */
  transport?: ReactNode;
}

export function PhoneStudioTopBar({
  orientation,
  onBack,
  onGoToStage,
  canGoToStage,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  samples,
  scrollRef,
  transport,
}: PhoneStudioTopBarProps) {
  const { t } = useTranslation();
  const landscape = orientation === 'landscape';

  return (
    <div
      className={cn(
        'flex items-center gap-1 bg-brand-900 text-white border-b border-brand-800 shrink-0 px-1',
        landscape ? 'h-12 pl-[max(0.25rem,env(safe-area-inset-left))] pr-[max(0.25rem,env(safe-area-inset-right))]' : 'h-[52px]',
      )}
      data-testid="phone-studio-bar"
    >
      <button type="button" onClick={onBack} aria-label={t('studio.backToLocation')} title={t('studio.backToLocation')} className={ICON_BTN}>
        <MapIcon className="w-5 h-5" aria-hidden="true" />
      </button>

      {landscape ? (
        <>
          <h1 className="sr-only">{t('studio.title')}</h1>
          <div className="w-px h-7 bg-brand-700 mx-0.5" aria-hidden="true" />
          {transport}
          <div className="flex-1 min-w-0 flex justify-center overflow-hidden">
            <ClassSessionBadge variant="dark" />
          </div>
        </>
      ) : (
        <h1 className="type-title text-white flex-1 min-w-0 truncate pl-1">{t('studio.title')}</h1>
      )}

      <button type="button" onClick={onUndo} disabled={!canUndo} aria-label={t('studio.undo')} title={t('studio.undo')} className={ICON_BTN}>
        <Undo2 className="w-5 h-5" aria-hidden="true" />
      </button>
      <button type="button" onClick={onRedo} disabled={!canRedo} aria-label={t('studio.redo')} title={t('studio.redo')} className={ICON_BTN}>
        <Redo2 className="w-5 h-5" aria-hidden="true" />
      </button>
      <PhoneTimelineMenu samples={samples} scrollRef={scrollRef} />

      <button
        type="button"
        onClick={onGoToStage}
        disabled={!canGoToStage}
        aria-label={t('studio.toStage')}
        className="ml-1 h-11 shrink-0 px-3 rounded-xl bg-accent-400 hover:bg-accent-500 active:bg-accent-600 text-accent-900 text-sm font-extrabold whitespace-nowrap transition-colors disabled:bg-brand-700 disabled:text-brand-400"
      >
        {landscape ? t('studio.toStage') : t('mobile.studio.toStageShort')}
      </button>
    </div>
  );
}
