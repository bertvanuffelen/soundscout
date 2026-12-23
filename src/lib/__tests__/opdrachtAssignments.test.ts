/** Compositieopdrachten klaarzetten en herkennen, met en zonder migratie 052. */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const rpc = vi.fn();
const results: Array<{ data?: unknown; error?: unknown; count?: number }> = [];
/** Elke query-stap geeft zichzelf terug; het resultaat komt op volgorde uit `results`. */
const from = vi.fn(() => {
  const query: Record<string, unknown> = {};
  for (const step of ['select', 'eq', 'not', 'order', 'limit', 'single', 'maybeSingle', 'insert']) query[step] = vi.fn(() => query);
  query.then = (resolve: (value: unknown) => void) => resolve({ data: null, error: null, ...results.shift() });
  return query;
});
vi.mock('../supabase', () => ({
  getSupabase: async () => ({ rpc, from, auth: { getUser: async () => ({ data: { user: { id: 'docent' } } }) } }),
}));

import i18n from '../../i18n';
import { activateAssignment, activeAssignmentName, fetchClassAssignment, fetchPreviousLessonByKey, getActiveAssignment } from '../assignments';
import { ensureDerivedCard } from '../assignmentCards';
import { activatePraatplaatFromCatalog } from '../praatplaat';

const KEY = 'op:stilte:basis:free';
const plate = { name: 'x', themeId: 'basis', locationId: 'gymzaal', imageUrl: '/x.jpg' };

beforeEach(async () => {
  await i18n.changeLanguage('nl');
  rpc.mockReset();
  results.length = 0;
});

describe('kenmerk van de les', () => {
  it('gaat mee als de database het kent', async () => {
    rpc.mockResolvedValue({ data: 'id', error: null });
    await activateAssignment('k', { freeThemeId: 'basis', lessonKey: KEY });
    await activatePraatplaatFromCatalog('k', plate, null, false, KEY);
    expect(rpc.mock.calls.map(([, args]) => args.p_lesson_key)).toEqual([KEY, KEY]);
  });

  it('vóór migratie 052: nog een keer, zonder kenmerk', async () => {
    rpc.mockResolvedValueOnce({ data: null, error: { code: 'PGRST202', message: 'Could not find the function' } })
      .mockResolvedValueOnce({ data: 'id', error: null });
    expect(await activateAssignment('k', { freeThemeId: 'basis', lessonKey: KEY })).toBe('id');
    expect('p_lesson_key' in rpc.mock.calls[1][1]).toBe(false);
  });

  it('een echte fout wordt niet nog eens geprobeerd', async () => {
    rpc.mockResolvedValue({ data: null, error: { code: '42501', message: 'geen toegang' } });
    await expect(activateAssignment('k', { freeThemeId: 'basis', lessonKey: KEY })).rejects.toThrow();
    expect(rpc).toHaveBeenCalledTimes(1);
  });
});

describe('fetchPreviousLessonByKey', () => {
  it('alleen een vraag als er werk is ingeleverd', async () => {
    results.push({ data: [{ id: 'les-1', activated_at: 'd' }] }, { count: 4 });
    expect(await fetchPreviousLessonByKey('k', KEY)).toEqual({ activatedAt: 'd', submissionCount: 4 });
    results.push({ data: [{ id: 'les-1', activated_at: 'd' }] }, { count: 0 });
    expect(await fetchPreviousLessonByKey('k', KEY)).toBeNull();
  });

  it('vóór migratie 052 geen vraag; bij een storing een fout', async () => {
    results.push({ error: { code: '42703', message: 'column class_assignments.lesson_key does not exist' } });
    expect(await fetchPreviousLessonByKey('k', KEY)).toBeNull();
    results.push({ error: { code: '500', message: 'stuk' } });
    await expect(fetchPreviousLessonByKey('k', KEY)).rejects.toThrow();
  });
});

describe('leerlingkaart', () => {
  const card = { title: 'De stilte voor de val', bullets: ['a', 'b'] };
  it('bestaande kaart opnieuw gebruiken, anders aanmaken', async () => {
    results.push({ data: [{ id: 'oud', bullets: ['a'] }, { id: 'kaart', bullets: ['a', 'b'] }] });
    expect(await ensureDerivedCard(card)).toBe('kaart');
    results.push({ data: [{ id: 'oud', bullets: ['a'] }] }, { data: { id: 'nieuw' } });
    expect(await ensureDerivedCard(card)).toBe('nieuw');
  });
});

describe('titel van de opdracht', () => {
  const title = 'De stilte voordat het gebeurt';

  it('leerling: vrij en praatplaat heten naar de opdracht, een gewone les naar zijn thema', async () => {
    const answer = (type: string, payload: object, card: object | null) =>
      rpc.mockResolvedValueOnce({ data: [{ assignment_type: type, payload, card, class_id: 'k', class_name: 'Groep 6' }], error: null });
    answer('free', { free_theme_id: 'basis' }, { title, bullets: ['a'] });
    expect(activeAssignmentName((await getActiveAssignment('4827'))!)).toBe(title);
    answer('praatplaat', { praatplaat_id: 'p', name: 'Oude naam', image_url: '/x.jpg', theme_id: 'basis' }, { title, bullets: ['a'] });
    expect(activeAssignmentName((await getActiveAssignment('4827'))!)).toBe(title);
    answer('free', { free_theme_id: 'basis' }, { title: 'Eigen kaart', bullets: ['a'] });
    expect((await getActiveAssignment('4827'))!.free?.title).toBeUndefined();
  });

  it('docent: naam in de klas', async () => {
    const row = { id: 'a', class_id: 'k', assignment_type: 'free', free_theme_id: 'basis', is_active: true, activated_at: 'd', templates: null, praatplaten: null };
    results.push({ data: { ...row, assignment_cards: { title } } });
    expect((await fetchClassAssignment('k'))?.assignmentName).toBe(title);
    results.push({ data: { ...row, assignment_type: 'storyboard', free_theme_id: null, storyboard_ref: 'opdracht-stilte-basis' } });
    expect(await fetchClassAssignment('k')).toMatchObject({ assignmentName: 'De stilte voor de val' });
  });
});
