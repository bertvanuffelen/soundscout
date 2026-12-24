/**
 * Snelle weg in de wizard (mockup C1): meteen klaarzetten en de code tonen,
 * maar nooit blind een lopende opdracht vervangen.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import i18n from '../../../../i18n';
import type { TeacherClass } from '../../../../hooks/useClasses';

const lesson = {
  id: 'les-1', isBuiltin: false, builtinKey: null, assignmentType: 'free', freeThemeId: 'basis',
  templateId: null, praatplaatRef: null, ppThemeId: null, ppLocationId: null, ppImageUrl: null, storyboardRef: null,
  cardId: null, cardInline: null, title: 'Geluiden van de boerderij', level: null, lessonGoal: null, phases: [], coverImage: null, pdfUrl: null, createdAt: '',
};
const fetchClassAssignment = vi.fn();
const activateFromWizard = vi.fn();
const fetchPreviousLesson = vi.fn();
const fetchPreviousLessonByKey = vi.fn();

vi.mock('@tanstack/react-query', () => ({ useQueryClient: () => ({ invalidateQueries: vi.fn() }) }));
vi.mock('../../../../query/cache', () => ({ useTeacherId: () => 'teacher-1' }));
vi.mock('../../../../hooks/useTemplates', () => ({ useTemplates: () => ({ templates: [] }) }));
vi.mock('../../../../hooks/useAssignmentCards', () => ({ useAssignmentCards: () => ({ cards: [] }) }));
vi.mock('../../../../hooks/useLessonCards', () => ({ useLessonCards: () => ({ cards: [lesson], loading: false }) }));
vi.mock('../useAssignmentSources', () => ({ useAssignmentSources: () => ({ sourcesFor: () => [], templatesLoading: false }) }));
vi.mock('../../../../lib/assignments', async (orig) => ({ ...(await orig<object>()), fetchClassAssignment: (...a: unknown[]) => fetchClassAssignment(...a), fetchPreviousLesson: (...a: unknown[]) => fetchPreviousLesson(...a), fetchPreviousLessonByKey: (...a: unknown[]) => fetchPreviousLessonByKey(...a) }));
vi.mock('../../../../lib/wizardActivation', async (orig) => ({ ...(await orig<object>()), activateFromWizard: (...a: unknown[]) => activateFromWizard(...a) }));
vi.mock('../../ClassCodeBoard', () => ({ ClassCodeBoard: () => <div data-testid="code-board" /> }));
vi.mock('../StudentPreview', () => ({ StudentPreview: () => null }));
vi.mock('../AssignmentSettingsFields', () => ({ AssignmentSettingsFields: () => null }));

import { AssignmentWizard } from '../AssignmentWizard';

const klas = { id: 'k1', name: 'Groep 6a', code: '4827' } as unknown as TeacherClass;
const row = { id: 'a1', assignmentName: 'Oude opdracht' };
const props = { classData: klas, initialLesson: { kind: 'card' as const, id: 'les-1' }, onCancel: () => {}, onToClass: () => {} };

describe('AssignmentWizard — snelle weg', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('nl');
    fetchClassAssignment.mockReset();
    activateFromWizard.mockReset();
    fetchPreviousLesson.mockReset().mockResolvedValue(null);
    fetchPreviousLessonByKey.mockReset().mockResolvedValue(null);
  });

  it('geen lopende opdracht: zet meteen klaar en toont de code op het bord', async () => {
    fetchClassAssignment.mockResolvedValue(null);
    activateFromWizard.mockResolvedValue({ assignment: row, failedSettings: [] });
    render(<AssignmentWizard {...props} autoStart />);
    expect(screen.getByTestId('wizard-autostart')).toBeInTheDocument();
    expect(await screen.findByTestId('code-board')).toBeInTheDocument();
    expect(activateFromWizard).toHaveBeenCalledTimes(1);
    expect(activateFromWizard.mock.calls[0][0]).toBe('k1');
    expect(activateFromWizard.mock.calls[0][1]).toMatchObject({ kind: 'lesson', lessonCardId: 'les-1' });
  });

  it('er staat al een opdracht klaar: niet vervangen, wel de waarschuwing op stap 2', async () => {
    fetchClassAssignment.mockResolvedValue(row);
    render(<AssignmentWizard {...props} autoStart />);
    expect(await screen.findByText(/Oude opdracht/)).toBeInTheDocument();
    expect(activateFromWizard).not.toHaveBeenCalled();
    expect(screen.queryByTestId('wizard-autostart')).not.toBeInTheDocument();
    expect(screen.queryByTestId('code-board')).not.toBeInTheDocument();
  });

  it.each([['Nieuwe les', true], ['Verder met de vorige', false]])('les al eens gedaan: eerst kiezen, "%s" geeft newLesson=%s', async (label, newLesson) => {
    fetchClassAssignment.mockResolvedValue(null);
    fetchPreviousLesson.mockResolvedValue({ activatedAt: '2026-11-26T08:00:00Z', submissionCount: 12 });
    activateFromWizard.mockResolvedValue({ assignment: row, failedSettings: [] });
    render(<AssignmentWizard {...props} autoStart />);
    expect(await screen.findByText(/Er zijn 12 soundscapes ingeleverd/)).toBeInTheDocument();
    expect(fetchPreviousLesson).toHaveBeenCalledWith('k1', { lessonCardId: 'les-1' });
    expect(activateFromWizard).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: new RegExp(label) }));
    expect(await screen.findByTestId('code-board')).toBeInTheDocument();
    expect(activateFromWizard).toHaveBeenCalledTimes(1);
    expect(activateFromWizard.mock.calls[0][4]).toBe(newLesson);
  });

  it('nakijken of de les al gedaan is mislukt: niet stil doorgaan', async () => {
    fetchClassAssignment.mockResolvedValue(null);
    fetchPreviousLesson.mockRejectedValue(new Error('offline'));
    render(<AssignmentWizard {...props} autoStart />);
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(activateFromWizard).not.toHaveBeenCalled();
  });

  it('klaarzetten mislukt: de docent blijft op stap 2 met de foutmelding, geen tweede poging', async () => {
    fetchClassAssignment.mockResolvedValue(null);
    activateFromWizard.mockRejectedValue(new Error('offline'));
    render(<AssignmentWizard {...props} autoStart />);
    await waitFor(() => expect(activateFromWizard).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(screen.queryByTestId('wizard-autostart')).not.toBeInTheDocument());
    expect(screen.queryByTestId('code-board')).not.toBeInTheDocument();
    await new Promise((r) => setTimeout(r, 30));
    expect(activateFromWizard).toHaveBeenCalledTimes(1);
  });

  it('compositieopdracht: zoekt een eerdere les op kenmerk en zet hem klaar met kaart en duur', async () => {
    fetchClassAssignment.mockResolvedValue(null);
    activateFromWizard.mockResolvedValue({ assignment: row, failedSettings: [] });
    const choice = { opdrachtId: 'stilte', themeId: 'basis', way: 'storyboard' as const };
    render(<AssignmentWizard {...props} initialLesson={{ kind: 'opdracht', choice }} autoStart />);
    expect(await screen.findByTestId('code-board')).toBeInTheDocument();
    expect(fetchPreviousLessonByKey).toHaveBeenCalledWith('k1', 'op:stilte:basis:storyboard');
    expect(fetchPreviousLesson).not.toHaveBeenCalled();
    expect(activateFromWizard.mock.calls[0][1]).toMatchObject({
      kind: 'opdracht', storyboardRef: 'opdracht-stilte-basis', card: { title: 'De stilte voor de val' },
    });
    expect(activateFromWizard.mock.calls[0][2]).toMatchObject({ durationLabel: '1 les' });
  });

  it('compositieopdracht op stap 2: terug gaat naar de opdrachtpagina, niet naar stap 1', async () => {
    fetchClassAssignment.mockResolvedValue(null);
    const onCancel = vi.fn();
    const choice = { opdrachtId: 'stilte', themeId: 'basis', way: 'free' as const };
    render(<AssignmentWizard {...props} initialLesson={{ kind: 'opdracht', choice }} onCancel={onCancel} />);
    expect(screen.getAllByText('De stilte voordat het gebeurt').length).toBeGreaterThan(0);
    fireEvent.click(screen.getAllByRole('button', { name: /Wijzig/ })[0]);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('zonder snelle weg gebeurt er niets vanzelf', async () => {
    fetchClassAssignment.mockResolvedValue(null);
    render(<AssignmentWizard {...props} />);
    await waitFor(() => expect(fetchClassAssignment).toHaveBeenCalled());
    await new Promise((r) => setTimeout(r, 30));
    expect(activateFromWizard).not.toHaveBeenCalled();
    expect(screen.queryByTestId('wizard-autostart')).not.toBeInTheDocument();
  });
});
