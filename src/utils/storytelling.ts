/**
 * Storytelling utility functions (#41)
 *
 * Shared logic for storyboard image synchronization.
 * Used by StorytellingPanel (studio) and StorytellingDisplay (stage).
 */

/**
 * Determine which image to show based on currentBeat.
 * Uses sections if available, otherwise divides beats evenly.
 */
export function getActiveImageIndex(
  currentBeat: number,
  totalBeats: number,
  imageCount: number,
  sections: { endBeat: number }[],
): number {
  if (imageCount <= 1) return 0;

  // If sections match image count (1 section per slide) or image count - 1
  // (legacy: last slide has no section), use section boundaries
  if (sections.length === imageCount || sections.length === imageCount - 1) {
    for (let i = 0; i < sections.length; i++) {
      if (currentBeat < sections[i].endBeat) {
        return i;
      }
    }
    return imageCount - 1;
  }

  // Fallback: divide beats evenly
  const beatsPerImage = totalBeats / imageCount;
  // Kleine marge: de starttel van een beeld mag door afronding niet in het
  // vorige beeld vallen (bv. 3 × (64 / 11))
  const index = Math.floor(currentBeat / beatsPerImage + 1e-9);
  return Math.min(index, imageCount - 1);
}

/** Starttel van beeld i: omgekeerde van getActiveImageIndex */
export function imageStartBeat(
  index: number,
  totalBeats: number,
  imageCount: number,
  sections: { endBeat: number }[],
): number {
  if (index <= 0) return 0;
  if (sections.length === imageCount || sections.length === imageCount - 1) {
    return sections[index - 1]?.endBeat ?? 0;
  }
  return (totalBeats / imageCount) * index;
}

/** Starttellen van alle beelden; leeg bij nul of één beeld */
export function imageStartBeats(totalBeats: number, imageCount: number, sections: { endBeat: number }[]): number[] {
  if (imageCount <= 1) return [];
  return Array.from({ length: imageCount }, (_, i) => imageStartBeat(i, totalBeats, imageCount, sections));
}

// --- Stille staart: de muziek is korter dan het verhaal ---
//
// Is de muziek klaar terwijl er nog beelden komen, dan toont het podium elk
// overgebleven beeld SILENT_IMAGE_SECONDS in stilte. De motor telt dan door,
// maar de tel die de app ziet springt naar de start van het beeld dat je ziet.

export const SILENT_IMAGE_SECONDS = 3;

export interface SilentTail {
  /** Hoorbaar einde van de muziek (tellen) */
  endBeat: number;
  /** Starttellen van de beelden die na de muziek nog komen */
  starts: number[];
  /** Hoe lang elk beeld blijft staan (tellen) */
  beatsPerImage: number;
}

export function buildSilentTail(imageStarts: number[], endBeat: number, beatsPerImage: number): SilentTail | null {
  if (!(endBeat > 0) || !(beatsPerImage > 0)) return null;
  const starts = imageStarts.filter((start) => start >= endBeat);
  return starts.length > 0 ? { endBeat, starts, beatsPerImage } : null;
}

/** Hoe lang de motor doortelt, inclusief de stille beelden */
export function silentTailEnd(tail: SilentTail): number {
  return tail.endBeat + tail.starts.length * tail.beatsPerImage;
}

/** Tel van de motor → tel die de app toont */
export function engineToStoryBeat(beat: number, tail: SilentTail | null): number {
  if (!tail || beat < tail.endBeat) return beat;
  const i = Math.floor((beat - tail.endBeat) / tail.beatsPerImage);
  return tail.starts[Math.min(i, tail.starts.length - 1)];
}

/** Tel die de app vraagt (klik op een beeld, hervatten) → tel van de motor */
export function storyToEngineBeat(beat: number, tail: SilentTail | null): number {
  if (!tail || beat < tail.endBeat) return beat;
  const passed = tail.starts.filter((start) => start <= beat).length;
  return tail.endBeat + Math.max(0, passed - 1) * tail.beatsPerImage;
}
