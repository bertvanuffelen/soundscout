/**
 * SequencerTrimPhone — "Inkorten" in de sequencer als volledig telefoonscherm
 * (mobiele indeling, voorstel 8). Knoppen vast onderaan, grepen van 44px.
 * Alle staat en handlers komen uit SequencerTrimModal (één bron); dit is
 * alleen de telefoonindeling.
 */

import type { PointerEvent as ReactPointerEvent, RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, RotateCcw, Square, X } from 'lucide-react';
import { Button } from '../../ui';
import { Waveform } from '../../studio/Waveform';
import PhoneScreen from '../../ui/PhoneScreen';
import { useModalBehavior } from '../../../hooks/useModalBehavior';
import type { Sample } from '../../../types';
import type { WaveformData } from '../../../utils/waveform';
import { stepSpanCells } from '../../../utils/sequencer';

/** Telefoon: grepen van 44px breed (tikdoel) */
const HANDLE_WIDTH = 44;

interface SequencerTrimPhoneProps {
  layout: 'portrait' | 'landscape';
  sample: Sample;
  waveform: WaveformData | null;
  containerRef: RefObject<HTMLDivElement | null>;
  containerWidth: number;
  trimStart: number;
  trimEnd: number;
  bpm: number;
  isPreviewing: boolean;
  onPointerDown: (handle: 'start' | 'end') => (e: ReactPointerEvent) => void;
  onPointerMove: (e: ReactPointerEvent) => void;
  onPointerUp: () => void;
  onPreview: () => void;
  onReset: () => void;
  onClose: () => void;
  onApply: () => void;
}

export default function SequencerTrimPhone({
  layout, sample, waveform, containerRef, containerWidth, trimStart, trimEnd, bpm, isPreviewing,
  onPointerDown, onPointerMove, onPointerUp, onPreview, onReset, onClose, onApply,
}: SequencerTrimPhoneProps) {
  const { t } = useTranslation();
  // Dialog-gedrag (de gewone Modal regelt dit zelf)
  const dialogRef = useModalBehavior(onClose, { isOpen: true });
  const isLandscape = layout === 'landscape';
  const height = isLandscape ? 150 : 200;
  const trimDuration = trimEnd - trimStart;
  const startPercent = waveform ? (trimStart / waveform.duration) * 100 : 0;
  const endPercent = waveform ? (trimEnd / waveform.duration) * 100 : 100;

  return (
    <PhoneScreen
      dialogRef={dialogRef}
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
            onClick={onClose}
            aria-label={t('common.close')}
            className="ml-auto w-11 h-11 shrink-0 flex items-center justify-center rounded-full text-text-muted hover:bg-neutral-200"
          >
            <X size={20} aria-hidden />
          </button>
        </>
      }
      footer={
        <>
          <Button variant="secondary" size="sm" onClick={onPreview} className="min-h-11">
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
            onClick={onReset}
            className="!text-text-muted hover:!bg-neutral-100"
            aria-label={t('common.retry')}
          >
            <RotateCcw className="w-4 h-4" aria-hidden />
          </Button>
          <div className="flex-1" />
          <Button variant="secondary" size="sm" onClick={onClose} className="min-h-11">
            {t('common.cancel')}
          </Button>
          <Button variant="primary" size="sm" onClick={onApply} className="min-h-11">
            {t('sequencer.trim.save')}
          </Button>
        </>
      }
    >
      <div className={isLandscape ? 'h-full flex flex-col justify-center px-4 py-2' : 'px-4 py-4'}>
        <p className="text-xs text-text-muted mb-2">{t('sequencer.trim.hint')}</p>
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
                    width: HANDLE_WIDTH,
                    left: `clamp(0px, calc(${percent}% - ${HANDLE_WIDTH / 2}px), calc(100% - ${HANDLE_WIDTH}px))`,
                  }}
                  onPointerDown={onPointerDown(handle)}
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
        <div className="flex justify-between items-center mt-3 mb-5 text-xs">
          <span className="text-text-muted font-mono">{trimStart.toFixed(2)}s</span>
          <span className="font-semibold text-text-main bg-neutral-100 px-2 py-0.5 rounded">
            {trimDuration.toFixed(2)}s ·{' '}
            {t('sequencer.trim.cells', { cells: stepSpanCells(trimDuration, bpm) })}
          </span>
          <span className="text-text-muted font-mono">{trimEnd.toFixed(2)}s</span>
        </div>
      </div>
    </PhoneScreen>
  );
}
