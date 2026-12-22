import { describe, expect, it } from 'vitest';
import { isAllowedOrigin, parseMessage, type Mail } from '../../../../supabase/functions/formulier/bericht';

const base = {
  mode: 'feedback', audience: 'student', category: 'bug', message: 'De knop doet niets',
  screen: 'podium', screenSize: '390x844', userAgent: 'Testbrowser',
};
const parse = (changes: Record<string, unknown> = {}) => parseMessage(JSON.stringify({ ...base, ...changes }));
function mail(changes: Record<string, unknown> = {}): Mail {
  const result = parse(changes);
  if (result.kind !== 'mail') throw new Error(result.kind);
  return result.mail;
}

describe('Edge Function formulier: bericht', () => {
  it('maakt een leesbare mail van een hulpvraag', () => {
    const { subject, text, replyTo } = mail();
    expect(subject).toBe('SoundScout leerling: Iets werkt niet');
    expect(text).toContain('De knop doet niets');
    expect(text).toContain('Scherm: podium');
    expect(replyTo).toBeUndefined();
  });

  it('neemt nooit een e-mailadres van een leerling over', () => {
    const result = mail({ userEmail: 'kind@school.nl' });
    expect(result.replyTo).toBeUndefined();
    expect(result.text).not.toContain('kind@school.nl');
  });

  it('laat een docent antwoord krijgen, maar weigert een vervalst adres', () => {
    expect(mail({ audience: 'teacher', userEmail: 'juf@school.nl' }).replyTo).toBe('juf@school.nl');
    for (const userEmail of ['a@b.nl, c@d.nl', 'a@b.nl\r\nBcc: c@d.nl', '<a@b.nl>', 'geen adres']) {
      expect(parse({ audience: 'teacher', userEmail }).kind, userEmail).toBe('invalid');
    }
  });

  it('kapt lange velden af en haalt regeleinden uit korte velden', () => {
    const { text } = mail({ mode: 'error', message: 'a'.repeat(5000), technical: 'b'.repeat(9000), screen: 'podium\nVan: iemand anders' });
    expect(text.match(/a{400,}/)?.[0]).toHaveLength(500);
    expect(text.match(/b{400,}/)?.[0]).toHaveLength(2500);
    expect(text).toContain('Scherm: podium Van: iemand anders');
  });

  it('herkent een robot aan het onzichtbare veld', () => {
    expect(parse({ website: 'http://spam.example' }).kind).toBe('bot');
  });

  it('weigert onzin', () => {
    for (const body of ['', 'x', 'null', '[]', '{}']) expect(parseMessage(body).kind, body).toBe('invalid');
    expect(parse({ message: 'kort' }).kind).toBe('invalid');
    expect(parse({ category: 'toString' }).kind).toBe('invalid');
    expect(parse({ mode: 'anders' }).kind).toBe('invalid');
  });

  it('laat alleen onze eigen sites toe', () => {
    expect(isAllowedOrigin('https://soundscout.nl')).toBe(true);
    expect(isAllowedOrigin('https://soundscout.nl.example.com')).toBe(false);
    expect(isAllowedOrigin(null)).toBe(false);
  });
});
