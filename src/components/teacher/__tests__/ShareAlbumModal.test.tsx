/** Klasalbum en praatplaat delen: standaard zonder namen van leerlingen (migratie 054). */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '../../../i18n';
import i18n from '../../../i18n';

const share = vi.fn();
const fetchNames = vi.fn();
const updateNames = vi.fn();
vi.mock('../../../lib/albums', () => ({
  shareClassAlbum: (...a: unknown[]) => share(...a),
}));
vi.mock('../../../lib/praatplaat', () => ({ sharePraatplaat: (...a: unknown[]) => share(...a) }));
vi.mock('../../../lib/shareNames', () => ({
  fetchShareNames: (...a: unknown[]) => fetchNames(...a),
  updateShareNames: (...a: unknown[]) => updateNames(...a),
}));

import { ShareAlbumModal } from '../ShareAlbumModal';
import { SharePraatplaatModal } from '../SharePraatplaatModal';

const open = () => render(
  <ShareAlbumModal isOpen onClose={() => {}} assignmentId="les-1" assignmentName="Vrij" submittedCount={2} />,
);
const LABEL = 'Namen van leerlingen tonen';

describe('ShareAlbumModal: namen', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('nl');
    [share, fetchNames, updateNames].forEach((m) => m.mockReset());
    share.mockResolvedValue('ABCD2345');
  });

  it('nieuw album: namen staan uit, en de docent kan ze aanzetten', async () => {
    fetchNames.mockResolvedValue(false);
    updateNames.mockResolvedValue(true);
    open();
    const toggle = await screen.findByRole('switch', { name: LABEL });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    expect(updateNames).not.toHaveBeenCalled();

    fireEvent.click(toggle);
    await waitFor(() => expect(toggle).toHaveAttribute('aria-checked', 'true'));
    expect(updateNames).toHaveBeenCalledWith('class_assignments', 'les-1', true);
  });

  it('mislukt uitzetten: de schakelaar blijft aan en er staat een melding', async () => {
    fetchNames.mockResolvedValue(true);
    updateNames.mockRejectedValue(new Error('geweigerd'));
    open();
    const toggle = await screen.findByRole('switch', { name: LABEL });
    fireEvent.click(toggle);
    expect(await screen.findByRole('alert')).toHaveTextContent('geweigerd');
    expect(toggle).toHaveAttribute('aria-checked', 'true');
  });

  it('database zonder migratie 054: geen schakelaar, wel eerlijk dat namen erbij staan', async () => {
    fetchNames.mockResolvedValue(null);
    open();
    expect(await screen.findByText(/Delen zonder namen kan nu nog niet/)).toBeInTheDocument();
    expect(screen.queryByRole('switch')).toBeNull();
    expect(screen.getByText('ABCD2345')).toBeInTheDocument();
  });

  it('keuze niet op te halen: geen link tonen', async () => {
    fetchNames.mockRejectedValue(new Error('storing'));
    open();
    expect(await screen.findByRole('alert')).toHaveTextContent('storing');
    expect(screen.queryByText('ABCD2345')).toBeNull();
  });
});

describe('SharePraatplaatModal: namen op de luisterpagina', () => {
  const openBoard = () => {
    render(<SharePraatplaatModal isOpen onClose={() => {}} classCode="4827" praatplaatName="Fabriek" praatplaatId="pp-1" />);
    fireEvent.click(screen.getByRole('button', { name: 'Maak luisterpagina aan' }));
  };
  beforeEach(async () => {
    await i18n.changeLanguage('nl');
    [share, fetchNames, updateNames].forEach((m) => m.mockReset());
    share.mockResolvedValue('ABCD2345');
  });

  it('namen staan uit, en de docent kan ze per link aanzetten', async () => {
    fetchNames.mockResolvedValue(false);
    updateNames.mockResolvedValue(true);
    openBoard();
    const toggle = await screen.findByRole('switch', { name: LABEL });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(toggle);
    await waitFor(() => expect(toggle).toHaveAttribute('aria-checked', 'true'));
    expect(updateNames).toHaveBeenCalledWith('praatplaten', 'pp-1', true);
  });

  it('keuze niet op te halen: melding, en geen link', async () => {
    fetchNames.mockRejectedValue(new Error('storing'));
    openBoard();
    expect(await screen.findByText('storing')).toBeInTheDocument();
    expect(screen.queryByText(/ABCD2345/)).toBeNull();
  });
});
