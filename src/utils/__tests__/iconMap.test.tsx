import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { SampleIcon } from '../iconMap';

const themesDir = join(process.cwd(), 'public', 'themes');
const themes = readdirSync(themesDir).filter((id) => existsSync(join(themesDir, id, 'manifest.json')));

describe('SampleIcon', () => {
  it('toont een vraagteken bij een onbekend icoon', () => {
    const { container } = render(<SampleIcon name="BestaatNiet" />);
    expect(container.textContent).toBe('?');
  });

  // iconMap is een vaste lijst: een icoon dat er niet in staat, wordt in de app een "?".
  it.each(themes)('kent elk geluidsicoon van thema %s', (id) => {
    const manifest = JSON.parse(readFileSync(join(themesDir, id, 'manifest.json'), 'utf8')) as {
      samples: { id: string; icon: string }[];
    };
    const missing = manifest.samples
      .filter((sample) => !render(<SampleIcon name={sample.icon} />).container.querySelector('svg'))
      .map((sample) => `${sample.id}: ${sample.icon}`);
    expect(missing).toEqual([]);
  });
});
