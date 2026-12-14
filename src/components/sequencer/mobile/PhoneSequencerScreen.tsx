/**
 * PhoneSequencerScreen — de sequencer als eigen volledig scherm op een
 * telefoon (mobiele indeling, voorstel 7).
 *
 * - Geen studiokop, bibliotheek of transportbalk erboven/eronder: dit scherm
 *   ligt via een portal boven de hele studio.
 * - "Klaar" linksboven sluit de sequencer (= de oude ✕ / Klaar).
 * - Eigen afspelen/stoppen via de sequencer-motor — hetzelfde mechanisme als
 *   de studio-transportknop in sequencer-modus (sequencerEngine.start/stop).
 * - Liggend: 16 tellen tegelijk (4 sporen × 16 vakjes van ±40px), lengte ±
 *   in de bovenbalk. Staand: een draai-tip en 8 tellen per keer met een
 *   schakelaar "Tel 1–8 / Tel 9–16"; afspelen onderaan op duimhoogte.
 * - Spoorinstellingen zitten achter de naam van het geluid (SequencerGrid →
 *   TrackSettingsPanel).
 */

import { useCallback, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import {
  Check, Copy, Grid3x3, Minus, MoreHorizontal, Music, Pencil, Play, Plus, RotateCw, Square, Trash2, X,
} from 'lucide-react';
import type { Sample } from '../../../types';
import type { SequencerSequence } from '../../../types/sequencer';
import { SEQ_MAX_STEPS, SEQ_MIN_STEPS, SEQ_STEP_INCREMENT, SEQUENCE_COLOR } from '../../../types/sequencer';
import { useSequencerStore } from '../../../stores/sequencerStore';
import { sequencerEngine } from '../../../services/SequencerEngine';
import { cn } from '../../../utils/cn';
import SequencerGrid from '../SequencerGrid';
import MelodyEditor from '../MelodyEditor';
import StepPager from './StepPager';
import { stepPages } from './stepPages';
import { SequencerLayoutContext } from './SequencerLayoutContext';

interface PhoneSequencerScreenProps {
  layout: 'portrait' | 'landscape';
  sequence: SequencerSequence;
  samples: Sample[];
  isEmpty: boolean;
  onDone: () => void;
  onRename: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  /** Modals van het panel (hernoemen, verwijderen, eerste-keer-tip) */
  children?: ReactNode;
}

const PAGE_SIZE = { portrait: 8, landscape: 16 } as const;

export default function PhoneSequencerScreen({
  layout,
  sequence,
  samples,
  isEmpty,
  onDone,
  onRename,
  onDuplicate,
  onDelete,
  children,
}: PhoneSequencerScreenProps) {
  const { t } = useTranslation();
  const isPlaying = useSequencerStore((s) => s.isPlaying);
  const setIsPlaying = useSequencerStore((s) => s.setIsPlaying);
  const setLength = useSequencerStore((s) => s.setLength);
  const addTrack = useSequencerStore((s) => s.addTrack);

  const isLandscape = layout === 'landscape';
  const isMelody = sequence.kind === 'melody';
  const color = sequence.color ?? SEQUENCE_COLOR;

  const [menuOpen, setMenuOpen] = useState(false);
  const [tipClosed, setTipClosed] = useState(false);
  const [page, setPage] = useState(0);

  // Pagina's: staand 8, liggend 16 tellen; nooit voorbij het einde
  const pageSize = PAGE_SIZE[layout];
  const pages = stepPages(sequence.lengthSteps, pageSize);
  const safePage = Math.min(page, pages.length - 1);
  const stepRange = pages[safePage];

  // --- Afspelen: zelfde mechanisme als de studio-transport in sequencer-modus ---
  const handlePlay = useCallback(async () => {
    await sequencerEngine.start();
    setIsPlaying(true);
  }, [setIsPlaying]);
  const handleStop = useCallback(() => {
    sequencerEngine.stop();
    setIsPlaying(false);
  }, [setIsPlaying]);

  const playButton = (
    <button
      type="button"
      onClick={isPlaying ? handleStop : () => void handlePlay()}
      aria-label={isPlaying ? t('sequencer.stop') : t('sequencer.play')}
      aria-pressed={isPlaying}
      data-testid="phone-sequencer-play"
      className={cn(
        'rounded-full flex items-center justify-center shrink-0 bg-accent-400 hover:bg-accent-500 text-accent-900',
        isLandscape ? 'w-11 h-11' : 'w-14 h-14'
      )}
    >
      {isPlaying ? <Square size={20} aria-hidden /> : <Play size={22} aria-hidden className="ml-0.5" />}
    </button>
  );

  const lengthControls = (dark: boolean) => (
    <div className="flex items-center gap-1" role="group" aria-label={t('mobile.sequencer.length')}>
      <button
        type="button"
        onClick={() => setLength(-SEQ_STEP_INCREMENT)}
        disabled={sequence.lengthSteps <= SEQ_MIN_STEPS}
        aria-label={t('sequencer.length.remove')}
        className={cn(
          'w-11 h-11 rounded-lg flex items-center justify-center disabled:opacity-40',
          dark ? 'text-text-inverse hover:bg-white/10' : 'text-text-main hover:bg-neutral-100'
        )}
      >
        <Minus size={16} aria-hidden />
      </button>
      <span className={cn('text-xs font-extrabold tabular-nums whitespace-nowrap', dark ? 'text-text-inverse' : 'text-text-main')}>
        {t('sequencer.length.bars', { beats: sequence.lengthSteps, bars: sequence.lengthSteps / 4 })}
      </span>
      <button
        type="button"
        onClick={() => setLength(SEQ_STEP_INCREMENT)}
        disabled={sequence.lengthSteps >= SEQ_MAX_STEPS}
        aria-label={t('sequencer.length.add')}
        className={cn(
          'w-11 h-11 rounded-lg flex items-center justify-center disabled:opacity-40',
          dark ? 'text-text-inverse hover:bg-white/10' : 'text-text-main hover:bg-neutral-100'
        )}
      >
        <Plus size={16} aria-hidden />
      </button>
    </div>
  );

  const menuItem = (icon: ReactNode, label: string, onClick: () => void, danger = false) => (
    <button
      type="button"
      role="menuitem"
      onClick={() => { setMenuOpen(false); onClick(); }}
      className={cn(
        'w-full min-h-11 px-3 rounded-lg flex items-center gap-2 text-sm font-semibold text-left',
        danger ? 'text-error-600 hover:bg-error-50' : 'text-text-main hover:bg-neutral-100'
      )}
    >
      {icon}
      {label}
    </button>
  );

  const pager = (
    <StepPager lengthSteps={sequence.lengthSteps} pageSize={pageSize} page={safePage} onChange={setPage} />
  );

  return createPortal(
    <div
      role="region"
      aria-label={t('sequencer.title')}
      className="fixed inset-0 z-[45] flex flex-col bg-bg-app"
      style={{ paddingLeft: 'env(safe-area-inset-left)', paddingRight: 'env(safe-area-inset-right)' }}
    >
      {/* --- Bovenbalk --- */}
      <div className="relative flex items-center gap-2 px-1.5 h-12 shrink-0 bg-brand-900 text-text-inverse">
        <button
          type="button"
          onClick={onDone}
          data-testid="sequencer-done"
          className="type-body font-extrabold inline-flex items-center gap-1.5 rounded-full bg-accent-400 hover:bg-accent-500 text-accent-900 px-4 min-h-11 shrink-0"
        >
          <Check size={16} aria-hidden />
          {t('sequencer.studio.done')}
        </button>

        {/* Naam: tik = naam wijzigen */}
        <button
          type="button"
          onClick={onRename}
          aria-label={`${t('mobile.sequencer.rename')}: ${sequence.name}`}
          className="flex items-center gap-1.5 min-h-11 px-2 rounded-lg hover:bg-white/10 min-w-0"
        >
          {isMelody ? (
            <Music size={14} aria-hidden style={{ color }} className="shrink-0" />
          ) : (
            <Grid3x3 size={14} aria-hidden style={{ color }} className="shrink-0" />
          )}
          <span className="text-sm font-extrabold truncate">{sequence.name}</span>
          <Pencil size={12} aria-hidden className="shrink-0 opacity-70" />
        </button>

        <div className="flex-1" />
        {isLandscape && (
          <>
            {playButton}
            <div className="flex-1" />
            {lengthControls(true)}
          </>
        )}

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={t('mobile.sequencer.more')}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          className="w-11 h-11 shrink-0 rounded-lg flex items-center justify-center hover:bg-white/10"
        >
          <MoreHorizontal size={20} aria-hidden />
        </button>

        {menuOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} aria-hidden="true" />
            <div
              role="menu"
              className="absolute right-1.5 top-12 z-20 w-60 bg-bg-surface border border-border-subtle rounded-xl shadow-lg p-1.5"
            >
              {!isLandscape && (
                <div className="px-2 pt-1 pb-1 mb-1 border-b border-border-subtle">
                  <span className="text-xs font-semibold text-text-muted">{t('mobile.sequencer.length')}</span>
                  {lengthControls(false)}
                </div>
              )}
              {menuItem(<Pencil size={16} aria-hidden />, t('sequencer.sequences.rename'), onRename)}
              {menuItem(<Copy size={16} aria-hidden />, t('sequencer.sequences.duplicate'), onDuplicate)}
              {menuItem(<Trash2 size={16} aria-hidden />, t('sequencer.sequences.delete'), onDelete, true)}
            </div>
          </>
        )}
      </div>

      {/* --- Draai-tip (staand) --- */}
      {!isLandscape && !tipClosed && (
        <div className="mx-3 mt-2.5 flex items-center gap-2.5 pl-3 rounded-2xl bg-accent-50 border border-accent-300 text-accent-800 shrink-0">
          <RotateCw size={18} aria-hidden className="shrink-0" />
          <span className="flex-1 text-sm font-extrabold py-2">
            {isMelody ? t('mobile.sequencer.rotateTipMelody') : t('mobile.sequencer.rotateTip')}
          </span>
          <button
            type="button"
            onClick={() => setTipClosed(true)}
            aria-label={t('mobile.sequencer.closeTip')}
            className="w-11 h-11 shrink-0 flex items-center justify-center rounded-xl hover:bg-accent-100"
          >
            <X size={16} aria-hidden />
          </button>
        </div>
      )}

      {/* --- Raster --- */}
      <div
        className={cn('flex-1 min-h-0 overflow-y-auto', isLandscape ? 'px-2 pt-1.5' : 'px-3 pt-3')}
        style={{ backgroundColor: `${color}0d` }}
      >
        <SequencerLayoutContext.Provider value={{ layout, stepRange }}>
        {isMelody ? (
          <MelodyEditor samples={samples} />
        ) : (
          <>
            <SequencerGrid samples={samples} />
            <div className="flex items-center gap-3 pb-3">
              <button
                type="button"
                onClick={() => addTrack()}
                disabled={sequence.tracks.length >= 8}
                className={cn(
                  'min-h-11 px-3 rounded-lg border-2 border-dashed border-border-subtle bg-white/70 hover:bg-white',
                  'inline-flex items-center gap-1.5 text-sm font-extrabold text-text-main disabled:opacity-40 shrink-0',
                  isLandscape && 'w-28 justify-center px-1 text-xs leading-tight'
                )}
              >
                <Plus size={16} aria-hidden />
                {t('sequencer.addTrack')}
              </button>
              {isLandscape && (
                <>
                  <p className="text-xs text-text-muted flex-1 min-w-0">
                    {isEmpty ? t('sequencer.studio.emptyHint') : t('mobile.sequencer.tapNameHint')}
                  </p>
                  {pages.length > 1 && <div className="shrink-0">{pager}</div>}
                </>
              )}
            </div>
            {!isLandscape && (
              <p className="text-xs text-text-muted pb-3">
                {isEmpty ? t('sequencer.studio.emptyHint') : t('mobile.sequencer.tapNameHint')}
              </p>
            )}
          </>
        )}
        </SequencerLayoutContext.Provider>
      </div>

      {/* Melodie liggend: schakelaar onderaan als het meer dan 16 tellen zijn */}
      {isLandscape && isMelody && pages.length > 1 && (
        <div className="shrink-0 px-2 py-1.5 border-t border-border-subtle bg-bg-surface flex justify-center">
          {pager}
        </div>
      )}

      {/* --- Staand: tellen-schakelaar + afspelen op duimhoogte --- */}
      {!isLandscape && (
        <>
          {pages.length > 1 && (
            <div className="shrink-0 px-3 py-2 flex justify-center bg-bg-app border-t border-border-subtle">
              <div className="w-full max-w-sm">{pager}</div>
            </div>
          )}
          <div
            className="shrink-0 flex items-center justify-center bg-brand-900 pt-1.5"
            style={{ paddingBottom: 'max(0.375rem, env(safe-area-inset-bottom))' }}
          >
            {playButton}
          </div>
        </>
      )}

      {children}
    </div>,
    document.body,
  );
}
