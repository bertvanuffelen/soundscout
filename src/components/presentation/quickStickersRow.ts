import { createContext } from 'react';

/**
 * Telefoon staand: QuickStickers als één rij met tekst die je opzij veegt
 * (i.p.v. de doorlopende knoppen op het digibord). De telefoonindeling zet
 * dit via de context aan, zodat QuickStickers zelf geen nieuwe prop krijgt.
 */
export const QuickStickersRowContext = createContext(false);
