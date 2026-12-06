/**
 * PresentationSurface — hét universele presentatiescherm (fase 2).
 *
 * Eén oppervlak voor vier situaties, gestuurd door `mode`:
 * - 'teacher-present': digibord-presentatie van een klas-playlist
 *   (zijpaneel, doorspelen, aankondigingsoverlay, feedbackrij)
 * - 'teacher-review': docent bekijkt één inzending (montagelijn default
 *   uitgeklapt, metadata-regel, feedbackrij)
 * - 'public': publieke luisterlink (geen feedback; bij een album-playlist
 *   van >1 items wél het zijpaneel + doorspelen, zonder status-toggle)
 * - 'peer': leerling beoordeelt anoniem (ratingSlot onder de kaart,
 *   geen namen)
 *
 * Mockup-besluiten (Bert, 17-7): donkere brand-900 achtergrond met lichte
 * inhoudskaart · zijpaneel volledig in/uit schuifbaar met randknop ·
 * fullscreen-knop altijd aanwezig (browser-Fullscreen API) · montagelijn-
 * toggle alleen bij beeld-vormen (bij vrij/template ís de tijdlijn de
 * visual). Audio via useCompositionPlayback (fase 1-fundament).
 *
 * ── WAT STAAT AAN PER MODUS (snel naslag; nog geen aparte config-tabel) ──
 * Er is (nog) géén los config-bestand; de per-modus-schakelaars staan hier als
 * afgeleide booleans + useState-defaults. Zoek naar deze plekken om te tweaken:
 *   • `isTeacherMode` (teacher-present + teacher-review) — docent-only knoppen
 *     (feedbackrij, feedback-status-toggle).
 *   • `hasPlaylistUi` (teacher-present + public, playlist > 1) — zijpaneel,
 *     prev/next, "Doorspelen".
 *   • `hasVisual` (storyboard/praatplaat/afbeelding) — montagelijn-toggle-knop.
 *   • `showNames` (alles behalve peer) — leerlingnamen.
 *   • defaults in useState: `autoAdvance` (Doorspelen, default UIT), `montageOpen`
 *     (default open in teacher-review), `sidebarOpen` (default open, behalve
 *     op een smal scherm < 640px: dan dicht en als overlay), `announcing`
 *     (default aan in teacher-present).
 *   • fullscreen-effect: klapt montage + zijpaneel dicht bij het ingaan.
 *   • `hiddenSpotIds` (raad-de-plek, migratie 047) — inzendingen waarvan de
 *     plek NIET op de plaat staat. Docent-modi krijgen "Toon plek" / "Alle
 *     plekken" in de onderbalk; peer en public kunnen niet onthullen. Het
 *     zijpaneel blijft dan open in fullscreen (het is de enige weg naar een
 *     soundscape zolang er geen plekken op de plaat staan).
 *   • `immersive` (fullscreen + beeld-vorm + montage dicht) — kaart, beeldzone
 *     en titelregel donker, zodat alleen het beeld oplicht op het digibord.
 * Een echte centrale MODE_CONFIG-tabel is een latere verbetering (zie
 * HANDLEIDING-BEHEER §4b).
 */

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import {
  X, Play, Pause, SkipBack, ListMusic, Loader2,
  Repeat, Star, PanelRightClose, PanelRightOpen, Music, Rows3,
  Maximize, Minimize, Film, ImageIcon, AlertCircle, RefreshCw, MapPin, MapPinned,
  ChevronLeft, ChevronRight,
} from 'lucide-react';
import type { Submission } from '../../hooks/useSubmissions';
import { getReviewStatus } from '../../hooks/useSubmissions';
import type { FeedbackSticker } from '../../lib/submissions';
import { Timeline } from '../studio/Timeline';
import { StoryboardViewer } from '../ui/StoryboardViewer';
import { PraatplaatMarker } from '../ui/PraatplaatMarker';
import { PraatplaatSpot } from '../praatplaat/PraatplaatSpot';
import FittedImage from './FittedImage';
import { PhoneStoryboardImage } from './PhoneStoryboardImage';
import { clusterSubmissions, type SpotCluster } from '../../utils/praatplaatClustering';
import { FeedbackPanel } from '../teacher/FeedbackPanel';
import { QuickStickers } from './QuickStickers';
import { useCompositionPlayback } from '../../hooks/useCompositionPlayback';
import { useDerivedBeat } from '../../hooks/useBeatFrame';
import { getActiveImageIndex } from '../../utils/storytelling';
import { useFullscreen, isDocumentFullscreen } from '../../hooks/useFullscreen';
import { useModalBehavior } from '../../hooks/useModalBehavior';
import { DEFAULT_BPM } from '../../constants/config';
import { normalizeBpm } from '../../utils/audio';
import { resolveStoryboard } from '../../utils/resolveStoryboard';
import { cn } from '../../utils/cn';
import { withSequenceSamples } from '../../utils/sequencer';
import { isSpotVisible, toggleRevealed } from '../../utils/spotVisibility';
import { useSampleThemes } from '../../hooks/useSampleThemes';
import { usePhoneLayout, isPhoneLayout } from '../../hooks/usePhoneLayout';

export type PresentationMode = 'teacher-present' | 'teacher-review' | 'public' | 'peer';

interface PresentationSurfaceProps {
  /** Af te spelen inzendingen (1..n); zijpaneel en pijlen alleen bij n>1 */
  playlist: Submission[];
  mode: PresentationMode;
  onClose: () => void;
  /** Docent-feedback opslaan (docent-modi — toont de feedbackrij-knop) */
  onSetFeedback?: (
    id: string,
    feedback: { sticker: FeedbackSticker | null; level: number | null; text: string | null }
  ) => Promise<void>;
  /** Totaal ontvangen peer-sterren per inzending (zijpaneel, migratie 030) */
  peerStars?: Map<string, number>;
  /** Peer-modus: sterren-rij + versturen-knop, gerenderd onder de kaart */
  ratingSlot?: ReactNode;
  /** true = loop-instelling van de compositie respecteren (review/public) */
  respectLoop?: boolean;
  /**
   * Praatplaat-bord (M5): één vaste plaat als visual met klikbare, geclusterde
   * spots voor álle playlist-items (klik = die inzending afspelen). Posities
   * komen uit composition_data.praatplaatPosition van elk item.
   */
  interactiveBoard?: { imageUrl: string; name: string } | null;
  /** Ververs de playlist-bron (I7): toont een ververs-knop in de kopbalk;
   *  de eigenaar pollt daarnaast zelf en levert nieuwe items via `playlist`. */
  onRefresh?: () => void;
  /**
   * Raad-de-plek (migratie 047): ids van inzendingen waarvan de plek verborgen
   * is ("Plekken tonen" uit). Die plekken staan nergens op de plaat tot de
   * docent ze onthult; in peer/public is er geen onthul-knop.
   */
  hiddenSpotIds?: ReadonlySet<string> | null;
}

// Kort genoeg om niet te storen (de donkere overlay dimt ook de montagelijn —
// dat oogde als "grijs laden", wens Bert 18-7), lang genoeg voor concert-gevoel
const ANNOUNCE_MS = 1200;

/** Smal scherm (onder het sm-breekpunt, 640px): telefoon in portret. */
function isNarrowViewport(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(max-width: 639px)').matches;
}

/** Spot-item op het praatplaat-bord: playlist-index + positie (M5) */
interface BoardSpotItem {
  index: number;
  id: string;
  student_name: string;
  position_x: number;
  position_y: number;
}

/** Vorm-icoontje voor een zijpaneel-rij: storyboard / afbeelding / alleen geluid */
function shapeIconFor(submission: Submission) {
  const data = submission.composition_data;
  if (data?.storyboardId) return Film;
  if (data?.praatplaat?.imageUrl || data?.praatplaatPosition) return ImageIcon;
  return Music;
}

export function PresentationSurface({
  playlist,
  mode,
  onClose,
  onSetFeedback,
  peerStars,
  ratingSlot,
  respectLoop = false,
  interactiveBoard = null,
  onRefresh,
  hiddenSpotIds = null,
}: PresentationSurfaceProps) {
  const { t } = useTranslation();

  // --- Modus-afgeleide features ---
  const isTeacherMode = mode === 'teacher-present' || mode === 'teacher-review';
  // Zijpaneel + prev/next ook in de publieke albumviewer (I1, wens Bert 19-7):
  // dit is hetzelfde universele presentatiescherm, alleen zonder docent-feedback.
  const hasPlaylistUi = (mode === 'teacher-present' || mode === 'public') && playlist.length > 1;
  const showNames = mode !== 'peer';

  const [index, setIndex] = useState(0);
  // "Doorspelen" staat standaard UIT — alleen aan als de docent er bewust op
  // klikt (wens Bert, testronde 6).
  const [autoAdvance, setAutoAdvance] = useState(false);
  // Zijpaneel: standaard open, behalve op een smal scherm (< sm, telefoon) —
  // daar schuift het als overlay over de kaart en start het dicht
  // (PRAATPLAAT-MOBIEL, 6-10).
  // Telefoon (staand én liggend): eigen indeling, zie renderPhone() onderaan.
  // Desktop, tablet en digibord (phone === null) blijven precies zoals ze waren.
  const phone = usePhoneLayout();
  const [sidebarOpen, setSidebarOpen] = useState(() => !isNarrowViewport() && !isPhoneLayout());
  // Telefoon: complimenten (liggend achter één knop) — dicht bij elke wissel
  const [complimentOpen, setComplimentOpen] = useState(false);
  const [showFeedbackRow, setShowFeedbackRow] = useState(false);
  const [feedbackStatusOn, setFeedbackStatusOn] = useState(false);
  // Montagelijn: docent-review start uitgeklapt (opbouw zien), rest ingeklapt
  const [montageOpen, setMontageOpen] = useState(mode === 'teacher-review');
  const [announcing, setAnnouncing] = useState(mode === 'teacher-present');
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Auto-play na een (auto-)wissel zodra de samples geladen zijn
  const pendingAutoPlayRef = useRef(false);

  // Geluidsnamen van niet-basis-thema's: laad de thema's van de hele playlist
  const playlistSamples = useMemo(
    () => playlist.flatMap((s) => s.composition_data?.samples ?? []),
    [playlist],
  );
  useSampleThemes(playlistSamples);

  // Raad-de-plek: wat de docent in deze presentatie al onthuld heeft
  // (sessie-state, bewust niet opgeslagen — de instelling zelf blijft "uit").
  const [revealedIds, setRevealedIds] = useState<ReadonlySet<string>>(() => new Set());
  const [revealAll, setRevealAll] = useState(false);
  const spotVisible = useCallback(
    (id: string) => isSpotVisible(id, hiddenSpotIds, { revealAll, revealedIds }),
    [hiddenSpotIds, revealAll, revealedIds],
  );
  // Zijn er in deze playlist plekken die verborgen kúnnen zijn?
  const hasHiddenSpots = useMemo(
    () => !!hiddenSpotIds && playlist.some((s) => hiddenSpotIds.has(s.id) && !!s.composition_data?.praatplaatPosition),
    [hiddenSpotIds, playlist],
  );
  // In fullscreen het zijpaneel open laten zolang de lijst de enige ingang is
  const keepSidebarRef = useRef(false);

  const current = playlist[index];
  const data = current?.composition_data;
  const totalBeats = data?.totalBeats ?? 32;
  const bpm = normalizeBpm(data?.bpm ?? DEFAULT_BPM);
  // Bord-stand overrulet de per-item visual (de plaat is voor alle items gelijk)
  const storyboard = interactiveBoard ? null : resolveStoryboard(data);
  const praatplaatImage = interactiveBoard ? null : (data?.praatplaat?.imageUrl ?? null);
  const hasVisual = Boolean(interactiveBoard || storyboard || praatplaatImage);
  // Bij vrij/template ís de tijdlijn de visual: altijd tonen, geen toggle
  const showTimeline = !hasVisual || montageOpen;

  // index/autoAdvance in refs voor callbacks (voorkomt stale closures);
  // gesynct in een effect (refs niet beschrijven tijdens render)
  const indexRef = useRef(index);
  const autoAdvanceRef = useRef(autoAdvance);
  const playlistLengthRef = useRef(playlist.length);
  useEffect(() => {
    indexRef.current = index;
    autoAdvanceRef.current = autoAdvance;
    playlistLengthRef.current = playlist.length;
  }, [index, autoAdvance, playlist.length]);

  const goTo = useCallback((nextIndex: number, autoPlay: boolean) => {
    if (nextIndex < 0 || nextIndex >= playlistLengthRef.current) return;
    pendingAutoPlayRef.current = autoPlay;
    setIndex(nextIndex);
    setComplimentOpen(false);
  }, []);

  // Gedeeld afspeel-fundament (fase 1): laden per item, transport,
  // beat-tracking en einde-afspelen. onEnded drijft de auto-advance.
  const handleEnded = useCallback(() => {
    if (autoAdvanceRef.current && indexRef.current + 1 < playlistLengthRef.current) {
      goTo(indexRef.current + 1, true);
    }
  }, [goTo]);

  const {
    state: playbackState,
    getBeat,
    loadingProgress,
    errorMessage,
    play: playComposition,
    pause: pauseComposition,
    stop: stopComposition,
    seek: seekComposition,
  } = useCompositionPlayback(data ?? null, { respectLoop, onEnded: handleEnded });

  // V2 Fase 1: de afspeelpositie gaat niet meer door React-state. De tijdlijn
  // leest `getBeat` per frame; het storyboard rendert alleen opnieuw wanneer
  // het ACTIEVE BEELD wisselt (een paar keer per compositie).
  const storyboardImageCount = storyboard?.images.length ?? 0;
  const storyboardSections = data?.sections;
  const activeImageIndex = useDerivedBeat(
    (beat) => getActiveImageIndex(beat, totalBeats, storyboardImageCount, storyboardSections ?? []),
    getBeat,
  );

  // Geen samples = niets af te spelen: eerlijke foutstaat (geen maskering)
  const noSamples = (data?.samples?.length ?? 0) === 0;
  const effectiveState = noSamples ? 'error' : playbackState;
  const isPlaying = effectiveState === 'playing';
  const isLoading = effectiveState === 'loading' || effectiveState === 'idle';

  // --- Auto-play na wissel: zodra het nieuwe item geladen is ---
  useEffect(() => {
    if (playbackState !== 'ready' || !pendingAutoPlayRef.current) return;
    pendingAutoPlayRef.current = false;
    // Eén tick uitstellen (set-state-in-effect) — hoorbaar identiek
    const timer = setTimeout(() => playComposition(0), 0);
    return () => clearTimeout(timer);
  }, [playbackState, playComposition]);

  // --- Aankondigingsoverlay per wissel (alleen digibord-presentatie) ---
  useEffect(() => {
    if (mode !== 'teacher-present') return;
    const showTimer = setTimeout(() => setAnnouncing(true), 0);
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    announceTimerRef.current = setTimeout(() => setAnnouncing(false), ANNOUNCE_MS);
    return () => {
      clearTimeout(showTimer);
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, [index, mode]);

  const handlePlayPause = useCallback(() => {
    if (playbackState === 'playing') {
      pauseComposition();
    } else if (playbackState === 'ready' || playbackState === 'paused') {
      playComposition();
    }
  }, [playbackState, playComposition, pauseComposition]);

  const handleClose = useCallback(() => {
    stopComposition();
    onClose();
  }, [stopComposition, onClose]);

  // Escape-guard: in fullscreen verlaat Escape éérst fullscreen
  // (browsergedrag) — dan mag het scherm niet óók dichtklappen.
  const handleEscapeClose = useCallback(() => {
    if (isDocumentFullscreen()) return;
    handleClose();
  }, [handleClose]);

  // Dialog-gedrag: Escape, focus-trap, scroll-lock (zelfde garanties als de
  // oude oppervlakken). autoFocus uit: focus niet ongevraagd verplaatsen.
  const dialogRef = useModalBehavior(handleEscapeClose, { autoFocus: false });
  const { isFullscreen, isSupported: fullscreenSupported, toggle: toggleFullscreen } = useFullscreen(dialogRef);

  // Fullscreen zonder montagelijn = "alleen het beeld": de lichte inhoudskaart en
  // beeldzone worden donker, zodat er op een breed scherm geen witte balken naast
  // het beeld staan (B2, testronde lancering: beeld 2082px in een kaart van 3416px).
  // Klapt de docent de montagelijn alsnog open, dan is de tijdlijn een licht
  // component en hoort de kaart weer licht te zijn — vandaar !showTimeline.
  const immersive = isFullscreen && hasVisual && !showTimeline;

  // Fullscreen = "alleen het beeld" (wens Bert, testronde 6 / G5): bij het
  // ingaan van fullscreen klapt de montagelijn dicht en het zijpaneel in, zodat
  // op het digibord standaard alleen het beeld op de donkere achtergrond staat.
  // De docent kan beide daarna weer openen (blijft dan open — deze sync loopt
  // alleen op de fullscreen-overgang). setMontageOpen(false) is veilig zonder
  // visual: showTimeline valt dan terug op !hasVisual (tijdlijn blijft zichtbaar).
  useEffect(() => {
    if (!isFullscreen) return;
    const timer = setTimeout(() => {
      setMontageOpen(false);
      if (!keepSidebarRef.current) setSidebarOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [isFullscreen]);

  // --- Toetsenbord: spatie = play/pauze, pijlen = wisselen, F = fullscreen
  // (Escape loopt via useModalBehavior met fullscreen-guard) ---
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
      if (e.key === ' ') { e.preventDefault(); handlePlayPause(); }
      if (e.key === 'ArrowRight') goTo(indexRef.current + 1, playbackState === 'playing');
      if (e.key === 'ArrowLeft') goTo(indexRef.current - 1, playbackState === 'playing');
      if (e.key === 'f' || e.key === 'F') { void toggleFullscreen(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handlePlayPause, goTo, playbackState, toggleFullscreen]);

  // Alle praatplaat-posities (snapshots) voor de kaart-visual — zonder de
  // plekken die verborgen zijn (raad-de-plek)
  const praatplaatSpots = useMemo(() =>
    playlist
      .map((s, i) => ({ i, pos: s.composition_data?.praatplaatPosition, id: s.id }))
      .filter((x): x is { i: number; pos: { x: number; y: number }; id: string } => !!x.pos && spotVisible(x.id)),
  [playlist, spotVisible]);

  // --- Bord-stand (M5): geclusterde klikbare spots over de hele playlist ---
  const [dropdownCluster, setDropdownCluster] = useState<SpotCluster<BoardSpotItem> | null>(null);
  const boardClusters = useMemo(() => {
    if (!interactiveBoard) return [];
    const positioned: BoardSpotItem[] = playlist
      .map((s, i) => {
        const pos = s.composition_data?.praatplaatPosition;
        // Verborgen plek = geen spot, dus ook geen tooltip of clusterkeuze
        return pos && spotVisible(s.id)
          ? { index: i, id: s.id, student_name: s.student_name, position_x: pos.x, position_y: pos.y }
          : null;
      })
      .filter((p): p is BoardSpotItem => p !== null);
    return clusterSubmissions(positioned);
  }, [interactiveBoard, playlist, spotVisible]);

  const handleBoardItem = useCallback((item: BoardSpotItem) => {
    setDropdownCluster(null);
    if (item.index === indexRef.current) {
      handlePlayPause();
    } else {
      goTo(item.index, true);
    }
  }, [handlePlayPause, goTo]);

  const handleBoardSpot = useCallback((cluster: SpotCluster<BoardSpotItem>) => {
    if (cluster.submissions.length === 1) {
      handleBoardItem(cluster.submissions[0]);
    } else {
      setDropdownCluster(cluster);
    }
  }, [handleBoardItem]);

  // Metadata-regel (docent-review): datum + tracks/clips/samples
  const reviewMeta = useMemo(() => {
    if (mode !== 'teacher-review' || !current) return null;
    const tracks = data?.tracks ?? [];
    const formattedDate = new Date(current.created_at).toLocaleDateString(t('common.dateLocale'), {
      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
    });
    return {
      formattedDate,
      trackCount: tracks.filter((tr) => tr.clips?.length > 0).length,
      clipCount: tracks.reduce((total, track) => total + (track.clips?.length || 0), 0),
      sampleCount: data?.samples?.length ?? 0,
    };
  }, [mode, current, data, t]);

  // --- Raad-de-plek: onthullen (alleen docent-modi) ---
  const canReveal = isTeacherMode && hasHiddenSpots;
  const currentSpotHidden = !!current
    && !!hiddenSpotIds?.has(current.id)
    && !!current.composition_data?.praatplaatPosition;
  const currentRevealed = !!current && currentSpotHidden && spotVisible(current.id);
  useEffect(() => {
    keepSidebarRef.current = hasHiddenSpots && !revealAll;
  }, [hasHiddenSpots, revealAll]);

  const handleRevealCurrent = useCallback(() => {
    setDropdownCluster(null);
    setRevealedIds((prev) => toggleRevealed(prev, playlist[indexRef.current]?.id ?? ''));
  }, [playlist]);

  const handleRevealAll = useCallback(() => {
    setDropdownCluster(null);
    setRevealAll((v) => !v);
  }, []);

  if (!current) return null;

  // --- Gedeelde bouwstenen (desktop én telefoon) ---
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
      {effectiveState === 'error' && (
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

  const boardImage = interactiveBoard ? (
    <FittedImage src={interactiveBoard.imageUrl} alt={interactiveBoard.name} imageClassName="rounded-xl">
      {boardClusters.map((cluster, i) => (
        <PraatplaatSpot
          key={i}
          submissions={cluster.submissions}
          x={cluster.x}
          y={cluster.y}
          isPlaying={isPlaying && cluster.submissions.some((s) => s.index === index)}
          onClick={() => handleBoardSpot(cluster)}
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
                onClick={() => handleBoardItem(item)}
                className="w-full text-left px-4 py-2 text-sm text-text-main hover:bg-accent-50 transition-colors truncate"
              >
                {item.student_name}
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
                if (phone || isNarrowViewport()) setSidebarOpen(false);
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
                <span className="block text-xs truncate text-text-muted">{s.student_name}</span>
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

  // --- Telefoon (voorstel 10, mobiele audit) ---------------------------------
  // Liggend: het beeld vult het scherm; kop en één balk onderin zweven erop.
  // Inzendingen schuiven van rechts over het beeld en gaan dicht na een keuze.
  // Staand: beeld bovenaan, titel en complimenten eronder, inzendingen in een
  // la van onderen. Alle vier de modi lopen door deze ene indeling.
  const renderPhone = () => {
    const landscape = phone === 'landscape';
    const ready = !isLoading && effectiveState !== 'error';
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
        {hasPlaylistUi && <span className="text-brand-300 shrink-0">· {index + 1}/{playlist.length}</span>}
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
        disabled={index + 1 >= playlist.length}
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
        {canReveal && playlist.length > 1 && (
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
          {t('teacher.presentation.submissions', { count: playlist.length })}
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
            {!ready && <div className="absolute inset-0 flex flex-col">{renderStatus(true)}</div>}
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
                <span className="text-xs font-bold text-text-main">{index + 1}/{playlist.length}</span>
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
          {!ready && <div className="min-h-[260px] flex flex-col">{renderStatus(true)}</div>}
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
                <QuickStickers key={current.id} variant="row" submission={current} onSave={(feedback) => onSetFeedback!(current.id, feedback)} />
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
  };

  if (phone) return renderPhone();

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t('teacher.presentation.title')}
      className="fixed inset-0 z-50 bg-brand-900 flex flex-col"
    >
      {/* Kopbalk */}
      <div className="flex items-center justify-between px-4 py-2.5 shrink-0 gap-2">
        {/* "Nu te horen"-pill */}
        <span className="inline-flex items-center gap-2 bg-brand-800/80 text-brand-100 text-sm font-semibold rounded-full px-4 py-1.5 min-w-0">
          <Music className="w-4 h-4 text-accent-400 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {t('teacher.presentation.nowPlaying')}: {showNames && current.student_name
              ? current.student_name
              : current.composition_name}
          </span>
          {hasPlaylistUi && (
            <span className="text-brand-300 shrink-0">· {index + 1}/{playlist.length}</span>
          )}
        </span>

        <div className="flex items-center gap-1 shrink-0">
          {onRefresh && (
            <button
              onClick={onRefresh}
              className="p-2 text-brand-300 hover:text-white rounded-lg hover:bg-brand-800 transition-colors"
              title={t('teacher.presentation.refresh')}
            >
              <RefreshCw className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
          {hasVisual && (
            <button
              onClick={() => setMontageOpen((v) => !v)}
              aria-pressed={montageOpen}
              className={cn(
                'p-2 rounded-lg transition-colors',
                montageOpen ? 'text-accent-400 bg-brand-800' : 'text-brand-300 hover:text-white hover:bg-brand-800'
              )}
              title={t('teacher.presentation.montageLine')}
            >
              <Rows3 className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
          {hasPlaylistUi && (
            <button
              onClick={() => setSidebarOpen((v) => !v)}
              className="p-2 text-brand-300 hover:text-white rounded-lg hover:bg-brand-800 transition-colors"
              title={t('teacher.presentation.togglePlaylist')}
            >
              {sidebarOpen ? <PanelRightClose className="w-5 h-5" aria-hidden="true" /> : <PanelRightOpen className="w-5 h-5" aria-hidden="true" />}
            </button>
          )}
          {fullscreenSupported && (
            <button
              onClick={() => void toggleFullscreen()}
              className="p-2 text-brand-300 hover:text-white rounded-lg hover:bg-brand-800 transition-colors"
              title={isFullscreen ? t('teacher.presentation.exitFullscreen') : t('teacher.presentation.fullscreen')}
            >
              {isFullscreen ? <Minimize className="w-5 h-5" aria-hidden="true" /> : <Maximize className="w-5 h-5" aria-hidden="true" />}
            </button>
          )}
          <button
            onClick={handleClose}
            className="p-2 text-brand-300 hover:text-white rounded-lg hover:bg-brand-800 transition-colors"
            aria-label={t('common.close')}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex min-h-0 relative">
        {/* Hoofdpodium */}
        <div className="flex-1 flex flex-col min-w-0 relative">
          {/* Aankondiging (concert-gevoel, alleen presentatie).
              Bewust GEEN vlakdekkende waas meer: die dimde de hele kaart —
              inclusief de montagelijn — en las als "grijs aan het laden"
              (bevinding Bert, testronde 4). Nu een zwevende kaart die zichzelf
              donker maakt; de inhoud eronder blijft helder en leesbaar. */}
          {mode === 'teacher-present' && announcing && (
            <div className="absolute inset-x-0 top-6 z-10 flex justify-center px-6 pointer-events-none">
              <div className="text-center bg-brand-900/95 rounded-2xl shadow-2xl px-8 py-5 max-w-lg">
                <Music className="w-8 h-8 text-accent-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-brand-300 text-sm font-semibold mb-1">{t('teacher.presentation.nowPlaying')}</p>
                <p className="text-white text-2xl sm:text-3xl font-extrabold tracking-tight">{current.composition_name}</p>
                <p className="text-brand-200 text-base mt-1">{current.student_name}</p>
              </div>
            </div>
          )}

          {/* Lichte inhoudskaart op het donkere podium */}
          <div className={cn(
            'flex-1 min-h-0 flex flex-col mx-3 rounded-2xl shadow-2xl overflow-hidden',
            immersive ? 'bg-brand-900' : 'bg-bg-surface'
          )}>
            {renderStatus(immersive)}

            {!isLoading && effectiveState !== 'error' && (
              <>
                {/* Praatplaat-bord (M5): vaste plaat + klikbare spots */}
                {interactiveBoard && (
                  <div className={cn('min-h-0 relative flex items-center justify-center p-3', immersive ? 'bg-brand-900' : 'bg-neutral-50', showTimeline ? 'flex-[2]' : 'flex-1')}>
                    {boardImage}
                  </div>
                )}

                {/* Visual per opdrachtvorm */}
                {storyboard && (
                  <div className={cn('min-h-0', immersive ? 'bg-brand-900' : 'bg-neutral-50', showTimeline ? 'flex-[2]' : 'flex-1')}>
                    <StoryboardViewer
                      storyboard={storyboard}
                      activeIndex={activeImageIndex}
                      totalBeats={totalBeats}
                      sections={data?.sections ?? []}
                      fill
                      isPlaying={isPlaying}
                      onPlayPause={handlePlayPause}
                      onStop={stopComposition}
                    />
                  </div>
                )}
                {!storyboard && praatplaatImage && (
                  <div className={cn('min-h-0 relative flex items-center justify-center p-3', immersive ? 'bg-brand-900' : 'bg-neutral-50', showTimeline ? 'flex-[2]' : 'flex-1')}>
                    {/* FittedImage: schaalt óók op (digibord) en de overlay ligt
                        precies over het beeld — ook op een staand telefoonscherm */}
                    <FittedImage src={praatplaatImage} alt={current.composition_name} imageClassName="rounded-xl">
                      {praatplaatSpots.map(({ i, pos, id }) => (
                        <PraatplaatMarker key={id} position={pos} active={i === index} />
                      ))}
                    </FittedImage>
                  </div>
                )}

                {/* Titelregel */}
                <div className={cn('px-4 sm:px-6 py-3 border-t shrink-0', immersive ? 'border-brand-800' : 'border-border-subtle')}>
                  <p className={cn('text-lg sm:text-xl font-extrabold tracking-tight truncate', immersive ? 'text-white' : 'text-text-main')}>
                    {current.composition_name}
                    {showNames && current.student_name && (
                      <span className={cn('font-medium', immersive ? 'text-brand-300' : 'text-text-muted')}> — {t('common.by').toLowerCase()} {current.student_name}</span>
                    )}
                  </p>
                  {reviewMeta && (
                    <p className={cn('text-sm mt-0.5', immersive ? 'text-brand-300' : 'text-text-muted')}>
                      {reviewMeta.formattedDate}
                      <span className="mx-2">·</span>
                      {reviewMeta.trackCount} {t('common.tracks').toLowerCase()}
                      <span className="mx-1.5">·</span>
                      {reviewMeta.clipCount} {t('common.clips').toLowerCase()}
                      <span className="mx-1.5">·</span>
                      {reviewMeta.sampleCount} {t('common.samples').toLowerCase()}
                    </p>
                  )}
                </div>

                {/* Montagelijn (meebewegende read-only tijdlijn) */}
                {showTimeline && (
                  <div className="flex-1 min-h-0 overflow-hidden border-t border-border-subtle">
                    {timelineNode}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Peer: sterren-rij + versturen (aangeleverd door de modal) */}
          {/* Op een smal scherm onder de kaart; breed staat hij rechts (2.6) */}
          {ratingSlot && (
            <div className="lg:hidden mx-3 mt-2 rounded-xl overflow-hidden bg-bg-surface shadow-xl max-h-[40dvh] overflow-y-auto p-4">
              {ratingSlot}
            </div>
          )}

          {/* Feedback met één tik tijdens het presenteren (mockup C2). Het
              volledige paneel hieronder (sterren, tekst) neemt het over
              zodra de docent het opent. */}
          {mode === 'teacher-present' && onSetFeedback && !showFeedbackRow && (
            <QuickStickers
              key={current.id}
              submission={current}
              onSave={(feedback) => onSetFeedback(current.id, feedback)}
            />
          )}

          {/* Docent-feedbackrij (hergebruik FeedbackPanel) */}
          {showFeedbackRow && onSetFeedback && (
            <div className="mx-3 mt-2 rounded-xl overflow-hidden">
              <FeedbackPanel
                key={current.id}
                submission={current}
                onSave={(feedback) => onSetFeedback(current.id, feedback)}
              />
            </div>
          )}

          {/* Onderbalk: transport + toggles */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 px-4 py-3 shrink-0">
            {/* Terug naar het begin — zelfde betekenis als in de studio en op
                het podium (wens Bert 19-7). Wisselen van compositie doe je in
                het zijpaneel, met ←/→ of via Doorspelen; de transportknoppen
                gaan altijd over de compositie die je nú hoort. */}
            <button
              onClick={() => seekComposition(0)}
              disabled={isLoading || effectiveState === 'error'}
              className="w-11 h-11 rounded-full bg-brand-800 hover:bg-brand-700 disabled:opacity-30 text-white flex items-center justify-center transition-colors"
              aria-label={t('transport.rewind')}
              title={t('transport.rewind')}
            >
              <SkipBack className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              onClick={handlePlayPause}
              disabled={isLoading || effectiveState === 'error'}
              className="w-14 h-14 rounded-full bg-accent-400 hover:bg-accent-500 disabled:opacity-60 text-white flex items-center justify-center shadow-lg shadow-accent-400/30 transition-all active:scale-95"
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
            {(hasPlaylistUi || canReveal || (isTeacherMode && onSetFeedback)) && (
              <div className="w-px h-8 bg-brand-700 mx-1" aria-hidden="true" />
            )}

            {hasPlaylistUi && (
              <button
                onClick={() => setAutoAdvance((v) => !v)}
                aria-pressed={autoAdvance}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold transition-colors',
                  autoAdvance ? 'bg-accent-400 text-accent-900' : 'bg-brand-800 text-brand-300 hover:text-white'
                )}
                title={t('teacher.presentation.autoAdvanceHint')}
              >
                <Repeat className="w-4 h-4" aria-hidden="true" />
                {t('teacher.presentation.autoAdvance')}
              </button>
            )}
            {/* Raad-de-plek: de klas heeft geraden → toon de plek van déze
                soundscape; aan het eind alle plekken. Grote tikdoelen: dit
                gebeurt op het digibord, met een vinger. */}
            {canReveal && currentSpotHidden && (
              <button
                onClick={handleRevealCurrent}
                disabled={revealAll}
                aria-pressed={currentRevealed}
                className={cn(
                  'inline-flex items-center gap-1.5 px-4 min-h-11 rounded-full text-sm font-bold transition-colors disabled:opacity-60',
                  currentRevealed ? 'bg-accent-400 text-accent-900' : 'bg-white text-brand-900 hover:bg-accent-100'
                )}
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                {t(currentRevealed && !revealAll ? 'teacher.presentation.hideSpot' : 'teacher.presentation.revealSpot')}
              </button>
            )}
            {canReveal && playlist.length > 1 && (
              <button
                onClick={handleRevealAll}
                aria-pressed={revealAll}
                className={cn(
                  'inline-flex items-center gap-1.5 px-4 min-h-11 rounded-full text-sm font-bold transition-colors',
                  revealAll ? 'bg-accent-400 text-accent-900' : 'bg-brand-800 text-brand-300 hover:text-white'
                )}
              >
                <MapPinned className="w-4 h-4" aria-hidden="true" />
                {t('teacher.presentation.revealAll')}
              </button>
            )}
            {isTeacherMode && onSetFeedback && (
              <button
                onClick={() => setShowFeedbackRow((v) => !v)}
                aria-pressed={showFeedbackRow}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold transition-colors',
                  showFeedbackRow ? 'bg-accent-400 text-accent-900' : 'bg-brand-800 text-brand-300 hover:text-white'
                )}
              >
                <Star className="w-4 h-4" aria-hidden="true" />
                {t('teacher.presentation.feedbackRow')}
              </button>
            )}
            {/* Open montage — zelfde toggle als bovenin, maar in de controls-rij
                waar de docent tóch al kijkt (G9, wens Bert 18-7). Ook in de
                deel-/albumweergave (public), niet alleen docent-modi (TR6).
                Alleen bij beeld-vormen: zonder beeld staat de montagelijn altijd open. */}
            {(isTeacherMode || mode === 'public') && hasVisual && (
              <button
                onClick={() => setMontageOpen((v) => !v)}
                aria-pressed={montageOpen}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold transition-colors',
                  montageOpen ? 'bg-accent-400 text-accent-900' : 'bg-brand-800 text-brand-300 hover:text-white'
                )}
              >
                <ListMusic className="w-4 h-4" aria-hidden="true" />
                {t(montageOpen ? 'teacher.presentation.closeMontage' : 'teacher.presentation.openMontage')}
              </button>
            )}
          </div>
        </div>

        {/* Peer op een breed scherm (podium v4, 2.6): links de soundscape,
            rechts de sterren — groot genoeg om rustig te luisteren en te kiezen */}
        {ratingSlot && (
          <aside className="hidden lg:flex w-[380px] shrink-0 flex-col bg-bg-surface rounded-2xl my-3 mr-3 shadow-2xl overflow-y-auto p-5">
            {ratingSlot}
          </aside>
        )}

        {/* Playlist-zijpaneel (licht, mockup-stijl) */}
        {hasPlaylistUi && sidebarOpen && (
          <aside className="w-64 sm:w-72 shrink-0 bg-bg-surface rounded-2xl my-3 mr-3 shadow-2xl flex flex-col overflow-hidden max-sm:absolute max-sm:inset-y-0 max-sm:right-0 max-sm:z-30 max-sm:w-[85%]">
            {/* Feedback-status-toggle (alleen docent) */}
            <div className="flex items-center justify-between px-4 pt-3 pb-2 border-b border-border-subtle shrink-0">
              <span className="text-text-main text-sm font-bold inline-flex items-center gap-2">
                <ListMusic className="w-4 h-4 text-accent-500" aria-hidden="true" />
                {t('teacher.presentation.submissions', { count: playlist.length })}
              </span>
              {isTeacherMode && feedbackStatusToggle}
            </div>

            {playlistList}
          </aside>
        )}

        {/* Randknop: zijpaneel ingeschoven → terughalen (met positie-badge) */}
        {hasPlaylistUi && !sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-bg-surface hover:bg-neutral-100 rounded-l-xl shadow-2xl px-2 py-3 flex flex-col items-center gap-1.5 transition-colors"
            title={t('teacher.presentation.openPlaylist')}
          >
            <PanelRightOpen className="w-5 h-5 text-text-muted" aria-hidden="true" />
            <span className="text-xs font-bold text-text-main">{index + 1}/{playlist.length}</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default PresentationSurface;
