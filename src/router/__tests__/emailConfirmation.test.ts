import { describe, it, expect } from 'vitest';
import { readEmailConfirmation } from '../emailConfirmation';
import { isPasswordRecovery } from '../legacyEntry';

const EXPIRED = '#error=access_denied&error_code=otp_expired&error_description=x';

describe('readEmailConfirmation', () => {
  it('nieuwe mailtekst: de knop, met het token', () => {
    expect(readEmailConfirmation('confirm-email', '#token_hash=abc&type=email')).toEqual({ kind: 'button', tokenHash: 'abc' });
    expect(readEmailConfirmation(null, 'token_hash=abc&type=signup')).toEqual({ kind: 'button', tokenHash: 'abc' });
  });

  it('oude mailtekst: al ingelogd door Supabase', () => {
    expect(readEmailConfirmation(null, '#access_token=a&type=signup')).toEqual({ kind: 'signedIn' });
    expect(readEmailConfirmation('confirm-email', '#access_token=a&type=signup')).toEqual({ kind: 'signedIn' });
  });

  it('verlopen link: bevestigen, behalve als het de reset-link was', () => {
    expect(readEmailConfirmation(null, EXPIRED)).toEqual({ kind: 'expired' });
    expect(readEmailConfirmation('confirm-email', EXPIRED)).toEqual({ kind: 'expired' });
    expect(readEmailConfirmation('reset-password', EXPIRED)).toBeNull();
    expect(isPasswordRecovery('reset-password', EXPIRED)).toBe(true);
    expect(isPasswordRecovery(undefined, EXPIRED)).toBe(false);
  });

  it('onze link zonder token: ook uitleg', () => {
    expect(readEmailConfirmation('confirm-email', '')).toEqual({ kind: 'expired' });
  });

  it('laat al het andere met rust', () => {
    expect(readEmailConfirmation(null, '')).toBeNull();
    expect(readEmailConfirmation('teacher', '')).toBeNull();
    expect(readEmailConfirmation(null, '#code=ABC123')).toBeNull();
    expect(readEmailConfirmation(null, '#access_token=a&type=recovery')).toBeNull();
    expect(readEmailConfirmation(null, '#token_hash=a&type=recovery')).toBeNull();
  });
});
