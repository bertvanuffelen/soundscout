import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { RecorderPhone } from '../RecorderPhone';
import type { Sample } from '../../../types';

const kat = { id: 's1', name: 'Kat', audioUrl: '/a.mp3', duration: 2, icon: 'Cat', color: '#94A3B8' } as unknown as Sample;
const slots = [kat, null, null, null, null, null];

describe('RecorderPhone (mobiel voorstel 1) (mobiel voorstel 1)', () => {
  for (const variant of ['strip', 'column'] as const) {
    it(`${variant}: tik op een vakje = luisteren, daarna verwijderen kan`, () => {
      const onPreview = vi.fn();
      const onEject = vi.fn();
      const { container } = render(<RecorderPhone slots={slots} onPreview={onPreview} onEject={onEject} variant={variant} />);
      expect(container.querySelectorAll('[data-recorder-slot]')).toHaveLength(6);
      expect(container.querySelector('[data-recorder-eject]')).toBeNull();

      fireEvent.click(container.querySelector('[data-recorder-slot="0"] button')!);
      expect(onPreview).toHaveBeenCalledWith('s1');

      fireEvent.click(container.querySelector('[data-recorder-eject]')!);
      expect(onEject).toHaveBeenCalledWith('s1');
    });
  }

  it('lege vakjes blijven vindbaar voor de vlieg-animatie', () => {
    const { container } = render(<RecorderPhone slots={slots} onPreview={() => {}} onEject={() => {}} variant="strip" />);
    expect(container.querySelectorAll('[data-recorder-slot][data-empty="true"]')).toHaveLength(5);
  });
});
