import { beforeEach, describe, expect, it, vi } from 'vitest';
import i18n from '../../i18n';
import { useAppStore } from '../../stores/appStore';

const auth = { signUp: vi.fn(), resend: vi.fn(), verifyOtp: vi.fn() };
vi.mock('../supabase', () => ({ getSupabase: async () => ({ auth }) }));

import { confirmEmail, resendConfirmationEmail, signUpTeacher } from '../auth';

beforeEach(async () => {
  vi.clearAllMocks();
  auth.signUp.mockResolvedValue({ data: { user: null }, error: null });
  auth.resend.mockResolvedValue({ error: null });
  useAppStore.setState({ pendingLessonCardKey: null, pendingTeacherTab: null });
  await i18n.changeLanguage('nl');
});

describe('aanmelden', () => {
  it('geeft de taal en de gekozen les mee', async () => {
    await i18n.changeLanguage('en');
    useAppStore.setState({ pendingLessonCardKey: 'vrij-basis' });
    await signUpTeacher('a@example.test', 'wachtwoord1', 'Test');
    const { options } = auth.signUp.mock.calls[0][0];
    expect(options.data).toEqual({ display_name: 'Test', lang: 'en' });
    expect(options.emailRedirectTo).toBe(`${window.location.origin}/?screen=confirm-email&lesson=vrij-basis`);
  });

  it('opnieuw sturen komt op hetzelfde scherm uit', async () => {
    await resendConfirmationEmail('a@example.test');
    expect(auth.resend.mock.calls[0][0].options.emailRedirectTo).toBe(`${window.location.origin}/?screen=confirm-email`);
  });

  it('te snel opnieuw sturen geeft een begrijpelijke melding', async () => {
    auth.resend.mockResolvedValue({ error: { message: 'For security purposes, you can only request this after 42 seconds.' } });
    await expect(resendConfirmationEmail('a@example.test')).rejects.toThrow(i18n.t('auth.resendTooSoon'));
  });
});

describe('confirmEmail', () => {
  it('controleert het token uit de mail', async () => {
    auth.verifyOtp.mockResolvedValue({ error: null });
    await expect(confirmEmail('abc')).resolves.toBe('ok');
    expect(auth.verifyOtp).toHaveBeenCalledWith({ token_hash: 'abc', type: 'email' });
  });

  it('onderscheidt een verlopen link van een storing', async () => {
    auth.verifyOtp.mockResolvedValue({ error: { message: 'Email link is invalid or has expired', code: 'otp_expired', status: 403 } });
    await expect(confirmEmail('abc')).resolves.toBe('expired');
    auth.verifyOtp.mockResolvedValue({ error: { message: 'Failed to fetch', status: 0 } });
    await expect(confirmEmail('abc')).rejects.toThrow(i18n.t('auth.confirmFailed'));
  });
});
