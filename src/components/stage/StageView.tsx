/**
 * StageView — het podium v4 (fase 2)
 *
 * Schermvullend, net als de studio:
 * - kop: terug naar de studio · titel (meteen te bewerken) · klas/status
 * - links het beeld van de soundscape met de afspeelbalk (StageVisual)
 * - rechts "Jouw soundscape": opdrachtkaart en stappen (StageMission)
 *
 * De stappen komen uit `deriveStageSteps`; inleveren, bewaren en versies
 * uit `useStageSave` + `handInVersions`. Staande telefoon: beeld en stappen
 * onder elkaar. Liggende telefoon (voorstel 9): links kop + beeld + speler,
 * rechts de stappen — beide zonder scrollen in beeld.
 */

import { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Pencil, GraduationCap, Monitor, Flag, Check, Lock } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { useLibraryStore } from '../../stores/libraryStore';
import { useTimelineStore } from '../../stores/timelineStore';
import { useAuth } from '../../contexts/useAuth';
import { useAudioEngine } from '../../hooks/useAudioEngine';
import { useAudioCleanup } from '../../hooks/useAudioCleanup';
import { useAudioExport } from '../../hooks/useAudioExport';
import { useVideoExport } from '../../hooks/useVideoExport';
import { useStageSave } from '../../hooks/useStageSave';
import { useStageModals } from '../../hooks/useStageModals';
import { useLiveAssignment } from '../../hooks/useLiveAssignment';
import { useLuisterspiegelEnabled } from '../../hooks/useLuisterspiegelEnabled';
import { Button, Modal } from '../ui';
import { ShareLinkModal } from '../share';
import { storageService } from '../../services/StorageService';
import { audioService } from '../../services/AudioService';
import { buildCompositionData } from '../../utils/buildCompositionData';
import { compositionFingerprint } from '../../utils/handInVersions';
import { deriveStageSteps } from '../../utils/stageSteps';
import { getPeerDone, setPeerDone } from '../../utils/peerProgress';
import { randomTitle } from '../../utils/randomTitles';
import { withSequenceSamples } from '../../utils/sequencer';
import type { MirrorResult } from './LuisterspiegelStep';
import { SaveAsTemplateModal } from './SaveAsTemplateModal';
import { PresentationSurface } from '../presentation/PresentationSurface';
import { PeerReviewModal } from './PeerReviewModal';
import { StageVisual } from './StageVisual';
import { StageMission } from './StageMission';
import { MusicCardModal } from './MusicCardModal';
import { JoinClassModal } from './JoinClassModal';
import { ClassSessionBadge } from '../ui/ClassSessionBadge';
import { NewWorkChoiceModal } from '../common/NewWorkChoiceModal';
import { logger } from '../../utils/logger';
import type { ActiveAssignment } from '../../lib/assignments';
import { HandInCelebration } from './HandInCelebration';
import { DiscardWorkModal } from '../common/DiscardWorkModal';
import { usePhoneLayout } from '../../hooks/usePhoneLayout';
import { cn } from '../../utils/cn';

export function StageView() {
  const { t, i18n } = useTranslation();
  const setScreen = useAppStore((s) => s.setScreen);
  const goToMap = useAppStore((s) => s.goToMap);
  const activeStoryboard = useAppStore((s) => s.activeStoryboard);
  const activePraatplaat = useAppStore((s) => s.activePraatplaat);
  const praatplaatPosition = useAppStore((s) => s.praatplaatPosition);
  const classSession = useAppStore((s) => s.classSession);
  const submissionId = useAppStore((s) => s.submissionId);
  const submissionSynced = useAppStore((s) => s.submissionSynced);
  const isSubmitting = useAppStore((s) => s.isSubmitting);
  const receivedFeedback = useAppStore((s) => s.receivedFeedback);
  const librarySamples = useLibraryStore((s) => s.librarySamples);
  const tracks = useTimelineStore((s) => s.tracks);
  // Viering bij inleveren (mockup A4): alleen op het moment dat een inzending
  // in dít podiumbezoek "ingeleverd" wordt, niet bij binnenkomen met oud werk.
  const [celebrate, setCelebrate] = useState(false);
  const wasSynced = useRef(submissionSynced);
  useEffect(() => {
    const before = wasSynced.current;
    wasSynced.current = submissionSynced;
    if (before || !submissionSynced) return;
    setCelebrate(true);
    const timer = window.setTimeout(() => setCelebrate(false), 3200);
    return () => window.clearTimeout(timer);
  }, [submissionSynced]);
  const celebrationColors = useMemo(() => {
    const byId = new Map(librarySamples.map((smp) => [smp.id, smp.color]));
    const seen = new Set<string>();
    for (const tr of tracks) for (const c of tr.clips) { const col = byId.get(c.sampleId); if (col) seen.add(col); }
    return [...seen];
  }, [tracks, librarySamples]);
  const totalBeats = useTimelineStore((s) => s.totalBeats);
  const sections = useTimelineStore((s) => s.sections);
  const sequences = useTimelineStore((s) => s.sequences);
  const { stopAll, stopTimeline } = useAudioEngine();
  const { isTeacher } = useAuth();
  const phone = usePhoneLayout();

  useAudioCleanup();
  // Docentwijzigingen live meenemen (fase 4.1)
  const assignmentChanged = useLiveAssignment();

  const { exportState, progress, error, warning: exportWarning, exportMp3 } = useAudioExport();
  const { videoExportState, videoProgress, videoError, videoWarning, exportVideo } = useVideoExport();

  const {
    compositionName,
    setCompositionName,
    saveError,
    submitFeedback,
    syncFeedback,
    classSaveCode,
    onlineSaveCode,
    isSavingOnline,
    versionInfo,
    handIn,
    saveOnline,
  } = useStageSave();

  const {
    showNewModal,
    setShowNewModal,
    showShareLinkModal,
    setShowShareLinkModal,
    handleNewComposition,
  } = useStageModals();

  // --- Lokale podium-staat ---
  const [listened, setListened] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [exported, setExported] = useState(false);
  // Luisterspiegel: bekeken of overgeslagen (alleen deze podiumsessie)
  const luisterspiegelEnabled = useLuisterspiegelEnabled();
  const [mirrorResult, setMirrorResult] = useState<MirrorResult | null>(null);
  const mirrorSamples = useMemo(() => withSequenceSamples(librarySamples, sequences), [librarySamples, sequences]);
  const [showPresentation, setShowPresentation] = useState(false);
  const [showPeerReview, setShowPeerReview] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showFinish, setShowFinish] = useState(false);
  const [peerDone, setPeerDoneState] = useState(() => getPeerDone(submissionId));
  const [feedbackSeenAt, setFeedbackSeenAt] = useState(() => storageService.getClassFeedbackCode()?.lastSeenFeedbackAt ?? null);
  useEffect(() => { setPeerDoneState(getPeerDone(submissionId)); }, [submissionId]);

  // Docent zette "zelf een titel typen" uit (migratie 037): de app kiest
  const titleLocked = !!classSession && classSession.studentsTypeTitle === false;
  useEffect(() => {
    if (titleLocked && !useAppStore.getState().compositionTitle.trim()) {
      setCompositionName(randomTitle(i18n.language));
    }
  }, [titleLocked, setCompositionName, i18n.language]);

  // Podium = altijd de volledige mix, één keer van begin tot eind (B22/B23)
  useEffect(() => {
    useTimelineStore.getState().setSoloTrack(null);
    audioService.setSoloTrack(null);
    audioService.setLoop(false, useTimelineStore.getState().totalBeats, null);
  }, []);

  // Feedback-thuis (testronde 2): stil de laatste docent-feedback ophalen
  useEffect(() => {
    if (!classSession || !classSaveCode) return;
    let cancelled = false;
    (async () => {
      try {
        const [{ loadSavedComposition }, { getPeerCompliments }] = await Promise.all([
          import('../../lib/submissions'),
          import('../../lib/peerFeedback'),
        ]);
        const [saved, compliments] = await Promise.all([
          loadSavedComposition(classSaveCode),
          getPeerCompliments(classSaveCode),
        ]);
        if (cancelled || !saved) return;
        if (saved.feedback_at || compliments.length > 0) {
          useAppStore.getState().setReceivedFeedback({
            sticker: saved.feedback_sticker ?? null,
            level: saved.feedback_level ?? null,
            text: saved.feedback_text ?? null,
            at: saved.feedback_at ?? null,
            compliments,
          });
        }
      } catch (err) {
        logger.warn('Feedback verversen op het podium mislukt', err);
      }
    })();
    return () => { cancelled = true; };
  }, [classSession, classSaveCode]);

  // Exporteren telt als klaar zodra er één geslaagd is
  useEffect(() => {
    if (exportState === 'success' || videoExportState === 'success') setExported(true);
  }, [exportState, videoExportState]);

  // --- Versies: is er iets veranderd sinds de laatste inlevering/bewaring? ---
  const currentFingerprint = useMemo(
    () => compositionFingerprint(buildCompositionData(), compositionName),
    // buildCompositionData leest de stores; deze afhankelijkheden dekken alles
    // wat in de vingerafdruk zit
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tracks, totalBeats, sections, sequences, praatplaatPosition, compositionName],
  );
  const changed = !!versionInfo && versionInfo.fingerprint !== currentFingerprint;

  const isPraatplaat = !!activePraatplaat && !!praatplaatPosition;
  const hasTeacherFeedback = !!receivedFeedback?.at;
  const steps = deriveStageSteps({
    inClass: !!classSession,
    isPraatplaat,
    listened,
    hasTitle: compositionName.trim().length > 0,
    mirrorEnabled: luisterspiegelEnabled,
    mirrorDone: mirrorResult !== null,
    handedIn: submissionSynced,
    changedSinceHandIn: !!classSession && changed,
    saved: !!onlineSaveCode,
    changedSinceSave: !classSession && changed,
    hasTeacherFeedback,
    feedbackRead: hasTeacherFeedback && !!feedbackSeenAt && feedbackSeenAt >= (receivedFeedback?.at ?? ''),
    peerEnabled: !!classSession?.peerReview?.chips?.length,
    peerDone,
    exported,
  });

  // --- Handelingen ---
  const handleBackToStudio = useCallback(() => {
    stopAll();
    stopTimeline();
    setScreen('studio');
  }, [stopAll, stopTimeline, setScreen]);

  const handleListen = () => {
    stopTimeline();
    setListened(true);
    setShowPresentation(true);
  };

  const handleMoveSpot = () => {
    stopTimeline();
    useAppStore.getState().goToPraatplaatMove();
  };

  const handleJoin = (classCode: string, assignment: ActiveAssignment) => {
    void (async () => {
      const { classSessionFromAssignment } = await import('../../utils/compositionInit');
      const session = classSessionFromAssignment(classCode, assignment);
      if (!session) return;
      // Bewaarcode en klas sluiten elkaar uit: vanaf nu loopt alles via de klas
      storageService.clearSaveOnlineInfo();
      useAppStore.getState().setClassSession(session);
      handIn();
    })();
  };

  const handleFeedbackRead = () => {
    const at = receivedFeedback?.at;
    if (!at) return;
    const info = storageService.getClassFeedbackCode();
    if (info) storageService.setClassFeedbackCode({ ...info, lastSeenFeedbackAt: at });
    setFeedbackSeenAt(at);
  };

  const handleStartPeer = () => {
    stopTimeline();
    setShowPeerReview(true);
  };

  const handleExport = () => {
    exportMp3(tracks, librarySamples, compositionName.trim() || 'mijn-soundscape');
  };

  const handleVideoExport = () => {
    if (!activeStoryboard) return;
    exportVideo(activeStoryboard, tracks, librarySamples, totalBeats, sections, compositionName.trim() || 'mijn-soundscape');
  };

  const handleMoreSounds = () => {
    stopAll();
    stopTimeline();
    goToMap();
  };

  // Klasbewuste "Nieuwe soundscape" (A2)
  const [newWorkLoading, setNewWorkLoading] = useState(false);
  const [newWorkError, setNewWorkError] = useState<string | null>(null);
  const isPraatplaatClass = classSession?.assignmentType === 'praatplaat' && !!activePraatplaat;

  const handleNewSpot = useCallback(() => {
    stopAll();
    stopTimeline();
    useTimelineStore.getState().resetTimeline();
    // Nieuwe plek = nieuwe inzending; klas en praatplaat blijven
    useAppStore.setState({ praatplaatPosition: null, submissionId: null, submissionSynced: false, currentCompositionId: null, compositionTitle: '' });
    useLibraryStore.getState().clearLibrary();
    useAppStore.getState().goToPraatplaatSelect();
  }, [stopAll, stopTimeline]);

  const handleSameAssignment = useCallback(async () => {
    if (isPraatplaatClass) {
      setShowNewModal(false);
      handleNewSpot();
      return;
    }
    stopAll();
    stopTimeline();
    setNewWorkLoading(true);
    setNewWorkError(null);
    const { startAnotherForCurrentAssignment } = await import('../../utils/compositionInit');
    const result = await startAnotherForCurrentAssignment();
    setNewWorkLoading(false);
    if (result === 'ok') setShowNewModal(false);
    else setNewWorkError(t('newWork.error'));
  }, [isPraatplaatClass, handleNewSpot, stopAll, stopTimeline, setShowNewModal, t]);

  // --- Meldingen in de rechterkolom ---
  const toasts = [
    assignmentChanged ? { type: 'info' as const, message: t('podium.assignmentChanged') } : null,
    submitFeedback,
    syncFeedback,
    saveError ? { type: 'error' as const, message: saveError } : null,
  ].filter((x): x is { type: 'success' | 'error' | 'info'; message: string } => !!x);
  const exportMessages = [
    error, videoError, exportWarning, videoWarning,
    exportState === 'success' ? t('stage.exportSuccess') : null,
    videoExportState === 'success' ? t('stage.videoExportSuccess') : null,
  ].filter((m): m is string => !!m);

  const cardCode = classSession ? classSaveCode : onlineSaveCode;
  const statusChip = classSession
    ? <ClassSessionBadge />
    : onlineSaveCode
      ? (
        <span className="inline-flex items-center gap-1 rounded-full bg-success-50 px-2.5 py-1 text-xs font-bold text-success-600">
          <Check className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">{t('podium.saved')}</span>
        </span>
      )
      : <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-bold text-text-muted whitespace-nowrap">{t('podium.noClass')}</span>;


  // Titel: licht in de kop, donker in de linkerkolom van een liggende telefoon
  const titleField = (dark: boolean) => (
    <label className={cn('flex-1 min-w-0 flex items-center gap-2 rounded-xl px-2 py-1', dark ? 'hover:bg-white/10 focus-within:bg-white/10' : 'hover:bg-neutral-50 focus-within:bg-neutral-50')}>
      <input
        type="text"
        value={compositionName}
        onChange={(e) => setCompositionName(e.target.value)}
        readOnly={titleLocked}
        placeholder={t('podium.titlePlaceholder')}
        aria-label={t('podium.titleLabel')}
        maxLength={40}
        className={cn('flex-1 min-w-0 bg-transparent font-extrabold focus:outline-none truncate', dark ? 'text-base text-white placeholder:text-white/50' : 'text-lg sm:text-xl text-text-main placeholder:text-text-muted/60')}
      />
      {titleLocked
        ? <Lock className={cn('w-4 h-4 shrink-0', dark ? 'text-white/60' : 'text-text-muted')} aria-hidden="true" />
        : <Pencil className={cn('w-4 h-4 shrink-0', dark ? 'text-white/60' : 'text-text-muted')} aria-hidden="true" />}
    </label>
  );

  const mission = (
    <StageMission
      steps={steps}
      session={classSession}
      isPraatplaat={isPraatplaat}
      toasts={toasts}
      onListen={handleListen}
      listened={listened}
      title={compositionName}
      onTitleChange={setCompositionName}
      titleLocked={titleLocked}
      mirrorTracks={tracks}
      mirrorSamples={mirrorSamples}
      mirrorResult={mirrorResult}
      onMirrorDone={setMirrorResult}
      zoomed={zoomed}
      onToggleZoom={() => setZoomed((v) => !v)}
      onMoveSpot={handleMoveSpot}
      isSubmitting={isSubmitting}
      versionInfo={versionInfo}
      onHandIn={handIn}
      onlineSaveCode={onlineSaveCode}
      isSavingOnline={isSavingOnline}
      onSave={() => void saveOnline()}
      onJoinClass={() => setShowJoin(true)}
      onFeedbackRead={handleFeedbackRead}
      peerDone={peerDone}
      onStartPeer={handleStartPeer}
      hasVideo={!!activeStoryboard}
      exportState={exportState}
      exportProgress={progress}
      videoExportState={videoExportState}
      videoProgress={videoProgress}
      exportMessages={exportMessages}
      onExportMp3={handleExport}
      onExportVideo={handleVideoExport}
      cardCode={cardCode}
      onOpenCard={() => setShowCard(true)}
      onShare={() => setShowShareLinkModal(true)}
      onBackToStudio={handleBackToStudio}
      onMoreSounds={handleMoreSounds}
      onNew={() => { setNewWorkError(null); setShowNewModal(true); }}
      onFinish={() => setShowFinish(true)}
      canFinish={!!classSession && submissionSynced}
    />
  );

  return (
    <div className="h-dvh flex flex-col bg-brand-900 overflow-hidden">
      {/* Docentbalk: alleen voor een ingelogde docent */}
      {isTeacher && (
        <div className="shrink-0 flex flex-wrap phone:flex-nowrap items-center gap-2 px-3 sm:px-5 py-2 phone:py-1.5 bg-brand-800 text-white">
          <GraduationCap className="w-4 h-4 text-accent-400" aria-hidden="true" />
          <b className="text-sm">{t('podium.teacher.label')}</b>
          <span className="flex-1" />
          {/* Telefoon: alleen iconen (44px), zodat de balk één smalle regel blijft */}
          <Button variant="secondary" size="sm" onClick={() => { stopTimeline(); setShowPresentation(true); }} aria-label={t('podium.teacher.present')} title={t('podium.teacher.present')} className="phone:min-w-11 phone:min-h-11 phone:px-0">
            <Monitor className="w-4 h-4 mr-1.5 phone:mr-0" aria-hidden="true" />
            <span className="phone:hidden">{t('podium.teacher.present')}</span>
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setShowTemplateModal(true)} aria-label={t('podium.teacher.template')} title={t('podium.teacher.template')} className="phone:min-w-11 phone:min-h-11 phone:px-0">
            <Flag className="w-4 h-4 mr-1.5 phone:mr-0" aria-hidden="true" />
            <span className="phone:hidden">{t('podium.teacher.template')}</span>
          </Button>
        </div>
      )}

      {/* Kop: studio · titel · status (liggende telefoon: in de linkerkolom) */}
      {phone !== 'landscape' && (
      <header className="shrink-0 flex items-center gap-2 sm:gap-3 bg-bg-surface border-b border-border-subtle px-3 sm:px-5 py-2.5">
        <Button variant="secondary" size="sm" onClick={handleBackToStudio} disabled={isSubmitting} aria-label={t('stage.backToStudio')}>
          <ArrowLeft className="w-4 h-4 sm:mr-1.5" aria-hidden="true" />
          <span className="hidden sm:inline">{t('podium.studio')}</span>
        </Button>
        {titleField(false)}
        <div className="shrink-0">{statusChip}</div>
      </header>
      )}

      {/* Liggende telefoon: links kop + beeld + speler, rechts de stappen */}
      {phone === 'landscape' ? (
      <main className="flex-1 min-h-0 flex flex-row">
        <div className="w-[470px] max-w-[56%] shrink-0 min-h-0 flex flex-col bg-brand-900">
          <div className="shrink-0 flex items-center gap-1.5 px-2 pt-1.5">
            <button
              type="button"
              onClick={handleBackToStudio}
              disabled={isSubmitting}
              aria-label={t('stage.backToStudio')}
              title={t('stage.backToStudio')}
              className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white disabled:opacity-50 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            {titleField(true)}
            <div className="shrink-0">{statusChip}</div>
          </div>
          <div className="flex-1 min-h-0 flex">
            <StageVisual zoomed={zoomed} onPlayed={() => setListened(true)} />
          </div>
        </div>
        <aside className="flex-1 min-w-0 overflow-y-auto bg-bg-app px-3 py-3">
          {mission}
        </aside>
      </main>
      ) : (
      <main className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
        {/* min-h = beeld (min 220px) + afspeelbalk (80px): op een liggende
            telefoon is 46dvh maar ±170px en viel de inhoud over de stappen */}
        <div className={cn(
          'min-w-0 flex shrink-0 lg:shrink',
          // Staande telefoon + storyboard: beeld op volle breedte bepaalt de hoogte
          phone === 'portrait' && activeStoryboard && !isPraatplaat
            ? ''
            : 'h-[46dvh] min-h-[300px] lg:h-auto lg:min-h-0 lg:flex-1',
        )}>
          <StageVisual zoomed={zoomed} onPlayed={() => setListened(true)} />
        </div>
        <aside className="lg:w-[360px] shrink-0 bg-bg-app lg:overflow-y-auto px-4 py-4">
          {mission}
        </aside>
      </main>
      )}

      {/* Klas: nog één voor deze opdracht of zelf iets nieuws (A2) */}
      {classSession && (
        <NewWorkChoiceModal
          isOpen={showNewModal}
          onClose={() => setShowNewModal(false)}
          className={classSession.className}
          isPraatplaat={isPraatplaatClass}
          handedIn={submissionSynced}
          onSameAssignment={handleSameAssignment}
          onFresh={handleNewComposition}
          isLoading={newWorkLoading}
          error={newWorkError}
        />
      )}

      {/* Klaar, ik stop (E1): werk van deze gedeelde computer halen */}
      <Modal isOpen={showFinish} onClose={() => setShowFinish(false)} title={t('podium.finish.title')} size="sm">
        <p className="text-text-muted text-sm mb-3 leading-relaxed text-center">{t('podium.finish.text')}</p>
        {classSaveCode && (
          <p className="text-center mb-5 text-sm text-text-main">
            {t('podium.finish.code')}{' '}
            <span className="font-mono text-lg font-extrabold tracking-widest">{classSaveCode}</span>
          </p>
        )}
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setShowFinish(false)} className="flex-1">{t('common.cancel')}</Button>
          <Button
            variant="primary"
            className="flex-1"
            onClick={() => {
              stopAll();
              stopTimeline();
              setShowFinish(false);
              void import('../../utils/finishSession').then(({ finishSession }) => finishSession());
            }}
          >
            {t('podium.finish.button')}
          </Button>
        </div>
      </Modal>

      {/* Zonder klas: bevestiging opnieuw beginnen */}
      <DiscardWorkModal
        isOpen={showNewModal && !classSession}
        onKeep={() => setShowNewModal(false)}
        onDiscard={handleNewComposition}
      />

      {/* Luister: schermvullende presentatie van de live soundscape (2.4) */}
      {showPresentation && (
        <PresentationSurface
          playlist={[{
            id: 'stage-live',
            student_name: '',
            composition_name: compositionName.trim() || t('podium.yourSoundscape'),
            composition_data: buildCompositionData(),
            created_at: new Date().toISOString(),
          }]}
          mode="public"
          onClose={() => setShowPresentation(false)}
          respectLoop
        />
      )}

      {/* Feedback klasgenoten (2.6) */}
      {celebrate && <HandInCelebration colors={celebrationColors} />}

      {classSession?.peerReview && submissionId && submissionSynced && (
        <PeerReviewModal
          isOpen={showPeerReview}
          onClose={() => setShowPeerReview(false)}
          classCode={classSession.classCode}
          ownSubmissionId={submissionId}
          chips={classSession.peerReview.chips}
          hideSpots={classSession.showSpots === false}
          onReviewed={() => setPeerDoneState(setPeerDone(submissionId, getPeerDone(submissionId) + 1))}
          onCapReached={() => setPeerDoneState(setPeerDone(submissionId, 3))}
        />
      )}

      {cardCode && (
        <MusicCardModal
          isOpen={showCard}
          onClose={() => setShowCard(false)}
          code={cardCode}
          title={compositionName.trim() || t('podium.yourSoundscape')}
        />
      )}

      <JoinClassModal isOpen={showJoin} onClose={() => setShowJoin(false)} onJoin={handleJoin} />

      {showShareLinkModal && (
        <ShareLinkModal
          compositionName={compositionName.trim() || t('stage.defaultName')}
          compositionData={buildCompositionData()}
          onClose={() => setShowShareLinkModal(false)}
        />
      )}

      {showTemplateModal && (
        <SaveAsTemplateModal
          compositionData={buildCompositionData({ includePraatplaat: false })}
          defaultName={compositionName.trim() || t('stage.defaultName')}
          onClose={() => setShowTemplateModal(false)}
        />
      )}
    </div>
  );
}

export default StageView;
