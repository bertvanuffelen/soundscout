/**
 * phoneSheet — klassen voor handgerolde vensters (die niet <Modal> gebruiken),
 * zodat ze op een telefoon hetzelfde doen als <Modal> (mobiel voorstel 11):
 * staand een paneel van onderen, liggend de volle hoogte met scrollende inhoud.
 * Tablet en desktop veranderen niet: alles hangt aan `portrait-phone:` /
 * `short:` / `phone:`.
 *
 * Let op: `phone:` steeds samen met `short:` — de liggende helft van de
 * `phone:`-variant komt niet in de CSS terecht (zie index.css).
 * De strings staan letterlijk hier zodat Tailwind ze vindt.
 */

/** Op de buitenste laag (backdrop-container, `fixed inset-0 flex …`) */
export const PHONE_SHEET_OVERLAY =
  'portrait-phone:items-end portrait-phone:p-0 portrait-phone:pt-[max(1rem,env(safe-area-inset-top))] short:py-2';

/** Op het venster zelf */
export const PHONE_SHEET_PANEL =
  'portrait-phone:max-w-none portrait-phone:rounded-b-none portrait-phone:rounded-t-3xl portrait-phone:max-h-[90dvh] portrait-phone:overflow-y-auto portrait-phone:overscroll-contain portrait-phone:pb-[max(1.5rem,env(safe-area-inset-bottom))] short:max-h-[calc(100dvh-1rem)] short:overflow-y-auto short:overscroll-contain';

/** Op het sluitkruisje: minstens 44×44px op een telefoon */
export const PHONE_CLOSE_BUTTON =
  'phone:inline-flex phone:items-center phone:justify-center phone:min-w-11 phone:min-h-11 short:inline-flex short:items-center short:justify-center short:min-w-11 short:min-h-11';
