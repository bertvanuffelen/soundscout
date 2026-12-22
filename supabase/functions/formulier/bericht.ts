// Controle en opmaak van een bericht uit het hulp- of foutformulier.
// Zonder Deno of npm, zodat Vitest dit bestand kan testen
// (src/components/feedback/__tests__/formulierFunction.test.ts).

export const MAX_BODY_BYTES = 20_000;

/** Alleen deze sites mogen het formulier gebruiken */
const ALLOWED_ORIGINS = ['https://soundscout.nl', 'https://www.soundscout.nl', 'https://ss-dev.techindeles.nl'];

const CATEGORY_LABELS: Record<string, string> = {
  bug: 'Iets werkt niet',
  confusion: 'Ik snap het niet',
  other: 'Anders',
};
const EMAIL_PATTERN = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

export interface Mail {
  subject: string;
  text: string;
  replyTo?: string;
}

export type ParseResult =
  | { kind: 'mail'; mail: Mail }
  /** Het onzichtbare veld was ingevuld: een robot. Doe alsof het lukte. */
  | { kind: 'bot' }
  | { kind: 'invalid' };

export function isAllowedOrigin(origin: string | null): origin is string {
  return origin !== null && ALLOWED_ORIGINS.includes(origin);
}

/** Tekst zonder stuurtekens, hooguit `max` tekens. Regeleinden mogen alleen in lange velden. */
function clean(value: unknown, max: number, multiline = false): string {
  if (typeof value !== 'string') return '';
  const text = multiline
    // eslint-disable-next-line no-control-regex
    ? value.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ')
    // eslint-disable-next-line no-control-regex
    : value.replace(/[\u0000-\u001f\u007f]+/g, ' ');
  return text.trim().slice(0, max);
}

export function parseMessage(body: string): ParseResult {
  let data: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(body);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return { kind: 'invalid' };
    data = parsed as Record<string, unknown>;
  } catch {
    return { kind: 'invalid' };
  }

  if (clean(data.website, 100)) return { kind: 'bot' };

  const isError = data.mode === 'error';
  if (!isError && data.mode !== 'feedback') return { kind: 'invalid' };
  const category = typeof data.category === 'string' && Object.hasOwn(CATEGORY_LABELS, data.category)
    ? CATEGORY_LABELS[data.category]
    : null;
  if (!isError && !category) return { kind: 'invalid' };

  const message = clean(data.message, 500, true);
  if (message.length < 10) return { kind: 'invalid' };

  // Een adres van een leerling nemen we nooit over, ook niet als het wordt meegestuurd
  const isTeacher = data.audience === 'teacher';
  const email = isTeacher ? clean(data.userEmail, 200) : '';
  if (email && !EMAIL_PATTERN.test(email)) return { kind: 'invalid' };

  const technical = isError ? clean(data.technical, 2500, true) : '';
  const lines = [
    message,
    '',
    '---',
    `Soort: ${isError ? 'Foutmelding' : category}`,
    `Van: ${isTeacher ? 'docentformulier' : 'leerlingformulier'}`,
    ...(isTeacher ? [`E-mailadres: ${email || 'niet ingevuld'}`] : []),
    `Scherm: ${clean(data.screen, 60) || 'onbekend'}`,
    `Schermgrootte: ${clean(data.screenSize, 20) || 'onbekend'}`,
    `Browser: ${clean(data.userAgent, 300) || 'onbekend'}`,
    ...(technical ? ['', technical] : []),
  ];

  return {
    kind: 'mail',
    mail: {
      subject: `SoundScout ${isTeacher ? 'docent' : 'leerling'}: ${isError ? 'foutmelding' : category}`,
      text: lines.join('\n'),
      ...(email ? { replyTo: email } : {}),
    },
  };
}
