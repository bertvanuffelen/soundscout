import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '../../../i18n';
import i18n from '../../../i18n';

const send = vi.fn();

type Audience = 'student' | 'teacher';

/** Vers laden: de sleutels en de 60 seconden-rem staan op moduleniveau. */
async function openModal(props: { audience?: Audience; mode?: 'error' | 'feedback'; message?: string } = {}) {
  vi.resetModules();
  const { FeedbackModal } = await import('../FeedbackModal');
  render(
    <FeedbackModal
      isOpen
      onClose={() => {}}
      mode={props.mode ?? 'error'}
      audience={props.audience}
      errorData={{ message: props.message ?? 'Kapot' }}
    />,
  );
}

function fillAndSend(text: string) {
  fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Stuur foutmelding' }));
}

async function submit(text: string) {
  fillAndSend(text);
  await waitFor(() => expect(send).toHaveBeenCalledTimes(1));
  const [url, init] = send.mock.calls[0] as [string, RequestInit];
  return { url, init, sent: JSON.parse(init.body as string) as Record<string, string> };
}

describe('FeedbackModal', () => {
  beforeEach(async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://project.supabase.co');
    send.mockReset().mockResolvedValue(new Response('{"ok":true}', { status: 200 }));
    vi.stubGlobal('fetch', send);
    await i18n.changeLanguage('nl');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  it('toont een leerling geen mailveld, wel de regel over namen', async () => {
    await openModal();
    expect(document.querySelector('input[type="email"]')).toBeNull();
    expect(screen.getByText('Schrijf geen namen op.')).toBeInTheDocument();
  });

  it('toont een docent wel het mailveld', async () => {
    await openModal({ audience: 'teacher' });
    expect(document.querySelector('input[type="email"]')).not.toBeNull();
    expect(screen.getByText('Zet geen namen van leerlingen in je bericht.')).toBeInTheDocument();
  });

  it('stuurt de schermnaam in plaats van het webadres, zonder codes', async () => {
    window.history.replaceState(null, '', '/gedeeld/ABCD2345');
    await openModal({ message: 'Laden van /gedeeld/ABCD2345 mislukt' });
    const { url, init, sent } = await submit('Ik klikte op afspelen');
    expect(url).toMatch(/^https:\/\/project\.supabase\.co\/functions\/v1\/formulier\?/);
    expect(Object.keys(init.headers as object)).toEqual(['Content-Type']);
    expect(sent.screen).toBe('gedeeld');
    expect(sent.userEmail).toBeUndefined();
    expect(sent.message).toBe('Ik klikte op afspelen');
    expect(sent.technical).toContain('/gedeeld/[code]');
    expect(init.body).not.toContain('ABCD2345');
    expect(await screen.findByText('Bedankt!')).toBeInTheDocument();
  });

  it('meldt eerlijk als er te veel berichten zijn of het versturen mislukt', async () => {
    send.mockResolvedValue(new Response('{}', { status: 429 }));
    await openModal();
    fillAndSend('Ik klikte op afspelen');
    expect(await screen.findByRole('alert')).toHaveTextContent('Er zijn nu te veel berichten verstuurd');

    send.mockResolvedValue(new Response('{}', { status: 502 }));
    fillAndSend('Ik klikte op afspelen');
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Versturen mislukt'));
    expect(screen.queryByText('Bedankt!')).toBeNull();
  });
});
