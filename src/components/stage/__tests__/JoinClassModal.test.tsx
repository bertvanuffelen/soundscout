import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '../../../i18n';
import i18n from '../../../i18n';
import { JoinClassModal } from '../JoinClassModal';
import { getActiveAssignment, type ActiveAssignment } from '../../../lib/assignments';

vi.mock('../../../lib/assignments', async (original) => ({
  ...(await original<typeof import('../../../lib/assignments')>()),
  getActiveAssignment: vi.fn(),
}));

const BASE = {
  classId: 'k1', className: 'Groep 6', card: null, peerReview: null,
  durationLabel: null, studentsTypeTitle: true, showSpots: true,
};
const STORY = {
  ...BASE, type: 'storyboard',
  storyboard: { ref: 'kraken', nameKey: 'De Kraken', coverImage: null, imageCount: 4, themeId: 'basis' },
} as unknown as ActiveAssignment;
const FREE: ActiveAssignment = { ...BASE, type: 'free', free: { themeId: 'basis', themeName: 'De stad' } };

async function open(assignment: ActiveAssignment, storyboardId: string | null) {
  vi.mocked(getActiveAssignment).mockResolvedValue(assignment);
  const onJoin = vi.fn();
  render(<JoinClassModal isOpen storyboardId={storyboardId} onClose={() => {}} onJoin={onJoin} />);
  fireEvent.change(screen.getByPlaceholderText('0000'), { target: { value: '4827' } });
  await screen.findByText('Groep 6 gevonden');
  return onJoin;
}

describe('JoinClassModal', () => {
  beforeEach(async () => { await i18n.changeLanguage('nl'); });

  it('vrij werk bij een storyboard: noemt de opdracht en vraagt "Toch inleveren"', async () => {
    const onJoin = await open(STORY, null);
    expect(screen.getByText('Opdracht: De Kraken')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Toch inleveren' }));
    expect(onJoin).toHaveBeenCalledWith('4827', STORY);
  });

  it('werk bij een ander verhaal krijgt ook "Toch inleveren"', async () => {
    await open(STORY, 'schattenjacht');
    expect(screen.getByRole('button', { name: 'Toch inleveren' })).toBeTruthy();
  });

  it('werk bij hetzelfde verhaal, of een vrije opdracht: gewoon "Lever in"', async () => {
    await open(STORY, 'kraken');
    expect(screen.getByRole('button', { name: 'Lever in' })).toBeTruthy();
  });

  it('een vrije opdracht wordt genoemd, met de gewone knop', async () => {
    await open(FREE, null);
    expect(screen.getByText('Opdracht: De stad')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Lever in' })).toBeTruthy();
  });
});
