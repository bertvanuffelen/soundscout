/**
 * De vaste zin over SoundScout staat op één plek (`brand.tagline`). index.html
 * en het manifest kunnen geen i18n lezen en bevatten daarom een kopie; deze
 * test bewaakt dat die gelijk blijft.
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import nl from '../locales/nl.json';

const read = (path: string) => readFileSync(resolve(process.cwd(), path), 'utf8');

describe('vaste zin over SoundScout', () => {
  it('staat letterlijk in elke beschrijving van index.html', () => {
    const html = read('index.html');
    const descriptions = [
      ...html.matchAll(/(?:name|property)="(?:og:|twitter:)?description" content="([^"]*)"/g),
      ...html.matchAll(/"description": "([^"]*)"/g),
    ].map((match) => match[1]);

    expect(descriptions).toHaveLength(4);
    for (const description of descriptions) {
      expect(description.startsWith(nl.brand.tagline)).toBe(true);
    }
  });

  it('staat letterlijk in het manifest', () => {
    expect(JSON.parse(read('public/manifest.json')).description).toBe(nl.brand.tagline);
  });
});
