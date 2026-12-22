import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import i18n from '../../../i18n';
import { getWorkshopUrl } from '../../../data/colofon';
import { WorkshopsSection } from '../WorkshopsSection';

describe('WorkshopsSection', () => {
  afterEach(async () => { await i18n.changeLanguage('nl'); });

  it.each([
    ['nl', /Bekijk Geluidenjagers/, /Bekijk de training op maat/, ''],
    ['en', /View Soundhunters/, /View custom training/, '/en'],
  ])('linkt in het %s naar de bijpassende workshoppagina', async (language, classCta, teamCta, prefix) => {
    await i18n.changeLanguage(language);
    render(<WorkshopsSection />);
    expect(screen.getByRole('link', { name: classCta }))
      .toHaveAttribute('href', `https://bertvanuffelen.nl${prefix}/workshops/geluidenjagers`);
    expect(screen.getByRole('link', { name: teamCta }))
      .toHaveAttribute('href', `https://bertvanuffelen.nl${prefix}/workshops/op-maat`);
  });

  it('gebruikt op de lespagina\'s hetzelfde adres', () => {
    const data = JSON.parse(readFileSync('scripts/les-pages-data.json', 'utf8')) as { workshopUrl: string };
    expect(data.workshopUrl).toBe(getWorkshopUrl('class', 'nl'));
  });
});
