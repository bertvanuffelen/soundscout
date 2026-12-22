import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { getThemeCoverImage } from '../../data/themes';
import { ThemeIndexSchema, ThemeManifestSchema } from '../manifest';
import { manifestToIndexEntry, manifestToSummary } from '../mapping';

const publicDir = join(process.cwd(), 'public');
const read = (path: string) => JSON.parse(readFileSync(join(publicDir, 'themes', path), 'utf8'));
const kerst = ThemeManifestSchema.parse(read('kerst/manifest.json'));
const URL = '/themes/kerst/manifest.json';

describe('titelbeeld van een thema', () => {
  it('gaat van manifest via de index naar de samenvatting', () => {
    const met = { ...kerst, titleImage: 'images/themes/kerst/titel.jpg' };
    expect(manifestToIndexEntry(met, 'kerst/manifest.json').titleImage).toBe('images/themes/kerst/titel.jpg');
    const summary = manifestToSummary(met, URL);
    expect(summary.titleImage).toBe('/images/themes/kerst/titel.jpg');
    expect(getThemeCoverImage(summary, 'nl')).toBe('/images/themes/kerst/titel.jpg');
    expect(getThemeCoverImage(summary, 'en')).toBe('/images/themes/kerst/titel.jpg');
  });

  it('zonder titelbeeld: de plattegrond in de taal van de lezer', () => {
    const zonder = { ...kerst };
    delete zonder.titleImage;
    const summary = manifestToSummary(zonder, URL);
    expect(getThemeCoverImage(summary, 'nl')).toBe('/images/themes/kerst/plattegrond.jpg');
    expect(getThemeCoverImage(summary, 'en-GB')).toBe('/images/themes/kerst/plattegrond-en.jpg');
  });

  it('elk aangeleverd titelbeeld bestaat en weegt hooguit 500 KB', () => {
    for (const { id, assetBase, titleImage } of ThemeIndexSchema.parse(read('index.json')).themes) {
      if (!titleImage || assetBase !== '/') continue;
      const file = join(publicDir, titleImage);
      expect(existsSync(file), `${id}: ${titleImage}`).toBe(true);
      expect(statSync(file).size, `${id}: ${titleImage}`).toBeLessThanOrEqual(500 * 1024);
    }
  });
});
