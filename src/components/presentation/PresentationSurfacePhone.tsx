/**
 * PresentationSurfacePhone — de telefoon-indeling van het presentatiescherm
 * (voorstel 10, mobiele audit). Alle staat en handlers blijven in
 * PresentationSurface; dit bestand is alleen de opbouw voor staand en liggend.
 *
 * Liggend: het beeld vult het scherm; kop en één balk onderin zweven erop.
 * Inzendingen schuiven van rechts over het beeld en gaan dicht na een keuze.
 * Staand: beeld bovenaan, titel en complimenten eronder, inzendingen in een
 * la van onderen. Alle vier de modi lopen door deze ene indeling.
 */

import { useState, type ComponentType, type Dispatch, type ReactNode, type RefObject, type SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import {
  X, Play, Pause, SkipBack, ListMusic, Loader2,
  Repeat, Star, PanelRightClose, PanelRightOpen, Music,
  Maximize, Minimize, MapPin, MapPinned, RefreshCw, AlertCircle,
  ChevronLeft, ChevronRight,
} from 'lucide-react';
import type { Submission } from '../../hooks/useSubmissions';
import { getReviewStatus } from '../../hooks/useSubmissions';
import type { FeedbackSticker } from '../../lib/submissions';
import type { CompositionData, Storyboard } from '../../types';
import type { SpotCluster } from '../../utils/praatplaatClustering';
import { withSequenceSamples } from '../../utils/sequencer';
import { Timeline } from '../studio/Timeline';
import { PraatplaatMarker } from '../ui/PraatplaatMarker';
import { PraatplaatSpot } from '../praatplaat/PraatplaatSpot';
import { FeedbackPanel } from '../teacher/FeedbackPanel';
import FittedImage from './FittedImage';
import { PhoneStoryboardImage } from './PhoneStoryboardImage';
import { QuickStickers } from './QuickStickers';
import { QuickStickersRowContext } from './quickStickersRow';
import { cn } from '../../utils/cn';
import type { BoardSpotItem, PresentationMode } from './PresentationSurface';

type SetBool = Dispatch<SetStateAction<boolean>>;

export interface PresentationSurfacePhoneProps {
  landscape: boolean;
  dialogRef: RefObject<HTMLDivElement | null>;
  mode: PresentationMode;
  current: Submission;
  index: number;
  playlist: Submission[];
  peerStars?: Map<string, number>;
  /** Vorm-icoontje per inzending (zelfde als het desktop-zijpaneel) */
  shapeIconFor: (submission: Submission) => ComponentType<{ className?: string }>;
  showNames: boolean;
  isTeacherMode: boolean;
  hasPlaylistUi: boolean;
  hasVisual: boolean;
  reviewMeta: { formattedDate: string; trackCount: number; clipCount: number } | null;
  // Afspelen
  isLoading: boolean;
  isPlaying: boolean;
  isError: boolean;
  noSamples: boolean;
  loadingProgress: number;
  errorMessage: string | null;
  data: CompositionData | null;
  bpm: number;
  totalBeats: number;
  getBeat: () => number;
  onPlayPause: () => void;
  onSeek: (beat: number) => void;
  goTo: (nextIndex: number, autoPlay: boolean) => void;
  onClose: () => void;
  onRefresh?: () => void;
  // Fullscreen
  fullscreenSupported: boolean;
  isFullscreen: boolean;
  toggleFullscreen: () => Promise<void> | void;
  // UI-staat (eigendom van PresentationSurface)
  montageOpen: boolean;
  setMontageOpen: SetBool;
  autoAdvance: boolean;
  setAutoAdvance: SetBool;
  showFeedbackRow: boolean;
  setShowFeedbackRow: SetBool;
  feedbackStatusOn: boolean;
  setFeedbackStatusOn: SetBool;
  announcing: boolean;
  // Raad-de-plek
  canReveal: boolean;
  currentSpotHidden: boolean;
  currentRevealed: boolean;
  revealAll: boolean;
  onRevealCurrent: () => void;
  onRevealAll: () => void;
  // Visual
  board: { imageUrl: string; name: string } | null;
  boardClusters: SpotCluster<BoardSpotItem>[];
  dropdownCluster: SpotCluster<BoardSpotItem> | null;
  setDropdownCluster: (cluster: SpotCluster<BoardSpotItem> | null) => void;
  onBoardSpot: (cluster: SpotCluster<BoardSpotItem>) => void;
  onBoardItem: (item: BoardSpotItem) => void;
  storyboard: Storyboard | null;
  activeImageIndex: number;
  praatplaatImage: string | null;
  praatplaatSpots: { i: number; pos: { x: number; y: number }; id: string }[];
  ratingSlot?: ReactNode;
  onSetFeedback?: (
    id: string,
    feedback: { sticker: FeedbackSticker | null; level: number | null; text: string | null }
  ) => Promise<void>;
}

export function PresentationSurfacePhone({
  landscape, dialogRef, mode, current, index, playlist, peerStars, shapeIconFor, showNames, isTeacherMode,
  hasPlaylistUi, hasVisual, reviewMeta,
  isLoading, isPlaying, isError, noSamples, loadingProgress, errorMessage, data, bpm, totalBeats, getBeat,
  onPlayPause: handlePlayPause, onSeek: seekComposition, goTo,
  onClose: handleClose, onRefresh,
  fullscreenSupported, isFullscreen, toggleFullscreen,
  montageOpen, setMontageOpen, autoAdvance, setAutoAdvance,
  showFeedbackRow, setShowFeedbackRow, feedbackStatusOn, setFeedbackStatusOn, announcing,
  canReveal, currentSpotHidden, currentRevealed, revealAll,
  onRevealCurrent: handleRevealCurrent, onRevealAll: handleRevealAll,
  board, boardClusters, dropdownCluster, setDropdownCluster, onBoardSpot, onBoardItem,
  storyboard, activeImageIndex, praatplaatImage, praatplaatSpots,
  ratingSlot, onSetFeedback,
}: PresentationSurfacePhoneProps) {
  const { t } = useTranslation();
  const playlistLength = playlist.length;
  const interactiveBoard = !!board;
  // Telefoon-eigen staat: inzendingenpaneel (start dicht, ook liggend) en
  // complimenten (liggend achter één knop) — die gaan dicht bij elke wissel.
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [complimentForId, setComplimentForId] = useState<string | null>(null);
  const complimentOpen = complimentForId === current.id;
  const setComplimentOpen = (update: (open: boolean) => boolean) =>
    setComplimentForId(update(complimentOpen) ? current.id : null);

  // --- Bouwstenen (zelfde opbouw als de desktopversie, donker) ---
  const renderStatus = (dark: boolean) => (
    <>
      {/* Laden */}
      {isLoading && (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-xs w-full">
            <Music className="w-16 h-16 text-accent-500 mx-auto mb-4 animate-pulse" aria-hidden="true" />
            <p className={cn('font-medium mb-3', dark ? 'text-white' : 'text-text-main')}>{t('teacher.submissionPlayer.loading')}</p>
            <div className={cn('w-full rounded-full h-2', dark ? 'bg-brand-800' : 'bg-neutral-200')}>
              <div
                className="bg-accent-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
            <p className={cn('text-sm mt-2', dark ? 'text-brand-300' : 'text-text-muted')}>{loadingProgress}%</p>
          </div>
        </div>
      )}

      {/* Fout / geen samples */}
      {isError && (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-xs">
            <AlertCircle className="w-16 h-16 text-error-500 mx-auto mb-4" aria-hidden="true" />
            <p className={cn('font-medium mb-2', dark ? 'text-error-400' : 'text-error-600')}>
              {noSamples ? t('teacher.submissionPlayer.noSamplesError') : errorMessage ?? t('teacher.submissionPlayer.audioLoadError')}
            </p>
            <p className={cn('text-sm', dark ? 'text-brand-300' : 'text-text-muted')}>{t('teacher.submissionPlayer.errorHint')}</p>
          </div>
        </div>
      )}
    </>
  );

  const boardImage = board ? (
    <FittedImage src={board.imageUrl} alt={board.name} imageClassName="rounded-xl">
      {boardClusters.map((cluster, i) => (
        <PraatplaatSpot
          key={i}
          submissions={cluster.submissions}
          x={cluster.x}
          y={cluster.y}
          isPlaying={isPlaying && cluster.submissions.some((s) => s.index === index)}
          onClick={() => onBoardSpot(cluster)}
        />
      ))}
      {/* Keuzemenu bij meerdere inzendingen op één plek */}
      {dropdownCluster && (
        <>
          <div className="absolute inset-0 z-30" onClick={() => setDropdownCluster(null)} />
          <div
            className="absolute z-40 bg-bg-surface rounded-xl shadow-2xl py-1 min-w-[160px] max-h-[200px] overflow-y-auto -translate-x-1/2"
            style={{
              left: `${dropdownCluster.x * 100}%`,
              top: `${Math.min(dropdownCluster.y * 100 + 5, 80)}%`,
            }}
          >
            {dropdownCluster.submissions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onBoardItem(item)}
                className="w-full text-left px-4 py-2 text-sm text-text-main hover:bg-accent-50 transition-colors truncate"
              >
                {item.student_name || item.composition_name}
              </button>
            ))}
          </div>
        </>
      )}
    </FittedImage>
  ) : null;

  const timelineNode = (
    <Timeline
      tracks={data?.tracks ?? []}
      bpm={bpm}
      totalBeats={totalBeats}
      getBeat={getBeat}
      isPlaying={isPlaying}
      onSeek={seekComposition}
      snapPreview={null}
      readOnly
      samples={withSequenceSamples(data?.samples ?? [], data?.sequences ?? [])}
      sections={data?.sections ?? []}
    />
  );

  const feedbackStatusToggle = (
    <button
      onClick={() => setFeedbackStatusOn((v) => !v)}
      aria-pressed={feedbackStatusOn}
      className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-muted hover:text-text-main transition-colors"
      title={t('teacher.presentation.feedbackStatusHint')}
    >
      {t('teacher.presentation.feedbackStatus')}
      <span
        className={cn(
          'relative inline-block w-8 h-4 rounded-full transition-colors',
          feedbackStatusOn ? 'bg-accent-400' : 'bg-neutral-300'
        )}
        aria-hidden="true"
      >
        <span
          className={cn(
            'absolute top-0.5 w-3 h-3 bg-white rounded-full shadow transition-all',
            feedbackStatusOn ? 'left-[18px]' : 'left-0.5'
          )}
        />
      </span>
    </button>
  );

  const playlistList = (
    <ul className="p-2 space-y-1 overflow-y-auto flex-1">
      {playlist.map((s, i) => {
        const ShapeIcon = shapeIconFor(s);
        const stars = peerStars?.get(s.id) ?? 0;
        const status = getReviewStatus(s);
        return (
          <li key={s.id}>
            <button
              onClick={() => {
                goTo(i, isPlaying);
                // Telefoon: paneel ligt óver de plaat — na een keuze dicht
                setSidebarOpen(false);
              }}
              aria-current={i === index}
              className={cn(
                'w-full text-left px-2.5 py-2 rounded-xl transition-colors flex items-center gap-2.5 border-2',
                i === index
                  ? 'border-accent-400 bg-accent-50'
                  : 'border-transparent hover:bg-neutral-100'
              )}
            >
              <span className={cn(
                'w-9 h-9 rounded-lg flex items-center justify-center shrink-0',
                i === index ? 'bg-accent-400 text-white' : 'bg-neutral-100 text-text-muted'
              )}>
                <ShapeIcon className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold truncate text-text-main">{s.composition_name}</span>
                {s.student_name && <span className="block text-xs truncate text-text-muted">{s.student_name}</span>}
              </span>
              {stars > 0 && (
                <span
                  className="inline-flex items-center gap-0.5 text-accent-600 text-xs font-bold shrink-0"
                  title={t('teacher.presentation.starsHint', { count: stars })}
                >
                  <Star className="w-3.5 h-3.5 fill-accent-500 text-accent-500" aria-hidden="true" />
                  {stars}
                </span>
              )}
              {feedbackStatusOn && (
                <span
                  className={cn(
                    'w-2.5 h-2.5 rounded-full shrink-0',
                    status === 'reviewed' ? 'bg-success-500' : status === 'seen' ? 'bg-warning-400' : 'bg-neutral-300'
                  )}
                  title={t(`teacher.presentation.status.${status}`)}
                />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );

  const status = renderStatus(true);

  const ready = !isLoading && !isError;
  const canCompliment = mode === 'teacher-present' && !!onSetFeedback;
  const canFeedback = isTeacherMode && !!onSetFeedback;
  const pillLabel = landscape
    ? [current.composition_name, showNames ? current.student_name : ''].filter(Boolean).join(' · ')
    : (showNames && current.student_name ? current.student_name : current.composition_name);

  const iconBtn = 'w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-white transition-colors';
  const overlayIconBtn = cn(iconBtn, 'bg-brand-900/70 hover:bg-brand-800 backdrop-blur-sm');
  const barBtn = 'inline-flex items-center gap-1.5 h-11 px-3.5 shrink-0 rounded-full text-xs font-bold transition-colors whitespace-nowrap';
  const barRound = 'w-11 h-11 shrink-0 rounded-full flex items-center justify-center transition-colors disabled:opacity-30';

  const visual = interactiveBoard ? (
    <div className="relative w-full h-full flex items-center justify-center p-1.5">{boardImage}</div>
  ) : storyboard ? (
    <PhoneStoryboardImage
      storyboard={storyboard}
      activeIndex={activeImageIndex}
      fit={landscape ? 'fill' : 'width'}
      labelPosition={landscape && !montageOpen ? 'below-header' : 'bottom'}
    />
  ) : praatplaatImage ? (
    <div className="relative w-full h-full flex items-center justify-center p-1.5">
      <FittedImage src={praatplaatImage} alt={current.composition_name} imageClassName="rounded-xl">
        {praatplaatSpots.map(({ i, pos, id }) => (
          <PraatplaatMarker key={id} position={pos} active={i === index} />
        ))}
      </FittedImage>
    </div>
  ) : null;

  const pill = (
    <span className="inline-flex items-center gap-2 min-w-0 bg-brand-900/80 backdrop-blur-sm text-white text-sm font-bold rounded-full px-3.5 py-2">
      <Music className="w-4 h-4 text-accent-400 shrink-0" aria-hidden="true" />
      <span className="truncate">{pillLabel}</span>
      {hasPlaylistUi && <span className="text-brand-300 shrink-0">· {index + 1}/{playlistLength}</span>}
    </span>
  );

  const headerButtons = (btnClass: string) => (
    <>
      {onRefresh && (
        <button onClick={onRefresh} className={btnClass} aria-label={t('teacher.presentation.refresh')} title={t('teacher.presentation.refresh')}>
          <RefreshCw className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
      {hasPlaylistUi && (
        <button
          onClick={() => setSidebarOpen((v) => !v)}
          aria-expanded={sidebarOpen}
          className={cn(btnClass, sidebarOpen && 'text-accent-400')}
          aria-label={t('teacher.presentation.openPlaylist')}
          title={t('teacher.presentation.togglePlaylist')}
        >
          <ListMusic className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
      {fullscreenSupported && (
        <button
          onClick={() => void toggleFullscreen()}
          className={btnClass}
          aria-label={isFullscreen ? t('teacher.presentation.exitFullscreen') : t('teacher.presentation.fullscreen')}
          title={isFullscreen ? t('teacher.presentation.exitFullscreen') : t('teacher.presentation.fullscreen')}
        >
          {isFullscreen ? <Minimize className="w-5 h-5" aria-hidden="true" /> : <Maximize className="w-5 h-5" aria-hidden="true" />}
        </button>
      )}
      <button onClick={handleClose} className={btnClass} aria-label={t('common.close')}>
        <X className="w-5 h-5" aria-hidden="true" />
      </button>
    </>
  );

  const rewindBtn = (
    <button
      onClick={() => seekComposition(0)}
      disabled={!ready}
      className={cn(barRound, 'bg-brand-800 hover:bg-brand-700 text-white')}
      aria-label={t('transport.rewind')}
      title={t('transport.rewind')}
    >
      <SkipBack className="w-5 h-5" aria-hidden="true" />
    </button>
  );
  const playBtn = (
    <button
      onClick={handlePlayPause}
      disabled={!ready}
      className="w-[52px] h-[52px] shrink-0 rounded-full bg-accent-400 hover:bg-accent-500 disabled:opacity-60 text-white flex items-center justify-center shadow-lg shadow-accent-400/30 transition-all active:scale-95"
      aria-label={isPlaying ? t('common.pause') : t('common.play')}
    >
      {isLoading ? (
        <Loader2 className="w-6 h-6 animate-spin" aria-hidden="true" />
      ) : isPlaying ? (
        <Pause className="w-6 h-6" aria-hidden="true" />
      ) : (
        <Play className="w-6 h-6 ml-0.5" aria-hidden="true" />
      )}
    </button>
  );
  const prevBtn = hasPlaylistUi && (
    <button
      onClick={() => goTo(index - 1, isPlaying)}
      disabled={index === 0}
      className={cn(barRound, 'bg-brand-800 hover:bg-brand-700 text-white')}
      aria-label={t('mobile.presentation.previous')}
    >
      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
    </button>
  );
  const nextBtn = hasPlaylistUi && (
    <button
      onClick={() => goTo(index + 1, isPlaying)}
      disabled={index + 1 >= playlistLength}
      className={cn(barRound, 'bg-brand-800 hover:bg-brand-700 text-white')}
      aria-label={t('mobile.presentation.next')}
    >
      <ChevronRight className="w-5 h-5" aria-hidden="true" />
    </button>
  );
  const autoAdvanceBtn = hasPlaylistUi && (
    <button
      onClick={() => setAutoAdvance((v) => !v)}
      aria-pressed={autoAdvance}
      className={cn(barRound, autoAdvance ? 'bg-accent-400 text-accent-900' : 'bg-brand-800 text-brand-200 hover:text-white')}
      aria-label={t('teacher.presentation.autoAdvance')}
      title={t('teacher.presentation.autoAdvanceHint')}
    >
      <Repeat className="w-5 h-5" aria-hidden="true" />
    </button>
  );
  const montageBtn = (extra: string) => hasVisual && (
    <button
      onClick={() => setMontageOpen((v) => !v)}
      aria-pressed={montageOpen}
      title={t('teacher.presentation.montageLine')}
      className={cn(barBtn, extra, montageOpen ? 'bg-accent-400 text-accent-900' : 'bg-brand-800 text-brand-100 hover:text-white')}
    >
      <ListMusic className="w-4 h-4" aria-hidden="true" />
      {t(montageOpen ? 'teacher.presentation.closeMontage' : 'teacher.presentation.openMontage')}
    </button>
  );
  const feedbackBtn = (extra: string) => canFeedback && (
    <button
      onClick={() => setShowFeedbackRow((v) => !v)}
      aria-pressed={showFeedbackRow}
      className={cn(barBtn, extra, showFeedbackRow ? 'bg-accent-400 text-accent-900' : 'bg-brand-800 text-brand-100 hover:text-white')}
    >
      <Star className="w-4 h-4" aria-hidden="true" />
      {t('teacher.presentation.feedbackRow')}
    </button>
  );
  const revealBtns = (extra: string) => (
    <>
      {canReveal && currentSpotHidden && (
        <button
          onClick={handleRevealCurrent}
          disabled={revealAll}
          aria-pressed={currentRevealed}
          className={cn(barBtn, extra, 'disabled:opacity-60', currentRevealed ? 'bg-accent-400 text-accent-900' : 'bg-white text-brand-900')}
        >
          <MapPin className="w-4 h-4" aria-hidden="true" />
          {t(currentRevealed && !revealAll ? 'teacher.presentation.hideSpot' : 'teacher.presentation.revealSpot')}
        </button>
      )}
      {canReveal && playlistLength > 1 && (
        <button
          onClick={handleRevealAll}
          aria-pressed={revealAll}
          className={cn(barBtn, extra, revealAll ? 'bg-accent-400 text-accent-900' : 'bg-brand-800 text-brand-100')}
        >
          <MapPinned className="w-4 h-4" aria-hidden="true" />
          {t('teacher.presentation.revealAll')}
        </button>
      )}
    </>
  );

  const announce = mode === 'teacher-present' && announcing && (
    <div className="absolute inset-x-0 top-16 z-10 flex justify-center px-4 pointer-events-none">
      <div className="text-center bg-brand-900/95 rounded-2xl shadow-2xl px-5 py-3 max-w-[90%]">
        <p className="text-brand-300 text-xs font-semibold">{t('teacher.presentation.nowPlaying')}</p>
        <p className="text-white text-lg font-extrabold tracking-tight">{current.composition_name}</p>
        <p className="text-brand-200 text-sm">{current.student_name}</p>
      </div>
    </div>
  );

  const playlistHeader = (
    <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-border-subtle shrink-0">
      <span className="text-text-main text-sm font-bold inline-flex items-center gap-2">
        <ListMusic className="w-4 h-4 text-accent-500" aria-hidden="true" />
        {t('teacher.presentation.submissions', { count: playlistLength })}
      </span>
      {isTeacherMode && feedbackStatusToggle}
    </div>
  );

  // ── Liggend ──
  if (landscape) {
    const showVisualFull = hasVisual && !montageOpen;
    return (
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t('teacher.presentation.title')}
        className="fixed inset-0 z-50 bg-brand-900 flex"
      >
        <div className="relative flex-1 min-w-0">
          {!ready && <div className="absolute inset-0 flex flex-col">{status}</div>}
          {ready && showVisualFull && <div className="absolute inset-0 flex items-center justify-center">{visual}</div>}
          {ready && !showVisualFull && (
            <div className="absolute inset-x-2 top-[60px] bottom-[72px] flex gap-2">
              {hasVisual && <div className="w-[42%] shrink-0 min-h-0 flex items-center justify-center">{visual}</div>}
              <div className="flex-1 min-w-0 min-h-0 rounded-2xl bg-bg-surface overflow-hidden">{timelineNode}</div>
            </div>
          )}

          {/* Kop: titel-pill + knoppen, zwevend op het beeld */}
          <div className="absolute top-0 inset-x-0 z-20 flex items-start justify-between gap-2 p-2 pointer-events-none">
            <div className="min-w-0 pointer-events-auto">{pill}</div>
            <div className="flex items-center gap-1.5 shrink-0 pointer-events-auto">{headerButtons(overlayIconBtn)}</div>
          </div>

          {announce}

          {/* Complimenten: achter één knop */}
          {canCompliment && complimentOpen && !showFeedbackRow && (
            <div className="absolute bottom-[72px] left-1/2 -translate-x-1/2 z-30 w-[min(600px,calc(100%-1rem))] rounded-2xl bg-brand-900/95 backdrop-blur-sm shadow-2xl pb-2">
              <QuickStickers key={current.id} submission={current} onSave={(feedback) => onSetFeedback!(current.id, feedback)} />
            </div>
          )}

          {/* Eén balk onderin */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 max-w-[calc(100%-1rem)] overflow-x-auto rounded-full bg-brand-900/85 backdrop-blur-sm shadow-2xl">
            <div className="flex items-center gap-1.5 px-2 py-1 w-max">
              {rewindBtn}
              {prevBtn}
              {playBtn}
              {nextBtn}
              {autoAdvanceBtn}
              {canCompliment && (
                <button
                  onClick={() => setComplimentOpen((v) => !v)}
                  aria-expanded={complimentOpen}
                  className={cn(barBtn, complimentOpen ? 'bg-accent-400 text-accent-900' : 'bg-brand-800 text-brand-100 hover:text-white')}
                >
                  <Star className="w-4 h-4" aria-hidden="true" />
                  {t('mobile.presentation.compliment')}
                </button>
              )}
              {feedbackBtn('')}
              {revealBtns('')}
              {montageBtn('')}
            </div>
          </div>

          {/* Randknop: inzendingen terughalen */}
          {hasPlaylistUi && !sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(true)}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-11 min-h-[88px] bg-bg-surface rounded-l-xl shadow-2xl flex flex-col items-center justify-center gap-1"
              aria-label={t('teacher.presentation.openPlaylist')}
            >
              <PanelRightOpen className="w-5 h-5 text-text-muted" aria-hidden="true" />
              <span className="text-xs font-bold text-text-main">{index + 1}/{playlistLength}</span>
            </button>
          )}
        </div>

        {/* Peer: sterren rechts naast het beeld */}
        {ratingSlot && (
          <aside className="w-[min(360px,44%)] shrink-0 bg-bg-surface overflow-y-auto p-4">{ratingSlot}</aside>
        )}

        {/* Paneel van rechts: inzendingen of de volledige feedback */}
        {((hasPlaylistUi && sidebarOpen) || (showFeedbackRow && canFeedback)) && (
          <>
            <div
              className="absolute inset-0 z-30 bg-brand-900/50"
              onClick={() => { setSidebarOpen(false); setShowFeedbackRow(false); }}
              aria-hidden="true"
            />
            <aside className="absolute inset-y-0 right-0 z-40 w-[min(380px,88%)] bg-bg-surface shadow-2xl flex flex-col">
              <div className="flex items-center justify-end shrink-0">
                <div className="flex-1 min-w-0">
                  {showFeedbackRow && canFeedback
                    ? <p className="px-4 text-sm font-bold text-text-main">{t('mobile.presentation.feedbackTitle')}</p>
                    : playlistHeader}
                </div>
                <button
                  onClick={() => { setSidebarOpen(false); setShowFeedbackRow(false); }}
                  className="w-11 h-11 shrink-0 flex items-center justify-center text-text-muted hover:text-text-main"
                  aria-label={t('mobile.presentation.closePanel')}
                >
                  <PanelRightClose className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              {showFeedbackRow && canFeedback ? (
                <div className="flex-1 min-h-0 overflow-y-auto">
                  <FeedbackPanel key={current.id} submission={current} onSave={(feedback) => onSetFeedback!(current.id, feedback)} />
                </div>
              ) : playlistList}
            </aside>
          </>
        )}
      </div>
    );
  }

  // ── Staand ──
  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t('teacher.presentation.title')}
      className="fixed inset-0 z-50 bg-brand-900 flex flex-col"
    >
      <div className="shrink-0 flex items-center gap-1 px-2 py-2">
        <div className="flex-1 min-w-0">{pill}</div>
        {headerButtons(cn(iconBtn, 'hover:bg-brand-800'))}
      </div>

      <div className="relative flex-1 min-h-0 overflow-y-auto">
        {announce}
        {!ready && <div className="min-h-[260px] flex flex-col">{status}</div>}
        {ready && (
          <>
            {hasVisual ? (
              <div className={cn('w-full', storyboard ? 'aspect-video' : 'aspect-[3/2] max-h-[46dvh]')}>{visual}</div>
            ) : (
              <div className="mx-2 h-[clamp(180px,32dvh,300px)] rounded-2xl bg-bg-surface overflow-hidden">{timelineNode}</div>
            )}

            {/* Titel: niet afgekapt, mag over twee regels */}
            <div className="px-4 pt-3">
              <h2 className="text-lg font-extrabold tracking-tight text-white break-words">{current.composition_name}</h2>
              {showNames && current.student_name && (
                <p className="text-sm text-brand-300">{t('common.by').toLowerCase()} {current.student_name}</p>
              )}
              {reviewMeta && (
                <p className="text-xs text-brand-300 mt-0.5">
                  {reviewMeta.formattedDate} · {reviewMeta.trackCount} {t('common.tracks').toLowerCase()} · {reviewMeta.clipCount} {t('common.clips').toLowerCase()}
                </p>
              )}
            </div>

            {ratingSlot && (
              <div className="mx-3 mt-3 rounded-xl bg-bg-surface shadow-xl p-4">{ratingSlot}</div>
            )}

            {canCompliment && !showFeedbackRow && (
              <QuickStickersRowContext.Provider value>
                <QuickStickers key={current.id} submission={current} onSave={(feedback) => onSetFeedback!(current.id, feedback)} />
              </QuickStickersRowContext.Provider>
            )}

            {(hasVisual || canFeedback || canReveal) && (
              <div className="px-3 mt-3 flex flex-wrap gap-2">
                {montageBtn('flex-1 justify-center rounded-xl text-sm')}
                {feedbackBtn('flex-1 justify-center rounded-xl text-sm')}
                {revealBtns('flex-1 justify-center rounded-xl text-sm')}
              </div>
            )}

            {hasVisual && montageOpen && (
              <div className="mx-2 mt-3 h-[clamp(200px,36dvh,300px)] rounded-2xl bg-bg-surface overflow-hidden">{timelineNode}</div>
            )}

            {showFeedbackRow && canFeedback && (
              <div className="mx-3 mt-3 rounded-xl overflow-hidden">
                <FeedbackPanel key={current.id} submission={current} onSave={(feedback) => onSetFeedback!(current.id, feedback)} />
              </div>
            )}
            <div className="h-4" aria-hidden="true" />
          </>
        )}
      </div>

      {/* La met inzendingen: kijkt een stukje uit, tik op de greep = open */}
      {hasPlaylistUi && (
        <div className="relative shrink-0 h-[156px]">
          {sidebarOpen && (
            <div className="fixed inset-0 z-20 bg-brand-900/50" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
          )}
          <div
            className="absolute inset-x-0 bottom-0 z-30 rounded-t-2xl bg-bg-surface shadow-2xl flex flex-col transition-[height] duration-300"
            style={{ height: sidebarOpen ? '68dvh' : '156px' }}
          >
            <button
              onClick={() => setSidebarOpen((v) => !v)}
              aria-expanded={sidebarOpen}
              aria-label={t('teacher.presentation.togglePlaylist')}
              className="w-full h-6 shrink-0 flex items-center justify-center"
            >
              <span className="block w-10 h-1.5 rounded-full bg-neutral-300" aria-hidden="true" />
            </button>
            {playlistHeader}
            {playlistList}
          </div>
        </div>
      )}

      {/* Transport */}
      <div className="shrink-0 flex items-center justify-center gap-3 px-4 py-2.5 border-t border-brand-800">
        {prevBtn}
        {rewindBtn}
        {playBtn}
        {autoAdvanceBtn}
        {nextBtn}
      </div>
    </div>
  );
}

export default PresentationSurfacePhone;
