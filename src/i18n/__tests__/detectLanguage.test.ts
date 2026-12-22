import { describe, it, expect } from 'vitest';
import { detectBrowserLanguage } from '../detectLanguage';

describe('detectBrowserLanguage', () => {
  it.each([
    { languages: ['nl-NL', 'nl', 'en-US', 'en'], expected: 'nl' },
    { languages: ['nl', 'en'], expected: 'nl' },
    { languages: ['en-US', 'en', 'nl'], expected: 'en' },
    { languages: ['en-GB'], expected: 'en' },
    { languages: ['fy-NL', 'nl', 'en'], expected: 'nl' },
    { languages: ['de-DE', 'de', 'en'], expected: 'en' },
    { languages: ['de-DE'], expected: 'nl' },
    { languages: [undefined], expected: 'nl' },
    { languages: [], expected: 'nl' },
  ])('$languages → $expected', ({ languages, expected }) => {
    expect(detectBrowserLanguage(languages)).toBe(expected);
  });
});
