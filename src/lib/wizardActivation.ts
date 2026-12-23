/**
 * wizardActivation — zet de keuze uit de opdracht-wizard klaar voor een klas.
 *
 * Geen nieuwe RPC's of migraties: eerst activeren met de bestaande functies
 * (activate_assignment / activate_praatplaat_from_catalog / activate_lesson_card),
 * daarna de instellingen uit stap 2 doorzetten op de nieuwe actieve opdracht
 * (duur, opdrachtkaart, geluidenthema, klasgenoten laten luisteren).
 *
 * De afhankelijkheden worden geïnjecteerd, zodat de volgorde en de
 * foutafhandeling zonder netwerk te testen zijn.
 */

import type { AssignmentType, ClassAssignmentRow, LessonSource } from './assignments';
import type { OpdrachtkaartContent } from '../types';

export interface PraatplaatEntry {
  name: string;
  themeId: string;
  locationId: string;
  imageUrl: string;
}

export type WizardChoice =
  | { kind: 'lesson'; lessonCardId: string; type: AssignmentType }
  | { kind: 'template'; templateId: string }
  | { kind: 'praatplaat'; entry: PraatplaatEntry }
  | { kind: 'storyboard'; storyboardRef: string }
  | { kind: 'free'; themeId: string }
  | OpdrachtWizardChoice;

/** Een compositieopdracht uit Lesideeën, al omgezet naar bron + leerlingkaart. */
export interface OpdrachtWizardChoice {
  kind: 'opdracht';
  type: AssignmentType;
  /** Eigen kenmerk, zodat lessen met dezelfde bron uit elkaar blijven (052) */
  lessonKey: string;
  card: OpdrachtkaartContent;
  storyboardRef: string;
  themeId: string;
  /** Beeld van de locatie, bij een praatplaat */
  entry: PraatplaatEntry;
  /** builtin_key van het beginstuk, bij een template */
  templateKey: string | null;
  showSpots: boolean;
}

export interface WizardSettings {
  /** Gekozen eigen opdrachtkaart; null = standaarduitleg (of die van de les) */
  cardId: string | null;
  /** true als de docent de uitleg-keuze bewust heeft aangepast */
  cardTouched: boolean;
  /** Tijdsduur-vermelding voor leerlingen; leeg = geen */
  durationLabel: string;
  /** Klasgenoten laten luisteren (peer-feedback) aan */
  peerEnabled: boolean;
  /** Geluidenthema bij een praatplaat; null = thema van de plaat zelf */
  praatplaatThemeId: string | null;
  /** Praatplaat: plekken op de plaat? (migratie 047). null = niet aangeraakt:
   *  eigen opdracht → tonen, kant-en-klare les → wat de les meegeeft. */
  showSpots: boolean | null;
}

export interface ActivationDeps {
  activateAssignment: (
    classId: string,
    ref: { templateId?: string; storyboardRef?: string; freeThemeId?: string; cardId?: string | null; newLesson?: boolean; lessonKey?: string },
  ) => Promise<unknown>;
  activatePraatplaatFromCatalog: (classId: string, entry: PraatplaatEntry, cardId?: string | null, newLesson?: boolean, lessonKey?: string) => Promise<unknown>;
  activateLessonCard: (lessonCardId: string, classId: string, newLesson?: boolean) => Promise<unknown>;
  /** Leerlingkaart van een compositieopdracht zoeken of aanmaken → id */
  ensureDerivedCard: (card: OpdrachtkaartContent) => Promise<string>;
  /** Id van een klaarstaand beginstuk (systeemtemplate) */
  findSystemTemplate: (builtinKey: string) => Promise<string>;
  fetchClassAssignment: (classId: string) => Promise<ClassAssignmentRow | null>;
  updateAssignmentDuration: (assignmentId: string, label: string | null) => Promise<void>;
  updateAssignmentCard: (assignmentId: string, cardId: string | null) => Promise<void>;
  updatePraatplaatTheme: (praatplaatId: string, themeId: string) => Promise<void>;
  setAssignmentPeerReview: (assignmentId: string, enabled: boolean, feedbackCardId: string | null) => Promise<void>;
  /** Huidige "Plekken tonen" van de opdracht; null = kolom bestaat nog niet */
  fetchShowSpots: (assignmentId: string) => Promise<boolean | null>;
  updateShowSpots: (assignmentId: string, value: boolean) => Promise<void>;
}

export interface ActivationResult {
  assignment: ClassAssignmentRow;
  /** Instellingen die niet doorgezet konden worden (de opdracht staat wél klaar) */
  failedSettings: Array<'duration' | 'card' | 'theme' | 'peer' | 'spots'>;
}

/** Vorm van een wizard-keuze (voor kleur, icoon en welke instellingen gelden). */
export function choiceType(choice: WizardChoice): AssignmentType {
  switch (choice.kind) {
    case 'lesson':
    case 'opdracht': return choice.type;
    case 'template': return 'template';
    case 'praatplaat': return 'praatplaat';
    case 'storyboard': return 'storyboard';
    case 'free': return 'free';
  }
}

/** De bron van een keuze, om een eerdere les mee op te zoeken (migratie 052). */
export function choiceSource(choice: Exclude<WizardChoice, OpdrachtWizardChoice>): LessonSource {
  switch (choice.kind) {
    case 'lesson': return { lessonCardId: choice.lessonCardId };
    case 'template': return { templateId: choice.templateId };
    case 'praatplaat': return { imageUrl: choice.entry.imageUrl };
    case 'storyboard': return { storyboardRef: choice.storyboardRef };
    case 'free': return { freeThemeId: choice.themeId };
  }
}

async function activateOpdracht(
  classId: string,
  choice: OpdrachtWizardChoice,
  settings: WizardSettings,
  deps: ActivationDeps,
  newLesson: boolean,
): Promise<void> {
  const cardId = settings.cardId ?? await deps.ensureDerivedCard(choice.card);
  const { lessonKey } = choice;
  if (choice.type === 'praatplaat') {
    await deps.activatePraatplaatFromCatalog(classId, choice.entry, cardId, newLesson, lessonKey);
    return;
  }
  const source = choice.type === 'storyboard' ? { storyboardRef: choice.storyboardRef }
    : choice.type === 'free' ? { freeThemeId: choice.themeId }
    : { templateId: await deps.findSystemTemplate(choice.templateKey ?? '') };
  await deps.activateAssignment(classId, { ...source, cardId, lessonKey, ...(newLesson ? { newLesson } : {}) });
}

export async function activateFromWizard(
  classId: string,
  choice: WizardChoice,
  settings: WizardSettings,
  deps: ActivationDeps,
  /** Nieuwe les beginnen in plaats van verder met de vorige (migratie 052) */
  newLesson = false,
): Promise<ActivationResult> {
  // Bij een leskaart levert de les zelf de uitleg; anders gaat de kaartkeuze
  // direct mee met de activatie.
  const cardId = settings.cardId;
  // Leeg als het niet hoeft: vóór migratie 052 kent de database dit niet
  const lessonArg: [] | [true] = newLesson ? [true] : [];
  const lessonOpt = newLesson ? { newLesson } : {};

  // 1. Activeren (fouten hier zijn echte fouten: er staat dan niets klaar)
  switch (choice.kind) {
    case 'lesson':
      await deps.activateLessonCard(choice.lessonCardId, classId, ...lessonArg);
      break;
    case 'template':
      await deps.activateAssignment(classId, { templateId: choice.templateId, cardId, ...lessonOpt });
      break;
    case 'storyboard':
      await deps.activateAssignment(classId, { storyboardRef: choice.storyboardRef, cardId, ...lessonOpt });
      break;
    case 'free':
      await deps.activateAssignment(classId, { freeThemeId: choice.themeId, cardId, ...lessonOpt });
      break;
    case 'praatplaat':
      await deps.activatePraatplaatFromCatalog(
        classId,
        { ...choice.entry, themeId: settings.praatplaatThemeId ?? choice.entry.themeId },
        cardId,
        ...lessonArg,
      );
      break;
    case 'opdracht':
      await activateOpdracht(classId, choice, settings, deps, newLesson);
      break;
  }

  let assignment = await deps.fetchClassAssignment(classId);
  if (!assignment) throw new Error('activateFromWizard: geen actieve opdracht na activeren');

  // 2. Instellingen doorzetten — een mislukte instelling blokkeert niets
  const failedSettings: ActivationResult['failedSettings'] = [];
  const tryStep = async (name: ActivationResult['failedSettings'][number], fn: () => Promise<void>) => {
    try {
      await fn();
    } catch {
      failedSettings.push(name);
    }
  };
  const id = assignment.id;
  let changed = false;

  if (choice.kind === 'lesson' && settings.cardTouched) {
    await tryStep('card', () => deps.updateAssignmentCard(id, settings.cardId));
    changed = true;
  }
  if (
    choice.kind === 'lesson'
    && choiceType(choice) === 'praatplaat'
    && settings.praatplaatThemeId
    && assignment.praatplaatId
    && assignment.praatplaatThemeId !== settings.praatplaatThemeId
  ) {
    const ppId = assignment.praatplaatId;
    const themeId = settings.praatplaatThemeId;
    await tryStep('theme', () => deps.updatePraatplaatTheme(ppId, themeId));
    changed = true;
  }
  // Plekken tonen (047). Eigen praatplaat: altijd de gekozen stand zetten
  // (een heractiveerde opdracht kan nog op "verborgen" staan). Kant-en-klare
  // les: de server zet de stand van de les; alleen een bewuste wijziging gaat
  // eroverheen. Bestaat de kolom nog niet, dan valt er niets te zetten.
  if (assignment.type === 'praatplaat') {
    const wanted = choice.kind === 'lesson'
      ? settings.showSpots
      : (settings.showSpots ?? (choice.kind === 'opdracht' ? choice.showSpots : true));
    if (wanted !== null) {
      await tryStep('spots', async () => {
        const currentValue = await deps.fetchShowSpots(id);
        if (currentValue === null) {
          // Verbergen mag niet stil mislukken: dan stonden de plekken tóch op het bord
          if (!wanted) throw new Error('show_spots ontbreekt');
          return;
        }
        if (currentValue !== wanted) await deps.updateShowSpots(id, wanted);
      });
    }
  }
  const duration = settings.durationLabel.trim();
  if (duration) {
    await tryStep('duration', () => deps.updateAssignmentDuration(id, duration));
    changed = true;
  }
  if (settings.peerEnabled) {
    // null = de server kiest de ingebouwde standaardkaart (migratie 028)
    await tryStep('peer', () => deps.setAssignmentPeerReview(id, true, null));
    changed = true;
  }

  if (changed) {
    assignment = (await deps.fetchClassAssignment(classId)) ?? assignment;
  }
  return { assignment, failedSettings };
}
