import { afterEach, describe, expect, it } from 'vitest';
import { detectFeedbackAudience, getScreenName, redactCodes } from '../feedbackPrivacy';

describe('getScreenName', () => {
  it.each([
    ['/', 'start'],
    ['/podium', 'podium'],
    ['/locatie/park', 'locatie'],
    ['/gedeeld/ABCD2345', 'gedeeld'],
    ['/praatplaat/gedeeld/ABCD2345', 'praatplaat/gedeeld'],
    ['/album/ABCD2345/', 'album'],
    ['/praatplaat/plek', 'praatplaat/plek'],
    ['/teacher.html', 'teacher'],
    ['/iets/ABCD2345', 'onbekend'],
  ])('%s wordt %s', (path, expected) => {
    expect(getScreenName(path)).toBe(expected);
  });
});

describe('redactCodes', () => {
  it.each([
    ['deelcode in adres', 'Failed at https://soundscout.nl/gedeeld/ABCD2345', 'ABCD2345'],
    ['deelcode in kaal pad', 'No route for /album/ABCDEFGH', 'ABCDEFGH'],
    ['oude link', 'Bad url /?share=abcd2345&x=1', 'abcd2345'],
    ['bewaarcode in hash', 'Bad hash #code=K7M2PQ', 'K7M2PQ'],
    ['databasevraag', 'fetch https://x.supabase.co/rest/v1/submissions?save_code=eq.K7M2PQ failed', 'K7M2PQ'],
    ['losse bewaarcode', 'Code "K7M2PQ" not found', 'K7M2PQ'],
    ['bewaarcode met alleen letters', 'Code KMPQRS not found', 'KMPQRS'],
    ['leerlingcode met streepje', 'member ABC-1234 unknown', 'ABC-1234'],
    ['leerlingcode zonder streepje', 'member:ABC1234', 'ABC1234'],
    ['klascode', 'Klascode 4821 bestaat niet', '4821'],
    ['geheime sleutel', 'secret aB3dE5fG7hJ9kL1mN3pQ5rS7tU9vW1xY', 'aB3dE5fG7hJ9kL1mN3pQ5rS7tU9vW1xY'],
    ['id', 'row 0b1c2d3e-1111-4222-8333-abcdefabcdef', '0b1c2d3e'],
  ])('haalt weg: %s', (_name, text, secret) => {
    expect(redactCodes(text)).not.toContain(secret);
  });

  it('houdt een stack trace bruikbaar', () => {
    const stack = "TypeError: Cannot read properties of undefined (reading 'clips')\n"
      + '    at Timeline (https://soundscout.nl/assets/main-DgLvn2-v.js:12:3456)\n'
      + '    at useStudio (http://localhost:5197/src/hooks/useStudio.ts?t=17:40:1024)';
    const result = redactCodes(stack);
    expect(result).toContain("undefined (reading 'clips')");
    expect(result).toContain('/assets/main-DgLvn2-v.js:12:3456)');
    expect(result).toContain('/src/hooks/useStudio.ts');
  });

  it('laat gewone foutcodes staan', () => {
    expect(redactCodes('PGRST116: HTTP 404')).toBe('PGRST116: HTTP 404');
  });
});

describe('detectFeedbackAudience', () => {
  afterEach(() => localStorage.clear());

  it('is standaard een leerling', () => {
    expect(detectFeedbackAudience()).toBe('student');
  });

  it('is een docent als er een docent-login bewaard is', () => {
    localStorage.setItem('sb-abc-auth-token', '{}');
    expect(detectFeedbackAudience()).toBe('teacher');
  });
});
