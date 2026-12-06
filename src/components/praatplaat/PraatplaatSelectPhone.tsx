/**
 * PraatplaatSelectPhone — plek kiezen op de praatplaat, op een telefoon
 * (mobiel voorstel 3).
 *
 * De plaat vult het scherm. Staand: één regel uitleg bovenin, vegen (Scene
 * pan) of "Hele plaat"; "Ga verder" verschijnt pas na een keuze, onderaan op
 * duimhoogte. Liggend: plaat links op volle hoogte, uitleg en knop in een
 * smalle kolom rechts.
 * Alleen onClick (geen onTouchStart): een veeg mag geen plek kiezen. De klik
 * rekent t.o.v. het kader zelf, dus de 0-1-positie klopt ook als je hebt
 * geschoven of uitgezoomd. Positielogica staat in PraatplaatSelectScreen.
 */

import type { CSSProperties, KeyboardEvent, MouseEvent, Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Check, MapPin } from 'lucide-react';
import { Scene } from '../ui/Scene';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

interface PraatplaatSelectPhoneProps {
  layout: 'portrait' | 'landscape';
  name: string;
  imageUrl: string;
  /** Verhouding van het beeld zelf (breedte / hoogte) */
  ratio: number;
  onImageRatio: (ratio: number) => void;
  /** Gekozen plek (0-1), of nog niets */
  selectedPos: { x: number; y: number } | null;
  frameRef: Ref<HTMLDivElement>;
  onImageClick: (e: MouseEvent<HTMLDivElement>) => void;
  onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => void;
  onBack: () => void;
  onConfirm: () => void;
}

export function PraatplaatSelectPhone({
  layout, name, imageUrl, ratio, onImageRatio, selectedPos, frameRef, onImageClick, onKeyDown, onBack, onConfirm,
}: PraatplaatSelectPhoneProps) {
  const { t } = useTranslation();
  const isPortrait = layout === 'portrait';
  const hasSelection = selectedPos !== null;

  const confirmButton = hasSelection && (
    <Button
      variant="primary"
      size="lg"
      onClick={onConfirm}
      className={cn('w-full shadow-xl', !isPortrait && '!text-base !px-3 !min-h-[48px]')}
    >
      <Check className="w-5 h-5 mr-2 shrink-0" />
      {t('praatplaat.select.confirm')}
    </Button>
  );

  const overlay = (
    <>
      <div className="absolute top-3 inset-x-3 z-20 flex items-center gap-2 pointer-events-none">
        <button
          type="button"
          onClick={onBack}
          aria-label={t('common.back')}
          className="pointer-events-auto shrink-0 flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] px-3 rounded-xl bg-white text-text-main text-sm font-semibold shadow-lg active:scale-95 transition-transform"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden />
          {!isPortrait && <span>{t('common.back')}</span>}
        </button>
        {isPortrait && (
          <p className="min-w-0 truncate text-sm font-bold text-white bg-black/60 backdrop-blur-sm px-3 py-2 rounded-full">
            {t('mobile.praatplaat.instructionShort')}
          </p>
        )}
      </div>
      {isPortrait && confirmButton && (
        <div className="absolute inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30">
          {confirmButton}
        </div>
      )}
    </>
  );

  return (
    <div
      className={cn('relative h-dvh bg-brand-900 flex overflow-hidden', isPortrait ? 'flex-col' : 'flex-row')}
      // Staand: "Hele plaat" en de positiebalk schuiven boven "Ga verder"
      style={isPortrait && hasSelection ? ({ '--scene-controls-bottom': 'calc(max(1rem, env(safe-area-inset-bottom)) + 64px)' } as CSSProperties) : undefined}
    >
      <Scene
        pan
        panStart={0.5}
        ratio={ratio}
        overlay={overlay}
        frameRef={frameRef}
        frameClassName="cursor-crosshair select-none"
        frameProps={{
          onClick: onImageClick,
          onKeyDown,
          role: 'button',
          tabIndex: 0,
          'aria-label': t('praatplaat.select.imageAria'),
        }}
      >
        <img
          src={imageUrl}
          alt={name}
          onLoad={(e) => {
            const img = e.currentTarget;
            if (img.naturalWidth > 0 && img.naturalHeight > 0) onImageRatio(img.naturalWidth / img.naturalHeight);
          }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          draggable={false}
        />

        {/* Geselecteerde positie marker */}
        {selectedPos && (
          <div
            className="absolute -translate-x-1/2 -translate-y-full pointer-events-none"
            style={{
              left: `${selectedPos.x * 100}%`,
              top: `${selectedPos.y * 100}%`,
            }}
          >
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-accent-500 border-3 border-white shadow-lg flex items-center justify-center animate-bounce">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-accent-500 -mt-0.5" />
            </div>
          </div>
        )}
      </Scene>

      {!isPortrait && (
        <div className="shrink-0 w-[150px] flex flex-col gap-3 py-3 pl-2 pr-[max(0.75rem,env(safe-area-inset-right))] min-h-0">
          <h1 className="text-base font-extrabold leading-tight text-text-inverse line-clamp-2">
            {name}
          </h1>
          <p className="text-sm leading-snug text-white/85">
            {t('praatplaat.select.instruction')}
          </p>
          {hasSelection && (
            <p className="text-xs leading-snug text-white/60">
              {t('mobile.praatplaat.chosen')}
            </p>
          )}
          <div className="mt-auto">{confirmButton}</div>
        </div>
      )}
    </div>
  );
}
