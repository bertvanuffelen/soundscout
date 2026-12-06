/**
 * "Tik en zet neer" (mobiel): zet het klaargezette geluid op een spoor.
 *
 * Zelfde regels als loslaten na slepen (useStudioDnD → addClip): smart snap
 * (eerst de getikte tel, dan na de blokkerende clip, dan sporen eronder,
 * anders weigeren), opdracht-slot (#59) en geluidseffect-chips nemen hun
 * effecten + koppeling mee.
 */

import { useTimelineStore, NEUTRAL_CLIP_EFFECTS } from '../../../stores/timelineStore';
import { useAppStore } from '../../../stores/appStore';
import { useSelectionStore } from '../../../stores/selectionStore';
import { markDropped } from '../../../utils/microMotion';
import { generateClipId } from '../../../utils/uuid';
import type { Sample } from '../../../types';

/** Tel onder de vinger: de tel waar je in tikt (niet afgerond naar de volgende). */
export function beatFromTap(clientX: number, rect: { left: number; width: number }, totalBeats: number): number {
  if (rect.width <= 0) return 0;
  const raw = ((clientX - rect.left) / rect.width) * totalBeats;
  return Math.max(0, Math.min(totalBeats - 1, Math.floor(raw)));
}

/**
 * Plaatst het klaargezette geluid. Geeft true als er een clip bij kwam.
 * Het geluid blijft klaarstaan, zodat je het snel nog eens kunt neerzetten.
 */
export function placeArmedSound(trackIndex: number, startBeat: number, samples: Sample[]): boolean {
  const selection = useSelectionStore.getState();
  const armed = selection.armedSound;
  if (!armed) return false;

  const { activeTemplate, templateLockOptions } = useAppStore.getState();
  if (activeTemplate && !templateLockOptions.allowNewClips) {
    selection.setPlaceFeedback({ ok: false, trackIndex });
    return false;
  }

  const { sample, effectSound } = armed;
  const id = generateClipId();
  const result = useTimelineStore.getState().addClip(
    trackIndex,
    {
      id,
      sampleId: sample.id,
      startBeat,
      ...(effectSound
        ? { effects: { ...NEUTRAL_CLIP_EFFECTS, ...effectSound.effects }, effectSoundId: effectSound.id, label: effectSound.name.slice(0, 30) }
        : {}),
    },
    samples,
  );
  const ok = result.reason !== 'rejected';
  if (ok) markDropped(id);
  selection.setPlaceFeedback({ ok, trackIndex: ok ? result.trackIndex : trackIndex });
  return ok;
}
