/**
 * SequencerTrimModal — trim per spoor (één trim voor alle stappen).
 *
 * Hergebruikt de Waveform-component en waveform-utils; de audio komt uit
 * de eigen engine-buffers (niet uit AudioService). Preview speelt de
 * getrimde regio via de engine.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, RotateCcw, Square, X } from 'lucide-react';
import { Button, Modal } from '../ui';
import { Waveform } from '../studio/Waveform';
import type { Sample } from '../../types';
import type { SequencerTrack } from '../../types/sequencer';
import type { WaveformData } from '../../utils/waveform';
import { createWaveformData } from '../../utils/waveform';
import { MIN_TRIM_DURATION_SECONDS } from '../../constants/config';
import { useSequencerStore } from '../../stores/sequencerStore';
import { sequencerEngine } from '../../services/SequencerEngine';
import { stepSpanCells } from '../../utils/sequencer';
import { usePhoneLayout } from '../../hooks/usePhoneLayout';
import { useModalBehavior } from '../../hooks/useModalBehavior';
import PhoneScreen from '../ui/PhoneScreen';

interface SequencerTrimModalProps {
  isOpen: boolean;
  track: SequencerTrack;
  sample: Sample;
  onClose: () => void;
}

export default function SequencerTrimModal({
  isOpen,
  track,
  sample,
  onClose,
}: SequencerTrimModalProps) {
  const { t } = useTranslation();
  const setTrackTrim = useSequencerStore((s) => s.setTrackTrim);
  const bpm = useSequencerStore(
    (s) => s.sequences.find((seq) => seq.id === s.activeSequenceId)?.bpm ?? 120
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const [waveform, setWaveform] = useState<WaveformData | null>(null);
  const [containerWidth, setContainerWidth] = useState(300);
  const [trimStart, setTrimStart] = useState(track.trimStart ?? 0);
  const [trimEnd, setTrimEnd] = useState(track.trimEnd ?? sample.duration);
  const [dragging, setDragging] = useState<'start' | 'end' | null>(null);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const previewTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Telefoon: volledig scherm i.p.v. zwevend venster (mobiele indeling, voorstel 8)
  const phone = usePhoneLayout();

  // Golfvorm laden (buffer zo nodig eerst binnenhalen via de engine)
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    setTrimStart(track.trimStart ?? 0);
    setTrimEnd(track.trimEnd ?? sample.duration);

    const buildWaveform = () => {
      const audioBuffer = sequencerEngine.getAudioBuffer(sample.id);
      if (audioBuffer && !cancelled) {
        setWaveform(createWaveformData(audioBuffer));
        return true;
      }
      return false;
    };

    if (!buildWaveform()) {
      void sequencerEngine.ensureBuffer(sample).then(() => {
        if (!cancelled) buildWaveform();
      });
    }

    return () => {
      cancelled = true;
      sequencerEngine.stopPreview();
      if (previewTimer.current) clearTimeout(previewTimer.current);
    };
  }, [isOpen, sample, track.trimStart, track.trimEnd]);

  // Containerbreedte volgen
  useEffect(() => {
    if (!isOpen || !containerRef.current) return;
    const updateWidth = () => {
      if (containerRef.current) setContainerWidth(containerRef.current.clientWidth);
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [isOpen, waveform, phone]);

  const handleTrimChange = useCallback(
    (newStart: number, newEnd: number) => {
      if (newEnd - newStart < MIN_TRIM_DURATION_SECONDS) return;
      setTrimStart(
        Math.max(0, Math.min(newStart, sample.duration - MIN_TRIM_DURATION_SECONDS))
      );
      setTrimEnd(
        Math.max(MIN_TRIM_DURATION_SECONDS, Math.min(newEnd, sample.duration))
      );
    },
    [sample.duration]
  );

  // --- Handvat-drag (pointer events) ---

  const handlePointerDown = useCallback(
    (handle: 'start' | 'end') => (e: React.PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragging(handle);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    []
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
    [dragging, waveform, trimStart, trimEnd, handleTrimChange]
  );

  const handlePointerUp = useCallback(() => setDragging(null), []);

  // --- Preview van de getrimde regio ---

  const handlePreview = useCallback(() => {
    if (isPreviewing) {
      sequencerEngine.stopPreview();
      setIsPreviewing(false);
      if (previewTimer.current) clearTimeout(previewTimer.current);
      return;
    }
    const duration = trimEnd - trimStart;
    void sequencerEngine.previewSample(sample, trimStart, duration);
    setIsPreviewing(true);
    previewTimer.current = setTimeout(
      () => setIsPreviewing(false),
      (duration + 0.1) * 1000
    );
  }, [isPreviewing, sample, trimStart, trimEnd]);

  const handleApply = useCallback(() => {
    sequencerEngine.stopPreview();
    setTrackTrim(track.id, trimStart, trimEnd);
    onClose();
  }, [setTrackTrim, track.id, trimStart, trimEnd, onClose]);

  const handleClose = useCallback(() => {
    sequencerEngine.stopPreview();
    onClose();
  }, [onClose]);

  // Dialog-gedrag voor het telefoonscherm (de gewone Modal regelt dit zelf)
  const phoneDialogRef = useModalBehavior(handleClose, { isOpen: isOpen && !!phone });

  const trimDuration = trimEnd - trimStart;
  const startPercent = waveform ? (trimStart / waveform.duration) * 100 : 0;
  const endPercent = waveform ? (trimEnd / waveform.duration) * 100 : 100;

  // Telefoon: grepen van 44px breed (tikdoel)
  const handleWidth = phone ? 44 : 24;
  const waveformBlock = (height: number) => (
    <div
      ref={containerRef}
      className="relative bg-neutral-100 rounded-xl touch-none"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {waveform ? (
        <>
          <div className="p-2">
            <Waveform
              data={waveform}
              color={sample.color}
              width={Math.max(50, containerWidth - 16)}
              height={height}
              trimRegion={[trimStart, trimEnd]}
            />
          </div>
          {([['start', startPercent], ['end', endPercent]] as const).map(([handle, percent]) => (
            <div
              key={handle}
              className="absolute top-0 bottom-0 cursor-ew-resize flex items-center justify-center"
              style={{
                width: handleWidth,
                left: `clamp(0px, calc(${percent}% - ${handleWidth / 2}px), calc(100% - ${handleWidth}px))`,
              }}
              onPointerDown={handlePointerDown(handle)}
            >
              <div className="w-1.5 h-12 bg-accent-500 rounded-full shadow-md" />
            </div>
          ))}
        </>
      ) : (
        <div className="flex items-center justify-center" style={{ height: height + 16 }}>
          <span className="text-sm text-text-muted">{t('common.loading')}</span>
        </div>
      )}
    </div>
  );

  const timeDisplay = (
    <div className="flex justify-between items-center mt-3 mb-5 text-xs">
      <span className="text-text-muted font-mono">{trimStart.toFixed(2)}s</span>
      <span className="font-semibold text-text-main bg-neutral-100 px-2 py-0.5 rounded">
        {trimDuration.toFixed(2)}s ·{' '}
        {t('sequencer.trim.cells', { cells: stepSpanCells(trimDuration, bpm) })}
      </span>
      <span className="text-text-muted font-mono">{trimEnd.toFixed(2)}s</span>
    </div>
  );

  const actions = (
    <>
      <Button variant="secondary" size="sm" onClick={handlePreview} className={phone ? 'min-h-11' : undefined}>
        {isPreviewing ? (
          <Square className="w-4 h-4 mr-1.5" aria-hidden />
        ) : (
          <Play className="w-4 h-4 mr-1.5" aria-hidden />
        )}
        {t('sequencer.preview')}
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => {
          setTrimStart(0);
          setTrimEnd(sample.duration);
        }}
        className="!text-text-muted hover:!bg-neutral-100"
        aria-label={t('common.retry')}
      >
        <RotateCcw className="w-4 h-4" aria-hidden />
      </Button>
      <div className="flex-1" />
      <Button variant="secondary" size="sm" onClick={handleClose} className={phone ? 'min-h-11' : undefined}>
        {t('common.cancel')}
      </Button>
      <Button variant="primary" size="sm" onClick={handleApply} className={phone ? 'min-h-11' : undefined}>
        {t('sequencer.trim.save')}
      </Button>
    </>
  );

  // --- Telefoon: volledig scherm, knoppen vast onderaan ---
  if (phone && isOpen) {
    const isLandscape = phone === 'landscape';
    return (
      <PhoneScreen
        dialogRef={phoneDialogRef}
        labelledBy="seq-trim-title"
        header={
          <>
            <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: sample.color }} aria-hidden />
            <h2 id="seq-trim-title" className="text-base font-extrabold text-text-main shrink-0">
              {t('sequencer.trim.title')}
            </h2>
            <span className="text-sm text-text-muted truncate min-w-0">· {t(sample.name)}</span>
            <button
              type="button"
              onClick={handleClose}
              aria-label={t('common.close')}
              className="ml-auto w-11 h-11 shrink-0 flex items-center justify-center rounded-full text-text-muted hover:bg-neutral-200"
            >
              <X size={20} aria-hidden />
            </button>
          </>
        }
        footer={actions}
      >
        <div className={isLandscape ? 'h-full flex flex-col justify-center px-4 py-2' : 'px-4 py-4'}>
          <p className="text-xs text-text-muted mb-2">{t('sequencer.trim.hint')}</p>
          {waveformBlock(isLandscape ? 150 : 200)}
          {timeDisplay}
        </div>
      </PhoneScreen>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={t('sequencer.trim.title')} size="lg">
      <p className="text-xs text-text-muted mb-3">{t('sequencer.trim.hint')}</p>

      {/* Golfvorm met handvatten */}
      {waveformBlock(100)}

      {/* Tijd + vakjes-indicatie */}
      {timeDisplay}

      {/* Acties */}
      <div className="flex items-center gap-2">{actions}</div>
    </Modal>
  );
}
