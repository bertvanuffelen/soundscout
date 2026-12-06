/**
 * Tijdlijn-gereedschap voor het ⋯-menu in de telefoon-studiobalk:
 * deel markeren, wissen, +8/−8 maten, zoomen. Zelfde regels als de knoppen
 * in de kopbalk van Timeline (desktop/tablet), zodat beide gelijk werken.
 */

import { useCallback, useMemo, type RefObject } from 'react';
import { useTimelineStore } from '../../../stores/timelineStore';
import { useSelectionStore } from '../../../stores/selectionStore';
import { useAppStore } from '../../../stores/appStore';
import { playbackClock } from '../../../services/playbackClock';
import { getEffectiveClipDurationBeats } from '../../../utils/audio';
import {
  EXTEND_BEATS_STEP,
  MAX_SECTIONS,
  MAX_TOTAL_BEATS,
  MIN_TOTAL_BEATS,
  ZOOM_MAX,
  ZOOM_MIN,
  ZOOM_STEP,
} from '../../../constants/config';
import type { Sample, Section, Track } from '../../../types';

/** Einde van de inhoud (laatste clip incl. loop, laatste sectie) — ondergrens voor "−8". */
export function computeContentEndBeat(
  tracks: Track[],
  samples: Sample[] | undefined,
  sections: Section[],
  bpm: number,
): number {
  let end = 0;
  for (const track of tracks) {
    for (const clip of track.clips) {
      const sample = samples?.find((s) => s.id === clip.sampleId);
      if (!sample) continue;
      end = Math.max(end, clip.startBeat + getEffectiveClipDurationBeats(clip, sample, bpm));
    }
  }
  for (const section of sections) {
    end = Math.max(end, section.endBeat);
  }
  return end;
}

export function useTimelineTools(samples: Sample[], scrollRef?: RefObject<HTMLDivElement | null>) {
  const tracks = useTimelineStore((s) => s.tracks);
  const bpm = useTimelineStore((s) => s.bpm);
  const totalBeats = useTimelineStore((s) => s.totalBeats);
  const sections = useTimelineStore((s) => s.sections);
  const zoomLevel = useTimelineStore((s) => s.zoomLevel);
  const hasNoClips = useTimelineStore((s) => s.selectHasNoClips());

  const activeTemplate = useAppStore((s) => s.activeTemplate);
  const templateLockOptions = useAppStore((s) => s.templateLockOptions);
  const activeStoryboard = useAppStore((s) => s.activeStoryboard);
  const composeMode = useAppStore((s) => s.composeMode);
  const isMultiImageStoryboard = activeStoryboard !== null && composeMode === 'storyboard';
  const sectionsLocked = (activeTemplate !== null && templateLockOptions.sectionsLocked) || isMultiImageStoryboard;

  const contentEndBeat = useMemo(
    () => computeContentEndBeat(tracks, samples, sections, bpm),
    [tracks, samples, sections, bpm],
  );

  const canExtend = totalBeats < MAX_TOTAL_BEATS;
  const canShrink = totalBeats - EXTEND_BEATS_STEP >= Math.max(MIN_TOTAL_BEATS, contentEndBeat);
  const canMarkSection = !sectionsLocked && sections.length < MAX_SECTIONS;

  const extend = useCallback(() => {
    useTimelineStore.getState().extendTimeline(EXTEND_BEATS_STEP);
  }, []);

  const shrink = useCallback(() => {
    useTimelineStore.getState().extendTimeline(-EXTEND_BEATS_STEP, contentEndBeat);
  }, [contentEndBeat]);

  const clearAll = useCallback(() => {
    useTimelineStore.getState().clearAllTracks();
    useSelectionStore.getState().clearSelection();
  }, []);

  /** Deel markeren op de afspeellijn; false als de lijn nog op tel 0 staat. */
  const markSection = useCallback((): boolean => {
    const beat = Math.round(playbackClock.getBeat());
    const { totalBeats: total, addSection } = useTimelineStore.getState();
    if (beat > 0 && beat <= total) {
      addSection(beat);
      return true;
    }
    return false;
  }, []);

  const applyZoom = useCallback(
    (next: number) => {
      const clamped = Math.round(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, next)) * 100) / 100;
      const { setZoomLevel, totalBeats: total } = useTimelineStore.getState();
      const container = scrollRef?.current;
      const fraction = playbackClock.getBeat() / total;
      setZoomLevel(clamped);
      if (container) {
        requestAnimationFrame(() => {
          container.scrollLeft = Math.max(0, fraction * container.scrollWidth - container.clientWidth / 2);
        });
      }
    },
    [scrollRef],
  );

  return {
    totalBeats,
    hasNoClips,
    canExtend,
    canShrink,
    canMarkSection,
    showMarkSection: !sectionsLocked,
    canZoomIn: zoomLevel < ZOOM_MAX,
    canZoomOut: zoomLevel > ZOOM_MIN,
    extend,
    shrink,
    clearAll,
    markSection,
    zoomIn: () => applyZoom(zoomLevel + ZOOM_STEP),
    zoomOut: () => applyZoom(zoomLevel - ZOOM_STEP),
  };
}
