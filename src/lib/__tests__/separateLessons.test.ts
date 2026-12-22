/** Lessen met dezelfde bron gescheiden (migratie 052), met en zonder de migratie. */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const rpc = vi.fn();
vi.mock('../supabase', () => ({ getSupabase: async () => ({ rpc }) }));

import { activateAssignment, fetchPreviousLesson, getActiveAssignment, reuseAssignment, submissionMatchesAssignment } from '../assignments';
import { activateLessonCard } from '../lessonCards';
import { activatePraatplaatFromCatalog } from '../praatplaat';
import { submitOrUpdateComposition } from '../submissions';
import { mergeLiveAssignment } from '../../utils/liveAssignment';
import { classSessionFromAssignment } from '../../utils/compositionInit';
import type { CompositionData } from '../../types';

const MISSING = { data: null, error: { code: 'PGRST202', message: 'Could not find the function' } };
const lesson = (id: string) => ({ id, type: 'free' as const, templateId: null, praatplaatId: null, storyboardRef: null, freeThemeId: 'basis' });
const active = (lessonId?: string) => ({
  data: [{ assignment_type: 'free', payload: { free_theme_id: 'basis', ...(lessonId ? { lesson_id: lessonId } : {}) }, card: null, class_id: 'k', class_name: 'Groep 6' }],
  error: null,
});

beforeEach(() => rpc.mockReset());

describe('submissionMatchesAssignment', () => {
  it('met migratie: alleen de eigen les telt, ook bij dezelfde bron', () => {
    const work = { assignment_ref: 'basis', class_assignment_id: 'les-1' };
    expect(submissionMatchesAssignment(work, lesson('les-1'))).toBe(true);
    expect(submissionMatchesAssignment(work, lesson('les-2'))).toBe(false);
    expect(submissionMatchesAssignment({ ...work, class_assignment_id: null }, lesson('les-1'))).toBe(false);
  });
  it('zonder migratie: de bron telt, zoals altijd', () => {
    expect(submissionMatchesAssignment({ assignment_ref: 'basis' }, lesson('les-2'))).toBe(true);
  });
});

describe('leerling', () => {
  it('neemt het lesnummer mee in de sessie en ziet een nieuwe les met dezelfde bron als andere opdracht', async () => {
    rpc.mockResolvedValueOnce(active('les-1')).mockResolvedValueOnce(active('les-2')).mockResolvedValueOnce(active());
    const one = (await getActiveAssignment('4827'))!;
    const two = (await getActiveAssignment('4827'))!;
    const old = (await getActiveAssignment('4827'))!;
    const session = classSessionFromAssignment('4827', one)!;
    expect(session.lessonId).toBe('les-1');
    expect(mergeLiveAssignment(session, one, 'basis').assignmentChanged).toBe(false);
    expect(mergeLiveAssignment(session, two, 'basis').assignmentChanged).toBe(true);
    // Zonder migratie, of een sessie van daarvoor: geen vals alarm
    expect(mergeLiveAssignment(session, old, 'basis').assignmentChanged).toBe(false);
    expect(mergeLiveAssignment({ ...session, lessonId: undefined }, two, 'basis').assignmentChanged).toBe(false);
  });
  it('stuurt het lesnummer bij het inleveren mee, en niets extra als het er niet is', async () => {
    rpc.mockResolvedValue({ data: [{ submission_id: 's' }], error: null });
    const base = { classCode: '4827', compositionName: 'S', compositionData: { tracks: [] } as unknown as CompositionData };
    await submitOrUpdateComposition({ ...base, lessonId: 'les-1' });
    await submitOrUpdateComposition(base);
    expect(rpc.mock.calls[0][1].p_composition_data).toEqual({ tracks: [], lessonId: 'les-1' });
    expect(rpc.mock.calls[1][1].p_composition_data).toEqual({ tracks: [] });
  });
});

describe('docent', () => {
  it('stuurt p_new_lesson alleen mee bij een nieuwe les', async () => {
    rpc.mockResolvedValue({ data: 'id', error: null });
    const plate = { name: 'x', themeId: 'basis', locationId: 'l', imageUrl: '/x.jpg' };
    for (const isNew of [undefined, true]) {
      await activateAssignment('k', { freeThemeId: 'basis', newLesson: isNew });
      await activateLessonCard('l', 'k', isNew);
      await activatePraatplaatFromCatalog('k', plate, null, isNew);
    }
    const sent = rpc.mock.calls.map(([, args]) => (args as Record<string, unknown>).p_new_lesson);
    expect(sent).toEqual([undefined, undefined, undefined, true, true, true]);
    expect('p_new_lesson' in rpc.mock.calls[0][1]).toBe(false);
  });
  it('vorige les: alleen vragen als er werk is; zonder migratie nooit; bij een storing wel een fout', async () => {
    rpc.mockResolvedValueOnce({ data: [{ activated_at: 'd', submission_count: 3 }], error: null });
    expect(await fetchPreviousLesson('k', { freeThemeId: 'basis' })).toEqual({ activatedAt: 'd', submissionCount: 3 });
    rpc.mockResolvedValueOnce({ data: [{ activated_at: 'd', submission_count: 0 }], error: null });
    expect(await fetchPreviousLesson('k', { freeThemeId: 'basis' })).toBeNull();
    rpc.mockResolvedValueOnce(MISSING);
    expect(await fetchPreviousLesson('k', { freeThemeId: 'basis' })).toBeNull();
    rpc.mockResolvedValueOnce({ data: null, error: { message: 'storing' } });
    await expect(fetchPreviousLesson('k', { freeThemeId: 'basis' })).rejects.toThrow();
  });
  it('opnieuw gebruiken meldt het als de database dit nog niet kent', async () => {
    rpc.mockResolvedValueOnce({ data: 'id', error: null }).mockResolvedValueOnce(MISSING);
    expect(await reuseAssignment('a', true)).toBe(true);
    expect(await reuseAssignment('a', true)).toBe(false);
  });
});
