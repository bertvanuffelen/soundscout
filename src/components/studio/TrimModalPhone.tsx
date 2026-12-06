/**
 * TrimModalPhone — "Inkorten" als volledig telefoonscherm (mobiele indeling,
 * voorstel 8). Golf met grepen van 44px (tikdoel) bovenaan/links, knoppen vast
 * in de voet. Alle staat en handlers komen uit TrimModal (één bron); dit
 * bestand is alleen de telefoonindeling.
 */

import type { PointerEvent as ReactPointerEvent, Ref, RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Play, Square, RotateCcw } from 'lucide-react';
import { Waveform } from './Waveform';
import type { Sample } from '../../types';
import type { WaveformData } from '../../utils/waveform';
import { SampleIcon } from '../../utils/iconMap';
import PhoneScreen from '../ui/PhoneScreen';

/** Grepen van 44px breed (tikdoel) */
const HANDLE_WIDTH = 44;

interface TrimModalPhoneProps {
  layout: 'portrait' | 'landscape';
  dialogRef: Ref<HTMLDivElement>;
  containerRef: RefObject<HTMLDivElement | null>;
  playheadLineRef: RefObject<HTMLDivElement | null>;
  sample: Sample;
  waveform: WaveformData | null;
  containerWidth: number;
  trimStart: number;
  trimEnd: number;
  trimDuration: number;
  startPercent: number;
  endPercent: number;
  lengthFactor: number;
  reversed: boolean;
  isPlaying: boolean;
  onHandlePointerDown: (handle: 'start' | 'end') => (e: ReactPointerEvent) => void;
  onPointerMove: (e: ReactPointerEvent) => void;
  onPointerUp: () => void;
  onPreview: () => void;
  onReset: () => void;
  onClose: () => void;
  onApply: () => void;
}

export function TrimModalPhone({
  layout, dialogRef, containerRef, playheadLineRef, sample, waveform, containerWidth,
  trimStart, trimEnd, trimDuration, startPercent, endPercent, lengthFactor, reversed, isPlaying,
  onHandlePointerDown, onPointerMove, onPointerUp, onPreview, onReset, onClose, onApply,
}: TrimModalPhoneProps) {
  const { t } = useTranslation();
  const isLandscape = layout === 'landscape';
  const height = isLandscape ? 170 : 200;

  const resetButton = (
    <button
      onClick={onReset}
      className="text-neutral-500 hover:bg-neutral-200 rounded-lg transition-colors w-11 h-11 flex items-center justify-center shrink-0"
      title={t('studio.trimModal.reset')}
      aria-label={t('studio.trimModal.reset')}
    >
      <RotateCcw size={16} />
    </button>
  );

  return (
    <PhoneScreen
      dialogRef={dialogRef}
      labelledBy="trim-title"
      header={
        <>
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="w-4 h-4 rounded-full shrink-0"
              style={{ backgroundColor: sample.color }}
            />
            <SampleIcon name={sample.icon} size={18} className="text-neutral-600 shrink-0" />
            <h2 id="trim-title" className="text-base font-extrabold text-neutral-900 shrink-0">
              {t('studio.trimModal.title')}
            </h2>
            <span className="text-sm text-text-muted truncate min-w-0">· {t(sample.name)}</span>
          </div>
          {/* Staand: terugzetten in de kop, dan past de voet op 360px */}
          {!isLandscape && <div className="ml-auto">{resetButton}</div>}
          <button
            onClick={onClose}
            aria-label={t('studio.trimModal.cancel')}
            className={`${isLandscape ? 'ml-auto ' : ''}w-11 h-11 shrink-0 flex items-center justify-center hover:bg-neutral-200 rounded-full transition-colors`}
          >
            <X size={20} className="text-neutral-500" />
          </button>
        </>
      }
      footer={
        <>
          <button
            onClick={onPreview}
            className={`flex items-center gap-1.5 px-3 rounded-lg transition-colors h-11 ${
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
          {isLandscape && resetButton}
          <div className="flex-1" />
          <button
            onClick={onClose}
            className="px-4 text-sm text-neutral-600 hover:bg-neutral-200 rounded-lg transition-colors h-11"
          >
            {t('studio.trimModal.cancel')}
          </button>
          <button
            onClick={onApply}
            className="px-4 text-sm font-semibold text-white bg-accent-500 hover:bg-accent-600 rounded-lg transition-colors h-11"
          >
            {t('studio.trimModal.apply')}
          </button>
        </>
      }
    >
      <div className={isLandscape ? 'h-full flex flex-col justify-center px-4 py-2' : 'px-4 py-4'}>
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
                  width: HANDLE_WIDTH,
                  left: `clamp(0px, calc(${startPercent}% - ${HANDLE_WIDTH / 2}px), calc(100% - ${HANDLE_WIDTH}px))`,
                }}
                onPointerDown={onHandlePointerDown('start')}
              >
                <div className="w-1.5 h-12 bg-accent-500 rounded-full shadow-md" />
              </div>

              {/* Right trim handle */}
              <div
                className="absolute top-0 bottom-0 cursor-ew-resize flex items-center justify-center"
                style={{
                  width: HANDLE_WIDTH,
                  left: `clamp(0px, calc(${endPercent}% - ${HANDLE_WIDTH / 2}px), calc(100% - ${HANDLE_WIDTH}px))`,
                }}
                onPointerDown={onHandlePointerDown('end')}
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
      </div>
    </PhoneScreen>
  );
}
