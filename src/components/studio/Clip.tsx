import { memo, useCallback, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Lock, Sparkles } from 'lucide-react';
import type { Clip as ClipType, Sample } from '../../types';
import { getClipDurationBeats, getEffectiveClipDurationBeats, beatsToSeconds } from '../../utils/audio';
import { hasClipEffects } from '../../utils/clipEffectsUi';
import { SampleIcon } from '../../utils/iconMap';
import { isSequenceSampleId } from '../../utils/sequencer';
import { getOnSoundTextClass } from '../../utils/soundColor';
import { useSelectionStore } from '../../stores/selectionStore';
import { useTimelineStore } from '../../stores/timelineStore';
import { wasJustDropped } from '../../utils/microMotion';

interface ClipProps {
  clip: ClipType;
  sample: Sample;
  trackIndex: number;
  bpm: number;
  totalBeats: number;
  readOnly?: boolean;
  isMuted?: boolean;
  /** Locked clips (from template) can't be dragged or deleted */
  locked?: boolean;
  /** Overlapt een andere clip op dit spoor (na een tempowissel, V2 Fase 4) */
  overlapping?: boolean;
}

export const Clip = memo(function Clip({
  clip,
  sample,
  trackIndex,
  bpm,
  totalBeats,
  readOnly = false,
  isMuted = false,
  locked = false,
  overlapping = false,
}: ClipProps) {
  const { t } = useTranslation();

  // Selection state
  const selectedClipId = useSelectionStore((s) => s.selectedClipId);
  const selectClip = useSelectionStore((s) => s.selectClip);
  const isSelected = selectedClipId === clip.id;

  // Store actions for resize
  const resizeClipLoop = useTimelineStore((s) => s.resizeClipLoop);
  const setClipLoop = useTimelineStore((s) => s.setClipLoop);

  // Calculate dimensions — loop-aware (#65)
  const singleDurationBeats = getClipDurationBeats(clip, sample, bpm);
  const effectiveDurationBeats = getEffectiveClipDurationBeats(clip, sample, bpm);
  const durationSeconds = beatsToSeconds(singleDurationBeats, bpm);
  const leftPercent = (clip.startBeat / totalBeats) * 100;
  const widthPercent = (effectiveDurationBeats / totalBeats) * 100;

  // Tekst/icoon in navy of wit, wat het best leesbaar is op de geluidskleur
  const onSoundText = getOnSoundTextClass(sample.color);

  // Effect-indicator (#33, V2 Fase 4): elk klank- of vervormeffect telt
  const hasEffects = hasClipEffects(clip.effects);

  // Locked clips (from template) can't be dragged, but can still be selected
  const dragDisabled = readOnly || locked;

  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: `clip-${clip.id}`,
      data: { type: 'clip', clip, sample, trackIndex },
      disabled: dragDisabled,
    });

  const dragStyle = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  // Handle click for selection (not drag)
  const handleClick = (e: React.MouseEvent) => {
    if (readOnly) return;
    e.stopPropagation();
    selectClip(clip.id, trackIndex);
  };

  // Handle keyboard selection (Enter or Space)
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (readOnly) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        selectClip(clip.id, trackIndex);
      }
    },
    [readOnly, clip.id, trackIndex, selectClip],
  );

  // --- Resize handle for loop (#65) ---
  const [isResizing, setIsResizing] = useState(false);
  const resizeStartRef = useRef<{ startX: number; originalBeats: number } | null>(null);

  // Geen handmatige useCallback: de React-compiler memoïseert dit zelf en
  // kon de handmatige variant niet behouden (react-hooks v6)
  const handleResizePointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();

    const currentBeats = clip.loop && clip.loopDurationBeats
      ? clip.loopDurationBeats
      : singleDurationBeats;

    resizeStartRef.current = { startX: e.clientX, originalBeats: currentBeats };
    setIsResizing(true);
    // Vinger blijft bij de greep, ook als hij buiten de clip schuift (telefoon)
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* niet overal */ }

    // Calculate beats-per-pixel from the clips area width
    const clipElement = e.currentTarget.parentElement;
    const trackElement = clipElement?.parentElement;
    const trackWidth = trackElement?.clientWidth ?? 1;
    const beatsPerPixel = totalBeats / trackWidth;

    // De loop mag niet over de volgende clip op dit spoor (of het einde van
    // de tijdlijn) heen groeien — resizeClipLoop zelf kent geen botsingen
    const { tracks } = useTimelineStore.getState();
    const nextStart = Math.min(
      totalBeats,
      ...(tracks[trackIndex]?.clips ?? [])
        .filter((c) => c.id !== clip.id && c.startBeat > clip.startBeat)
        .map((c) => c.startBeat),
    );
    const maxLoopBeats = Math.max(singleDurationBeats, nextStart - clip.startBeat);

    const onPointerMove = (moveEvent: PointerEvent) => {
      if (!resizeStartRef.current) return;
      const deltaX = moveEvent.clientX - resizeStartRef.current.startX;
      const deltaBeats = deltaX * beatsPerPixel;
      const newBeats = Math.min(
        maxLoopBeats,
        Math.max(singleDurationBeats, resizeStartRef.current.originalBeats + deltaBeats),
      );

      // Snap to half-beat grid (blijft binnen de clamp: naar beneden afronden
      // zou onder singleDuration kunnen komen, dus opnieuw klemmen)
      const snapped = Math.min(maxLoopBeats, Math.round(newBeats * 2) / 2);

      if (snapped > singleDurationBeats) {
        resizeClipLoop(trackIndex, clip.id, snapped);
      } else {
        // Shrunk back to original size: remove loop
        setClipLoop(trackIndex, clip.id, false);
      }
    };

    const onPointerUp = () => {
      setIsResizing(false);
      resizeStartRef.current = null;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  };

  // --- Loop repeat visualization (#65) ---
  const loopRepeats = clip.loop && clip.loopDurationBeats ? (() => {
    const totalBeatsClip = clip.loopDurationBeats!;
    const repeats: { leftPct: number; widthPct: number }[] = [];

    let offset = singleDurationBeats;
    while (offset < totalBeatsClip) {
      const remaining = totalBeatsClip - offset;
      const width = Math.min(singleDurationBeats, remaining);
      repeats.push({
        leftPct: (offset / totalBeatsClip) * 100,
        widthPct: (width / totalBeatsClip) * 100,
      });
      offset += singleDurationBeats;
    }
    return repeats;
  })() : null;

  // Build aria-label with clip information
  const ariaLabel = `${t(sample.name)}, ${t('common.clips')}, ${t('studio.startBeat', {
    beat: Math.round(clip.startBeat)
  })}, ${t('common.duration', {
    duration: durationSeconds.toFixed(1)
  })}${hasEffects ? `, ${t('vervormen.clipHasEffects')}` : ''}${overlapping ? `, ${t('tempo.overlap')}` : ''}`;

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="listitem"
      tabIndex={readOnly ? -1 : 0}
      aria-label={ariaLabel}
      aria-selected={isSelected}
      className={`
        absolute top-1 bottom-1 rounded-lg flex items-center gap-1 px-1.5 overflow-hidden
        ${readOnly ? 'cursor-default' : locked ? 'cursor-not-allowed' : isResizing ? 'cursor-ew-resize' : 'cursor-grab active:cursor-grabbing'} ${isResizing ? '' : 'transition-all'} select-none
        ${isDragging ? 'opacity-0' : ''}
        ${wasJustDropped(clip.id) ? 'animate-clip-settle' : ''}
        ${isMuted ? 'grayscale opacity-40' : ''}
        ${locked ? 'opacity-75' : ''}
        ${isSelected ? 'ring-2 ring-white ring-offset-1 ring-offset-black/20 shadow-lg z-20' : 'hover:shadow-md'}
        ${isSelected ? (readOnly ? 'phone:ring-0 phone:shadow-none' : 'phone:ring-[3px] phone:ring-brand-900 phone:ring-offset-0') : ''}
        ${overlapping ? 'outline-2 outline-dashed outline-error-600 -outline-offset-2' : ''}
      `}
      data-overlapping={overlapping ? 'true' : undefined}
      style={{
        left: `${leftPercent}%`,
        width: `${Math.min(widthPercent, 100 - leftPercent)}%`,
        // Volle kleur: de tekstkleur is op deze kleur afgestemd (AA)
        backgroundColor: sample.color,
        // Sequence-clip (fase 2): blokjespatroon-uiterlijk
        ...(isSequenceSampleId(clip.sampleId)
          ? {
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(255,255,255,0.25) 0 8px, transparent 8px 16px)',
            }
          : {}),
        minWidth: 0,
        touchAction: 'none',
        WebkitTouchCallout: 'none',
        userSelect: 'none',
        ...dragStyle,
      }}
      title={overlapping ? `${t(sample.name)} — ${t('tempo.overlap')}` : t(sample.name)}
    >
      {/* Loop repeat overlays (#65) */}
      {loopRepeats && loopRepeats.map((r, i) => (
        <div
          key={i}
          className="absolute top-0 bottom-0 border-l border-white/30 pointer-events-none"
          style={{
            left: `${r.leftPct}%`,
            width: `${r.widthPct}%`,
            backgroundColor: 'rgba(255,255,255,0.2)',
          }}
        />
      ))}

      {/* Clip content */}
      <div className="flex items-center gap-1 z-10 min-w-0">
        {locked ? (
          <Lock size={12} className={`shrink-0 opacity-70 ${onSoundText}`} />
        ) : (
          <SampleIcon name={sample.icon} size={14} className={`shrink-0 ${onSoundText}`} />
        )}
        <span className={`text-xs font-extrabold truncate leading-tight ${onSoundText}`}>
          {clip.label || t(sample.name)}
        </span>
      </div>

      {/* Effect indicator (#33) */}
      {hasEffects && (
        <div className="absolute right-0.5 bottom-0.5 z-10 pointer-events-none" data-testid="clip-fx-indicator">
          <Sparkles size={10} className={`opacity-70 ${onSoundText}`} />
        </div>
      )}

      {/* Resize handle (#65) — only visible when selected and not locked/readOnly */}
      {isSelected && !readOnly && !locked && (
        <div
          onPointerDown={handleResizePointerDown}
          // dnd-kit's TouchSensor luistert naar touchstart op de clip en pakte
          // anders na 150ms de hele clip i.p.v. de greep (telefoon, test 06-12)
          onTouchStart={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          className="absolute right-0 top-0 bottom-0 w-4 sm:w-2 pointer-coarse:w-5 pointer-coarse:max-w-[40%] phone:w-5 phone:max-w-none cursor-ew-resize z-30
                     hover:bg-white/30 active:bg-white/50 transition-colors
                     after:absolute after:content-[''] after:-inset-x-2 after:inset-y-0"
          style={{ touchAction: 'none' }}
        />
      )}
    </div>
  );
});
