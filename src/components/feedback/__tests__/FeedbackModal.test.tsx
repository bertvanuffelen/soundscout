import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '../../../i18n';
import i18n from '../../../i18n';

const send = vi.hoisted(() => vi.fn().mockResolvedValue({ status: 200 }));
vi.mock('@emailjs/browser', () => ({ default: { send } }));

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

async function submit(text: string) {
  fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Stuur foutmelding' }));
  await waitFor(() => expect(send).toHaveBeenCalledTimes(1));
  return send.mock.calls[0][2] as Record<string, string>;
}

describe('FeedbackModal', () => {
  beforeEach(async () => {
    vi.stubEnv('VITE_EMAILJS_SERVICE_ID', 's');
    vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', 't');
    vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', 'p');
    send.mockClear();
    await i18n.changeLanguage('nl');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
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
    const params = await submit('Ik klikte op afspelen');
    expect(params.url).toBe('scherm: gedeeld');
    expect(params.user_email).toBe('Not provided');
    expect(params.message).toContain('Ik klikte op afspelen');
    expect(JSON.stringify(params)).not.toContain('ABCD2345');
  });
});
