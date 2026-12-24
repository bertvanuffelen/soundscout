// Proef: kan Supabase mail versturen via het Strato-postvak?
//
// Tijdelijk. Stuurt één vaste testmail naar FORMULIER_NAAR en meldt per stap of
// het lukte. Laat nooit een wachtwoord of mailadres zien. Laat "Verify JWT"
// aan staan en verwijder deze function na de proef.

import nodemailer from 'npm:nodemailer@10.5.0';

const env = (name: string) => Deno.env.get(name)?.trim() ?? '';

Deno.serve(async (req: Request) => {
  const answer = (body: Record<string, unknown>) =>
    new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json' } });

  if (req.method !== 'POST') return answer({ gelukt: false, stap: 'Kies methode POST' });

  const regio = Deno.env.get('SB_REGION') ?? 'onbekend';
  const missing = ['FORMULIER_SMTP_USER', 'FORMULIER_SMTP_PASS', 'FORMULIER_NAAR'].filter((n) => !env(n));
  if (missing.length > 0) return answer({ gelukt: false, stap: 'instellingen', ontbreekt: missing, regio });

  const host = env('FORMULIER_SMTP_HOST') || 'smtp.strato.de';
  const transport = nodemailer.createTransport({
    host,
    port: 465,
    secure: true,
    auth: { user: env('FORMULIER_SMTP_USER'), pass: env('FORMULIER_SMTP_PASS') },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });

  const start = Date.now();
  let stap = 'verbinden en inloggen';
  try {
    await transport.verify();
    stap = 'versturen';
    await transport.sendMail({
      from: { name: 'SoundScout proef', address: env('FORMULIER_SMTP_USER') },
      to: env('FORMULIER_NAAR'),
      subject: 'SoundScout: de proef met Strato werkt',
      text: 'Deze mail is verstuurd door Supabase, via je Strato-postvak.',
    });
    return answer({ gelukt: true, host, regio, milliseconden: Date.now() - start });
  } catch (error) {
    // Alleen de foutcode: de volledige melding kan het mailadres bevatten
    const { code, responseCode } = error as { code?: string; responseCode?: number };
    return answer({ gelukt: false, stap, code: code ?? 'onbekend', smtpCode: responseCode ?? null, host, regio, milliseconden: Date.now() - start });
  } finally {
    transport.close();
  }
});
