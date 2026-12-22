// Hulp- en foutformulier: stuurt een bericht uit de app naar het Strato-postvak.
//
// Werkt zonder inlog ("Verify JWT" staat uit), dus de rem zit hier:
// alleen vanaf onze eigen sites, een onzichtbaar veld tegen robots, een vaste
// ontvanger, een maximale lengte en de limiet uit migratie 053. Lukt de limiet
// niet, dan gaat er niets weg. Het bericht komt niet in de database of het log.
//
// Secrets: FORMULIER_AAN ('ja' = aan), FORMULIER_SMTP_USER, FORMULIER_SMTP_PASS,
// FORMULIER_NAAR, en als het moet FORMULIER_SMTP_HOST.
// Klikroute: docs/FORMULIER-ZONDER-EMAILJS.md

import nodemailer from 'npm:nodemailer@10.5.0';
import { isAllowedOrigin, MAX_BODY_BYTES, parseMessage } from './bericht.ts';

const env = (name: string) => Deno.env.get(name)?.trim() ?? '';

/** Nieuwe geheime sleutel als die er is, anders de oude service_role-sleutel */
function serverKey(): string {
  try {
    const key = JSON.parse(env('SUPABASE_SECRET_KEYS')).default;
    if (typeof key === 'string' && key) return key;
  } catch { /* project heeft alleen nog de oude sleutels */ }
  return env('SUPABASE_SERVICE_ROLE_KEY');
}

/** Het adres van het netwerk, onleesbaar gemaakt */
async function networkId(req: Request, secret: string): Promise<string> {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(ip)));
  return Array.from(signature.slice(0, 16), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function takeSlot(req: Request): Promise<boolean> {
  const key = serverKey();
  const response = await fetch(`${env('SUPABASE_URL')}/rest/v1/rpc/take_form_message_slot`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: key,
      // Alleen de oude sleutel is een JWT; de nieuwe hoort niet in Authorization
      ...(key.startsWith('eyJ') ? { Authorization: `Bearer ${key}` } : {}),
    },
    body: JSON.stringify({ p_network: await networkId(req, key) }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`limiet ${response.status}`);
  return (await response.json()) === true;
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('origin');
  if (!isAllowedOrigin(origin)) return new Response(null, { status: 403 });

  const cors = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
  const answer = (status: number, body: Record<string, unknown>) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (req.method !== 'POST') return answer(405, { error: 'method' });
  if (env('FORMULIER_AAN').toLowerCase() !== 'ja') return answer(503, { error: 'off' });

  if (Number(req.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) return answer(413, { error: 'tooLarge' });
  const body = await req.text();
  if (body.length > MAX_BODY_BYTES) return answer(413, { error: 'tooLarge' });

  const result = parseMessage(body);
  if (result.kind === 'invalid') return answer(400, { error: 'invalid' });
  if (result.kind === 'bot') return answer(200, { ok: true });

  const transport = nodemailer.createTransport({
    host: env('FORMULIER_SMTP_HOST') || 'smtp.strato.de',
    port: 465,
    secure: true,
    auth: { user: env('FORMULIER_SMTP_USER'), pass: env('FORMULIER_SMTP_PASS') },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });
  try {
    if (!(await takeSlot(req))) return answer(429, { error: 'busy' });
    await transport.sendMail({
      from: { name: 'SoundScout formulier', address: env('FORMULIER_SMTP_USER') },
      to: env('FORMULIER_NAAR'),
      ...result.mail,
    });
    return answer(200, { ok: true });
  } catch (error) {
    // Bewust kort: geen bericht, adres of wachtwoord in het log
    const { code, name, message } = error as { code?: string; name?: string; message?: string };
    console.error('formulier mislukt:', code ?? (message?.startsWith('limiet') ? message : name));
    return answer(502, { error: 'sendFailed' });
  } finally {
    transport.close();
  }
});
