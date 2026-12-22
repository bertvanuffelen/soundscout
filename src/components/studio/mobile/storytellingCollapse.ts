import { createContext } from 'react';

/**
 * Telefoon: "beeld inklappen" voor het StorytellingPanel. De telefoonindeling
 * levert de handler via deze context, zodat het paneel zelf (desktop) geen
 * nieuwe prop nodig heeft. Geen provider = geen inklapknop.
 */
export const StorytellingCollapseContext = createContext<(() => void) | null>(null);
