import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import i18n from '../../../i18n';
import { Modal } from '../Modal';

/** Laat matchMedia doen alsof dit een telefoon is (of niet). */
function mockLayout(layout: 'portrait' | 'landscape' | null) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches:
      (layout === 'landscape' && query.includes('orientation: landscape'))
      || (layout === 'portrait' && query.includes('orientation: portrait')),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

describe('Modal — telefoonindeling (voorstel 11)', () => {
  beforeEach(async () => { await i18n.changeLanguage('nl'); });
  afterEach(() => { vi.unstubAllGlobals(); });

  it('desktop: geen kruisje en geen grijper, tenzij showClose', () => {
    mockLayout(null);
    render(<Modal isOpen onClose={() => {}} title="Titel">inhoud</Modal>);
    expect(screen.queryByRole('button', { name: 'Sluiten' })).not.toBeInTheDocument();
    expect(screen.queryByTestId('modal-grip')).not.toBeInTheDocument();
  });

  it('staande telefoon: grijper + kruisje; omlaag vegen sluit', () => {
    mockLayout('portrait');
    const onClose = vi.fn();
    render(<Modal isOpen onClose={onClose} title="Titel">inhoud</Modal>);
    expect(screen.getByRole('button', { name: 'Sluiten' })).toBeInTheDocument();
    const grip = screen.getByTestId('modal-grip');
    fireEvent.pointerDown(grip, { clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(grip, { clientY: 150, pointerId: 1 });
    fireEvent.pointerUp(grip, { clientY: 220, pointerId: 1 });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('kort vegen sluit niet; niet-sluitbare modal krijgt geen kruisje', () => {
    mockLayout('portrait');
    const onClose = vi.fn();
    render(
      <Modal isOpen onClose={onClose} title="Titel" closeOnBackdrop={false} closeOnEscape={false}>
        inhoud
      </Modal>,
    );
    expect(screen.queryByRole('button', { name: 'Sluiten' })).not.toBeInTheDocument();
    const grip = screen.getByTestId('modal-grip');
    fireEvent.pointerDown(grip, { clientY: 100, pointerId: 1 });
    fireEvent.pointerUp(grip, { clientY: 300, pointerId: 1 });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('liggende telefoon: kruisje, geen grijper; footer blijft buiten de scrollende inhoud', () => {
    mockLayout('landscape');
    render(
      <Modal isOpen onClose={() => {}} title="Titel" footer={<button type="button">Opslaan</button>}>
        inhoud
      </Modal>,
    );
    expect(screen.getByRole('button', { name: 'Sluiten' })).toBeInTheDocument();
    expect(screen.queryByTestId('modal-grip')).not.toBeInTheDocument();
    const body = document.getElementById('modal-body')!;
    expect(body.contains(screen.getByRole('button', { name: 'Opslaan' }))).toBe(false);
  });
});
