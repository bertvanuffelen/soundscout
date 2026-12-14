/**
 * EffectsModalPhone — "Vervormen" als volledig telefoonscherm (mobiele
 * indeling, voorstel 8). Staand: alles onder elkaar, scrollend. Liggend: twee
 * kolommen met compacte schuifrijen, zodat alles zonder scrollen past op
 * 844×390. Knoppen staan vast in de voet.
 *
 * Alle staat, handlers en schuif-instellingen komen uit EffectsModal (één
 * bron); dit bestand is alleen de telefoonindeling.
 */

import type { PointerEvent as ReactPointerEvent, ReactNode, Ref, RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Play, Square, RotateCcw, Rewind, Trash2 } from 'lucide-react';
import { Waveform } from './Waveform';
import { SampleIcon } from '../../utils/iconMap';
import { cn } from '../../utils/cn';
import { CLIP_SPEEDS, type Sample, type ClipSpeed } from '../../types';
import type { WaveformData } from '../../utils/waveform';
import PhoneScreen from '../ui/PhoneScreen';
import type { SliderRowProps } from './EffectsModal';

/** Zelfde schuif-stijl als in EffectsModal */
const RANGE_CLASS = `
  w-full h-1.5 rounded-full appearance-none cursor-pointer
  bg-neutral-200 accent-accent-500
  [&::-webkit-slider-thumb]:appearance-none
  [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent-500
  [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:cursor-pointer
`;

/**
 * Compacte schuifrij voor de liggende telefoon: naam, schuif en waarde op één
 * regel (≈44px hoog), zodat alles zonder scrollen past op 844×390.
 */
function CompactSliderRow({
  label, value, display, min, max, step, neutral = 0, showNeutralMark = false, onChange,
}: SliderRowProps) {
  const neutralPercent = ((neutral - min) / (max - min)) * 100;
  return (
    <div className="flex items-center gap-2 min-h-11">
      <span className="text-xs font-semibold text-text-main w-20 shrink-0 truncate">{label}</span>
      <div className="relative flex-1 flex items-center h-11">
        {showNeutralMark && (
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-3 w-0.5 -translate-x-1/2 rounded bg-neutral-400 pointer-events-none"
            style={{ left: `${neutralPercent}%` }}
          />
        )}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          onDoubleClick={() => onChange(neutral)}
          aria-label={label}
          aria-valuetext={display}
          className={cn(RANGE_CLASS, 'relative')}
        />
      </div>
      <span className="text-xs text-text-muted tabular-nums w-16 shrink-0 text-right truncate">{display}</span>
    </div>
  );
}

export type VervormenSliders = Record<'pitch' | 'reverb' | 'fadeIn' | 'fadeOut' | 'echo' | 'filter', SliderRowProps>;

interface EffectsModalPhoneProps {
  layout: 'portrait' | 'landscape';
  dialogRef: Ref<HTMLDivElement>;
  containerRef: RefObject<HTMLDivElement | null>;
  playheadLineRef: RefObject<HTMLDivElement | null>;
  sample: Sample;
  waveform: WaveformData | null;
  containerWidth: number;
  trimStart: number;
  trimEnd: number;
  fadeInSource: number;
  fadeOutSource: number;
  fadeInPercent: number;
  fadeOutPercent: number;
  reversed: boolean;
  speed: ClipSpeed;
  speedLabels: Record<ClipSpeed, string>;
  /** "4,0 s" — lengte zoals gehoord */
  durationText: string;
  sliders: VervormenSliders;
  /** De gewone schuifrij van EffectsModal (staand) */
  renderSlider: (props: SliderRowProps) => ReactNode;
  isPlaying: boolean;
  hasChanges: boolean;
  applyLabel?: string;
  deleteLabel?: string;
  onHandlePointerDown: (handle: 'fadeIn' | 'fadeOut') => (e: ReactPointerEvent) => void;
  onPointerMove: (e: ReactPointerEvent) => void;
  onPointerUp: () => void;
  onSpeedChange: (speed: ClipSpeed) => void;
  onToggleReverse: () => void;
  onPreview: () => void;
  onReset: () => void;
  onClose: () => void;
  onApply: () => void;
  onDelete?: () => void;
}

export function EffectsModalPhone({
  layout, dialogRef, containerRef, playheadLineRef, sample, waveform, containerWidth,
  trimStart, trimEnd, fadeInSource, fadeOutSource, fadeInPercent, fadeOutPercent, reversed,
  speed: currentSpeed, speedLabels, durationText, sliders, renderSlider, isPlaying, hasChanges,
  applyLabel, deleteLabel, onHandlePointerDown, onPointerMove, onPointerUp, onSpeedChange,
  onToggleReverse, onPreview, onReset, onClose, onApply, onDelete,
}: EffectsModalPhoneProps) {
  const { t } = useTranslation();
  const isLandscape = layout === 'landscape';

  const renderWaveform = (height: number) => (
    <div
      ref={containerRef}
      className="relative bg-neutral-100 rounded-xl touch-none"
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      {waveform ? (
        <>
          <div className="p-2">
            <div className="relative">
              <Waveform
                data={waveform}
                color={sample.color}
                width={Math.max(0, containerWidth - 16)}
                height={height}
                trimRegion={[trimStart, trimEnd]}
                fadeRegion={{ fadeIn: fadeInSource, fadeOut: fadeOutSource }}
                reversed={reversed}
              />
              {/* Afspeellijn van het voorbeeld: per frame verplaatst (usePreviewPlayhead) */}
              <div
                ref={playheadLineRef}
                className="hidden absolute top-0 bottom-0 w-0.5 -translate-x-1/2 bg-error-500 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Fade-in-handvat */}
          <div
            className="absolute top-0 bottom-0 w-11 cursor-ew-resize flex items-center justify-center"
            style={{ left: `clamp(0px, calc(${fadeInPercent}% - 22px), calc(100% - 44px))` }}
            onPointerDown={onHandlePointerDown('fadeIn')}
            aria-hidden="true"
          >
            <div className="w-1.5 h-12 bg-accent-500 rounded-full shadow-md" />
          </div>

          {/* Fade-out-handvat */}
          <div
            className="absolute top-0 bottom-0 w-11 cursor-ew-resize flex items-center justify-center"
            style={{ left: `clamp(0px, calc(${fadeOutPercent}% - 22px), calc(100% - 44px))` }}
            onPointerDown={onHandlePointerDown('fadeOut')}
            aria-hidden="true"
          >
            <div className="w-1.5 h-12 bg-accent-500 rounded-full shadow-md" />
          </div>
        </>
      ) : (
        <div className="flex items-center justify-center" style={{ height: height + 16 }}>
          <span className="text-sm text-text-muted">{t('common.loading')}</span>
        </div>
      )}
    </div>
  );

  const speedButtons = CLIP_SPEEDS.map((speed) => (
    <button
      key={speed}
      type="button"
      onClick={() => onSpeedChange(speed)}
      aria-pressed={currentSpeed === speed}
      aria-label={t('vervormen.speedOption', { label: speedLabels[speed] })}
      className={cn(
        'flex-1 h-11 rounded-lg text-sm font-extrabold border transition-colors',
        currentSpeed === speed
          ? 'bg-accent-400 border-accent-400 text-accent-900'
          : 'bg-bg-surface border-neutral-300 text-text-muted hover:bg-neutral-50',
      )}
    >
      {speedLabels[speed]}
    </button>
  ));

  const reverseButton = (
    <button
      type="button"
      onClick={onToggleReverse}
      aria-pressed={reversed}
      className={cn(
        'w-full h-11 rounded-lg text-sm font-extrabold border inline-flex items-center justify-center gap-2 transition-colors',
        reversed
          ? 'bg-accent-400 border-accent-400 text-accent-900'
          : 'bg-bg-surface border-neutral-300 text-text-muted hover:bg-neutral-50',
      )}
    >
      <Rewind size={16} aria-hidden="true" />
      {t('vervormen.reverse')}
    </button>
  );

  const resetAllButton = (
    <button
      type="button"
      onClick={onReset}
      aria-label={t('vervormen.resetAll')}
      title={t('vervormen.resetAll')}
      className="w-11 h-11 shrink-0 flex items-center justify-center text-text-muted hover:bg-neutral-200 rounded-lg transition-colors"
    >
      <RotateCcw size={16} />
    </button>
  );

  return (
    <PhoneScreen
      dialogRef={dialogRef}
      labelledBy="vervormen-title"
      header={
        <>
          <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: sample.color }} />
          <SampleIcon name={sample.icon} size={18} className="text-text-main shrink-0" />
          <h2 id="vervormen-title" className="text-base font-extrabold text-text-main shrink-0">
            {t('vervormen.title')}
          </h2>
          <span className="text-sm text-text-muted truncate min-w-0" data-testid="vervormen-duration">
            · {t(sample.name)} · {durationText}
          </span>
          {/* Staand: "alles terugzetten" in de kop, dan past de voet op 360px */}
          {!isLandscape && <div className="ml-auto">{resetAllButton}</div>}
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              data-testid="effect-sound-delete"
              aria-label={deleteLabel}
              title={deleteLabel}
              className={cn('w-11 h-11 shrink-0 flex items-center justify-center text-error-600', isLandscape && 'ml-auto', 'hover:bg-error-50 rounded-lg transition-colors')}
            >
              <Trash2 size={18} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t('vervormen.close')}
            title={t('vervormen.close')}
            className={cn('w-11 h-11 shrink-0 flex items-center justify-center rounded-full text-text-muted hover:bg-neutral-200 transition-colors', isLandscape && !onDelete && 'ml-auto')}
          >
            <X size={20} />
          </button>
        </>
      }
      bodyClassName={isLandscape ? 'grid grid-cols-2 overflow-hidden' : undefined}
      footer={
        <>
          <button
            type="button"
            onClick={onPreview}
            aria-pressed={isPlaying}
            className={cn(
              'flex items-center justify-center gap-1.5 px-3 h-11 rounded-lg transition-colors',
              isPlaying
                ? 'bg-error-100 text-error-600 hover:bg-error-200'
                : 'bg-bg-surface border border-neutral-300 hover:bg-neutral-50 text-text-main',
            )}
          >
            {isPlaying ? <Square size={16} /> : <Play size={16} />}
            <span className="text-sm font-semibold">{t('studio.effectsModal.preview')}</span>
          </button>
          {isLandscape && resetAllButton}
          <div className="flex-1" />
          <button
            type="button"
            onClick={onClose}
            className="px-3 h-11 text-sm text-text-muted hover:bg-neutral-200 rounded-lg transition-colors"
          >
            {t('studio.effectsModal.cancel')}
          </button>
          <button
            type="button"
            onClick={onApply}
            disabled={!hasChanges}
            className="px-4 h-11 text-sm font-semibold text-text-main bg-accent-400 hover:bg-accent-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
          >
            {applyLabel ?? t('studio.effectsModal.apply')}
          </button>
        </>
      }
    >
      {isLandscape ? (
        <>
          {/* Links: golf (met fade-randen) en de fades */}
          <div className="min-h-0 overflow-y-auto px-3 py-2 border-r border-border-subtle space-y-1">
            {renderWaveform(96)}
            <CompactSliderRow {...sliders.fadeIn} />
            <CompactSliderRow {...sliders.fadeOut} />
          </div>
          {/* Rechts: klank en vervormen */}
          <div className="min-h-0 overflow-y-auto px-3 py-2 space-y-1">
            <CompactSliderRow {...sliders.pitch} />
            <CompactSliderRow {...sliders.reverb} />
            <CompactSliderRow {...sliders.echo} />
            <CompactSliderRow {...sliders.filter} />
            <div className="flex items-center gap-1" role="group" aria-labelledby="vervormen-speed-label">
              <span id="vervormen-speed-label" className="sr-only">{t('vervormen.speed')}</span>
              {speedButtons}
              <div className="w-28 shrink-0 ml-1">{reverseButton}</div>
            </div>
          </div>
        </>
      ) : (
        <div className="px-4 py-3 space-y-4">
          {renderWaveform(110)}
          <p className="text-xs text-text-muted -mt-2">{t('mobile.fx.fadeHint')}</p>
          {renderSlider(sliders.pitch)}
          {renderSlider(sliders.reverb)}
          {renderSlider(sliders.fadeIn)}
          {renderSlider(sliders.fadeOut)}
          <div role="group" aria-labelledby="vervormen-speed-label">
            <span id="vervormen-speed-label" className="text-xs font-semibold text-text-main">
              {t('vervormen.speed')}
            </span>
            <div className="flex gap-1.5 mt-1">{speedButtons}</div>
          </div>
          {reverseButton}
          {renderSlider(sliders.echo)}
          {renderSlider(sliders.filter)}
        </div>
      )}
    </PhoneScreen>
  );
}
