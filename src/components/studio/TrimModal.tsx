/**
 * TrimModal - Modal for trimming audio clips
 *
 * Features:
 * - Waveform visualization with trim handles
 * - Drag handles to adjust trim start/end
 * - Preview playback of trimmed region
 * - Apply/Cancel/Reset actions
 *
 * V2 Fase 4: trimwaarden blijven in BRON-seconden staan (de golfvorm-as),
 * maar de getoonde tijden zijn zoals je ze HOORT (na snelheid en, bij loops,
 * tempo). Staat "achterstevoren" aan, dan zie (en knip) je het omgekeerde
 * geluid — de motor rekent trimStart vanaf het begin van het omgekeerde geluid.
 */

import { memo, useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Play, Square, RotateCcw } from 'lucide-react';
import { Waveform } from './Waveform';
import { audioService } from '../../services/AudioService';
import type { Clip, Sample } from '../../types';
import { getClipLengthFactor } from '../../utils/audio';
import { resolveSampleKind } from '../../utils/sampleKinds';
import { toVervormenValues } from '../../utils/clipEffectsUi';
import type { WaveformData } from '../../utils/waveform';
import { MIN_TRIM_DURATION_SECONDS } from '../../constants/config';
import { SampleIcon } from '../../utils/iconMap';
import { useModalBehavior } from '../../hooks/useModalBehavior';
import { usePreviewPlayhead } from '../../hooks/usePreviewPlayhead';
import { usePhoneLayout } from '../../hooks/usePhoneLayout';
import PhoneScreen from '../ui/PhoneScreen';

interface TrimModalProps {
  clip: Clip;
  sample: Sample;
  /** Tempo van de compositie (lengte zoals gehoord, voorbeeld als de export) */
  bpm: number;
  isOpen: boolean;
  onClose: () => void;
  onApply: (trimStart: number, trimEnd: number) => void;
}

export const TrimModal = memo(function TrimModal({
  clip,
  sample,
  bpm,
  isOpen,
  onClose,
  onApply,
}: TrimModalProps) {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  // Telefoon: volledig scherm i.p.v. zwevend venster (mobiele indeling, voorstel 8)
  const phone = usePhoneLayout();

  // Waveform data
  const [waveform, setWaveform] = useState<WaveformData | null>(null);

  // Trim state
  const [trimStart, setTrimStart] = useState(clip.trimStart ?? 0);
  const [trimEnd, setTrimEnd] = useState(clip.trimEnd ?? sample.duration);

  // Playback state
  const [isPlaying, setIsPlaying] = useState(false);
  // V2 Fase 1: de afspeellijn loopt via de gedeelde frame-lus, direct in de DOM.
  const handlePreviewFinished = useCallback(() => setIsPlaying(false), []);
  const {
    lineRef: playheadLineRef,
    start: startPlayhead,
    stop: stopPlayhead,
  } = usePreviewPlayhead(handlePreviewFinished);

  // Drag state
  const [dragging, setDragging] = useState<'start' | 'end' | null>(null);

  // Container width for waveform
  const [containerWidth, setContainerWidth] = useState(300);

  // Load waveform and reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      const waveformData = audioService.getWaveform(sample.id);
      setWaveform(waveformData);
      setTrimStart(clip.trimStart ?? 0);
      setTrimEnd(clip.trimEnd ?? sample.duration);
      setIsPlaying(false);
      stopPlayhead();
    }

    return () => {
      // Cleanup on close
      stopPlayhead();
      audioService.stopPreviewWithEffects();
    };
  }, [isOpen, sample.id, clip.trimStart, clip.trimEnd, sample.duration, stopPlayhead]);

  // Update container width on resize
  useEffect(() => {
    if (!isOpen || !containerRef.current) return;

    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [isOpen, phone, waveform]);

  // Handle trim value changes
  const handleTrimChange = useCallback(
    (newStart: number, newEnd: number) => {
      // Enforce minimum duration
      if (newEnd - newStart < MIN_TRIM_DURATION_SECONDS) return;

      // Clamp to valid range
      const clampedStart = Math.max(0, Math.min(newStart, sample.duration - MIN_TRIM_DURATION_SECONDS));
      const clampedEnd = Math.max(MIN_TRIM_DURATION_SECONDS, Math.min(newEnd, sample.duration));

      setTrimStart(clampedStart);
      setTrimEnd(clampedEnd);
    },
    [sample.duration],
  );

  // Hoe veel langer/korter de clip klinkt dan de bron (snelheid + tempo)
  const lengthFactor = getClipLengthFactor(clip, sample, bpm);
  const reversed = clip.effects?.reverse === true;

  // Preview playback — met de effecten van de clip, dus zoals de export
  const handlePreview = useCallback(() => {
    if (isPlaying) {
      // Stop playback
      audioService.stopPreviewWithEffects();
      setIsPlaying(false);
      stopPlayhead();
      return;
    }

    // Start playback
    setIsPlaying(true);

    const duration = trimEnd - trimStart;
    const fx = toVervormenValues(clip.effects);
    void audioService.playSampleWithEffects(sample.id, trimStart, duration, fx, {
      bpm,
      kind: resolveSampleKind(sample),
    });
    // Lijn in gehoorde seconden; ×lengtefactor houdt de verhouding op de as gelijk
    const total = (waveform?.duration ?? sample.duration) * lengthFactor;
    startPlayhead(trimStart * lengthFactor, duration * lengthFactor, total);
  }, [isPlaying, sample, clip.effects, bpm, trimStart, trimEnd, waveform, lengthFactor, startPlayhead, stopPlayhead]);

  // Reset to original
  const handleReset = useCallback(() => {
    setTrimStart(0);
    setTrimEnd(sample.duration);
  }, [sample.duration]);

  // Apply and close
  const handleApply = useCallback(() => {
    // Stop any playback
    audioService.stopPreviewWithEffects();
    stopPlayhead();

    onApply(trimStart, trimEnd);
    onClose();
  }, [trimStart, trimEnd, onApply, onClose, stopPlayhead]);

  // Handle pointer events for drag handles
  const handlePointerDown = useCallback(
    (handle: 'start' | 'end') => (e: React.PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragging(handle);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging || !containerRef.current || !waveform) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const time = (x / rect.width) * waveform.duration;

      if (dragging === 'start') {
        handleTrimChange(time, trimEnd);
      } else {
        handleTrimChange(trimStart, time);
      }
    },
    [dragging, waveform, trimStart, trimEnd, handleTrimChange],
  );

  const handlePointerUp = useCallback(() => {
    setDragging(null);
  }, []);

  // Handle close with cleanup
  const handleClose = useCallback(() => {
    audioService.stopPreviewWithEffects();
    stopPlayhead();
    onClose();
  }, [onClose, stopPlayhead]);

  // Gedeeld dialog-gedrag: Escape sluit (annuleert), focus trap, scroll-lock
  const modalRef = useModalBehavior(handleClose, { isOpen });

  if (!isOpen) return null;

  const trimDuration = trimEnd - trimStart;
  const startPercent = waveform ? (trimStart / waveform.duration) * 100 : 0;
  const endPercent = waveform ? (trimEnd / waveform.duration) * 100 : 100;

  // Telefoon: grepen van 44px breed (tikdoel), anders de vertrouwde 24px
  const handleWidth = phone ? 44 : 24;
  const renderWaveform = (height: number) => (
    <div
      ref={containerRef}
      className="relative bg-neutral-100 rounded-xl touch-none"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {waveform ? (
        <>
          {/* Waveform visualization */}
          <div className="p-2">
            <div className="relative">
              <Waveform
                data={waveform}
                color={sample.color}
                width={containerWidth - 16}
                height={height}
                trimRegion={[trimStart, trimEnd]}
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

          {/* Left trim handle */}
          <div
            className="absolute top-0 bottom-0 cursor-ew-resize flex items-center justify-center"
            style={{
              width: handleWidth,
              left: `clamp(0px, calc(${startPercent}% - ${handleWidth / 2}px), calc(100% - ${handleWidth}px))`,
            }}
            onPointerDown={handlePointerDown('start')}
          >
            <div className="w-1.5 h-12 bg-accent-500 rounded-full shadow-md" />
          </div>

          {/* Right trim handle */}
          <div
            className="absolute top-0 bottom-0 cursor-ew-resize flex items-center justify-center"
            style={{
              width: handleWidth,
              left: `clamp(0px, calc(${endPercent}% - ${handleWidth / 2}px), calc(100% - ${handleWidth}px))`,
            }}
            onPointerDown={handlePointerDown('end')}
          >
            <div className="w-1.5 h-12 bg-accent-500 rounded-full shadow-md" />
          </div>
        </>
      ) : (
        <div className="flex items-center justify-center" style={{ height: height + 16 }}>
          <span className="text-sm text-neutral-400">{t('common.loading')}</span>
        </div>
      )}
    </div>
  );

  const timeDisplay = (
    <div className="flex justify-between mt-3 text-xs">
      <span className="text-neutral-500 font-mono">
        {(trimStart * lengthFactor).toFixed(2)}s
      </span>
      <span className="font-semibold text-neutral-700 bg-neutral-100 px-2 py-0.5 rounded" data-testid="trim-duration">
        {(trimDuration * lengthFactor).toFixed(2)}s
      </span>
      <span className="text-neutral-500 font-mono">
        {(trimEnd * lengthFactor).toFixed(2)}s
      </span>
    </div>
  );

  const previewButton = (
    <button
      onClick={handlePreview}
      className={`flex items-center gap-1.5 px-3 rounded-lg transition-colors ${phone ? 'h-11' : 'py-1.5'} ${
        isPlaying
          ? 'bg-error-100 text-error-600 hover:bg-error-200'
          : 'bg-white border border-neutral-300 hover:bg-neutral-50'
      }`}
    >
      {isPlaying ? <Square size={16} /> : <Play size={16} />}
      <span className="text-sm font-semibold">
        {t('studio.trimModal.preview')}
      </span>
    </button>
  );

  const resetButton = (
    <button
      onClick={handleReset}
      className={`text-neutral-500 hover:bg-neutral-200 rounded-lg transition-colors ${phone ? 'w-11 h-11 flex items-center justify-center shrink-0' : 'p-2'}`}
      title={t('studio.trimModal.reset')}
      aria-label={t('studio.trimModal.reset')}
    >
      <RotateCcw size={16} />
    </button>
  );

  const cancelButton = (
    <button
      onClick={handleClose}
      className={`px-4 text-sm text-neutral-600 hover:bg-neutral-200 rounded-lg transition-colors ${phone ? 'h-11' : 'py-1.5'}`}
    >
      {t('studio.trimModal.cancel')}
    </button>
  );

  const applyButton = (
    <button
      onClick={handleApply}
      className={`px-4 text-sm font-semibold text-white bg-accent-500 hover:bg-accent-600 rounded-lg transition-colors ${phone ? 'h-11' : 'py-1.5'}`}
    >
      {t('studio.trimModal.apply')}
    </button>
  );

  const titleBlock = (
    <div className="flex items-center gap-2 min-w-0">
      <div
        className="w-4 h-4 rounded-full shrink-0"
        style={{ backgroundColor: sample.color }}
      />
      <SampleIcon name={sample.icon} size={18} className="text-neutral-600 shrink-0" />
      <h2 id="trim-title" className="text-base font-extrabold text-neutral-900 shrink-0">
        {t('studio.trimModal.title')}
      </h2>
      {phone && <span className="text-sm text-text-muted truncate min-w-0">· {t(sample.name)}</span>}
    </div>
  );

  // --- Telefoon: volledig scherm, golf met grepen bovenaan/links, knoppen vast ---
  if (phone) {
    const isLandscape = phone === 'landscape';
    return (
      <PhoneScreen
        dialogRef={modalRef}
        labelledBy="trim-title"
        header={
          <>
            {titleBlock}
            {/* Staand: terugzetten in de kop, dan past de voet op 360px */}
            {!isLandscape && <div className="ml-auto">{resetButton}</div>}
            <button
              onClick={handleClose}
              aria-label={t('studio.trimModal.cancel')}
              className={`${isLandscape ? 'ml-auto ' : ''}w-11 h-11 shrink-0 flex items-center justify-center hover:bg-neutral-200 rounded-full transition-colors`}
            >
              <X size={20} className="text-neutral-500" />
            </button>
          </>
        }
        footer={
          <>
            {previewButton}
            {isLandscape && resetButton}
            <div className="flex-1" />
            {cancelButton}
            {applyButton}
          </>
        }
      >
        <div className={isLandscape ? 'h-full flex flex-col justify-center px-4 py-2' : 'px-4 py-4'}>
          {renderWaveform(isLandscape ? 170 : 200)}
          {timeDisplay}
        </div>
      </PhoneScreen>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="trim-title"
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 bg-neutral-50">
          {titleBlock}
          <button
            onClick={handleClose}
            className="p-1.5 hover:bg-neutral-200 rounded-full transition-colors"
          >
            <X size={20} className="text-neutral-500" />
          </button>
        </div>

        {/* Waveform with trim handles */}
        <div className="p-4">
          {renderWaveform(100)}

          {/* Time display */}
          {timeDisplay}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between px-4 py-3 bg-neutral-50 border-t border-neutral-200">
          <div className="flex items-center gap-2">
            {previewButton}
            {resetButton}
          </div>

          <div className="flex items-center gap-2">
            {cancelButton}
            {applyButton}
          </div>
        </div>
      </div>
    </div>
  );
});
