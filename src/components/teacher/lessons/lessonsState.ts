/**
 * Toestand van het tabblad Lesideeën. Staat in TeacherPage, zodat een docent
 * na de opdracht-wizard terugkomt op dezelfde les, met dezelfde filters.
 */

import type { LevelBucket } from '../../../lib/lessonCards';
import type { Opdracht, OpdrachtAngle, OpdrachtChoice } from '../../../opdrachten';
import { getThemeSeasonInfo, isThemeVisible } from '../../../data/themes';

export interface LessonFilters {
  query: string;
  group: LevelBucket | null;
  angle: OpdrachtAngle | null;
  themeId: string | null;
}

/** De les die open is: een compositieopdracht of een leskaart */
export type OpenLesson =
  | { kind: 'opdracht'; choice: OpdrachtChoice }
  | { kind: 'card'; id: string }
  | { kind: 'builtin'; builtinKey: string };

export interface LessonsState {
  open: OpenLesson | null;
  filters: LessonFilters;
}

export const NO_FILTERS: LessonFilters = { query: '', group: null, angle: null, themeId: null };
export const EMPTY_LESSONS: LessonsState = { open: null, filters: NO_FILTERS };

/** Wat de wizard meekrijgt vanuit Lesideeën */
export type WizardLesson =
  | { kind: 'card'; id: string }
  | { kind: 'opdracht'; choice: OpdrachtChoice };

/** Thema waarmee een opdracht opent: het gekozen filter, anders het eerste thema in het seizoen. */
export function startTheme(opdracht: Opdracht, filterThemeId: string | null): string {
  const visible = opdracht.themes.map((th) => th.themeId).filter(isThemeVisible);
  if (filterThemeId && visible.includes(filterThemeId)) return filterThemeId;
  return visible.find((id) => getThemeSeasonInfo(id).inSeason) ?? visible[0] ?? opdracht.themes[0].themeId;
}
