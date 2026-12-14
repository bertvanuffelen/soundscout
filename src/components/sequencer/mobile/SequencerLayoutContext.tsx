/**
 * SequencerLayoutContext — vertelt het raster en de melodie-editor dat ze in
 * de telefoonindeling staan (mobiele indeling, voorstel 7) en welke tellen
 * zichtbaar zijn. Zonder provider: desktop (layout null, alle tellen).
 * Zo hoeven de bestaande componenten hun props niet te veranderen.
 */

import { createContext, useContext } from 'react';
import type { PhoneLayout } from '../../../hooks/usePhoneLayout';

export interface SequencerLayout {
  layout: PhoneLayout;
  /** Telefoon: zichtbare tellen [van, tot) */
  stepRange?: readonly [number, number];
}

export const SequencerLayoutContext = createContext<SequencerLayout>({ layout: null });

export function useSequencerLayout(): SequencerLayout {
  return useContext(SequencerLayoutContext);
}
