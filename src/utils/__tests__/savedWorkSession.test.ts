/**
 * Bewaarcode openen: het werk blijft bij de opdracht waar het is ingeleverd
 * (migratie 051), ook als er intussen een andere opdracht klaarstaat.
 */
import { describe, expect, it } from 'vitest';
import { classSessionForSavedWork } from '../compositionInit';
import type { ActiveAssignment } from '../../lib/assignments';

const ACTIVE: ActiveAssignment = {
  type: 'free', classId: 'k1', className: 'Groep 6', card: { title: 'Nieuwe kaart', bullets: [] },
  peerReview: null, durationLabel: '2 lessen', studentsTypeTitle: true, showSpots: true,
  free: { themeId: 'basis', themeName: 'Basis' },
};

describe('classSessionForSavedWork', () => {
  it('zonder migratie 051 geldt de opdracht van nu', () => {
    expect(classSessionForSavedWork('4827', ACTIVE, {})).toMatchObject({ assignmentType: 'free', assignmentId: 'basis' });
  });

  it('werk zonder opdracht valt onder de opdracht van nu', () => {
    const none = { assignment_type: null, assignment_id: null, assignment_ref: null, assignment_name: null };
    expect(classSessionForSavedWork('4827', ACTIVE, none)?.assignmentId).toBe('basis');
  });

  it('dezelfde opdracht: kaart en tijdsduur gaan mee', () => {
    const session = classSessionForSavedWork('4827', ACTIVE, { assignment_type: 'free', assignment_ref: 'basis' });
    expect(session).toMatchObject({ card: { title: 'Nieuwe kaart' }, durationLabel: '2 lessen' });
  });

  it('een oud storyboard houdt zijn eigen naam, zonder de kaart van de nieuwe opdracht', () => {
    const session = classSessionForSavedWork('4827', ACTIVE, { assignment_type: 'storyboard', assignment_ref: 'schattenjacht' });
    expect(session).toMatchObject({ classCode: '4827', className: 'Groep 6', assignmentType: 'storyboard', assignmentId: 'schattenjacht' });
    expect(session?.assignmentName).toBeTruthy();
    expect(session?.assignmentName).not.toBe('Storyboard');
    expect(session?.card).toBeUndefined();
  });

  it('de naam van een template of praatplaat komt van de server', () => {
    const saved = { assignment_type: 'template' as const, assignment_id: 't1', assignment_ref: null, assignment_name: 'Drumbeat' };
    expect(classSessionForSavedWork('4827', ACTIVE, saved)).toMatchObject({ assignmentId: 't1', assignmentName: 'Drumbeat' });
    expect(classSessionForSavedWork('4827', ACTIVE, { ...saved, assignment_name: null })?.assignmentName).toBe('');
  });
});
