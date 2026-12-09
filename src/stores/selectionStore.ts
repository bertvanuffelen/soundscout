/**
 * Selection Store - Manages clip selection state in the Studio
 *
 * Tracks which clip is currently selected for editing operations
 * like trimming, deletion, duplication, etc.
 *
 * Plus "tik en zet neer" (mobiel): een aangetikt bibliotheekgeluid staat
 * klaar (`armedSound`); de volgende tik op een spoor zet het daar neer.
 * Zelfde gegevens als bij slepen (sample + eventueel geluidseffect).
 */

import { create } from 'zustand';
import type { EffectSound, Sample } from '../types';

/** Een klaargezet geluid — dezelfde vorm als de sleepgegevens van een chip. */
export interface ArmedSound {
  /** Unieke sleutel van de chip (library-x / fx-x / bundle-x) */
  key: string;
  sample: Sample;
  effectSound?: EffectSound;
}

interface SelectionStore {
  /** ID of the currently selected clip (null if none) */
  selectedClipId: string | null;
  /** Track index of the selected clip */
  selectedTrackIndex: number | null;
  /** Klaargezet geluid voor "tik en zet neer" (alleen telefoon) */
  armedSound: ArmedSound | null;
  /** Laatste "tik en zet neer"-uitkomst (voor de korte melding) */
  placeFeedback: { at: number; ok: boolean; trackIndex: number } | null;

  /** Select a clip for editing */
  // (zet ook een klaargezet geluid weg — tik en zet neer)
  selectClip: (clipId: string, trackIndex: number) => void;
  /** Clear the current selection */
  clearSelection: () => void;
  /** Zet een geluid klaar; nog eens hetzelfde = weer weg (aan/uit) */
  toggleArmedSound: (sound: ArmedSound) => void;
  /** Geen geluid meer klaar */
  disarmSound: () => void;
  setPlaceFeedback: (feedback: { ok: boolean; trackIndex: number } | null) => void;
}

export const useSelectionStore = create<SelectionStore>()((set) => ({
  selectedClipId: null,
  selectedTrackIndex: null,
  armedSound: null,
  placeFeedback: null,

  selectClip: (clipId, trackIndex) =>
    set({
      selectedClipId: clipId,
      selectedTrackIndex: trackIndex,
      armedSound: null,
    }),

  clearSelection: () =>
    set({
      selectedClipId: null,
      selectedTrackIndex: null,
    }),

  toggleArmedSound: (sound) =>
    set((state) =>
      state.armedSound?.key === sound.key
        ? { armedSound: null }
        : { armedSound: sound, selectedClipId: null, selectedTrackIndex: null },
    ),

  disarmSound: () => set({ armedSound: null, placeFeedback: null }),

  setPlaceFeedback: (feedback) =>
    set({ placeFeedback: feedback ? { ...feedback, at: Date.now() } : null }),
}));
