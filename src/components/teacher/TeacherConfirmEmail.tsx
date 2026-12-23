/**
 * TeacherConfirmEmail - het scherm achter de link in de bevestigingsmail
 *
 * Met een token: één knop die het adres bevestigt en meteen inlogt. De knop is
 * nodig omdat mailscanners van scholen links vooraf openen (zie
 * router/emailConfirmation.ts). Verlopen of al gebruikt: uitleg, een nieuwe
 * mail aanvragen of inloggen.
 */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, MailCheck } from 'lucide-react';
import { confirmEmail } from '../../lib/auth';
import type { EmailConfirmation } from '../../router/emailConfirmation';
import { Button } from '../ui/Button';
import { ResendConfirmation } from './ResendConfirmation';

interface TeacherConfirmEmailProps {
  confirmation: EmailConfirmation;
  /** Bevestigd en ingelogd: door naar het portaal */
  onConfirmed: () => void;
  /** Naar het inlogscherm */
  onLogin: () => void;
}

/** Het token is eenmalig: na gebruik hoort het niet in de adresbalk of geschiedenis. */
function removeTokenFromAddressBar() {
  window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
}

export function TeacherConfirmEmail({ confirmation, onConfirmed, onLogin }: TeacherConfirmEmailProps) {
  const { t } = useTranslation();
  const [expired, setExpired] = useState(confirmation.kind !== 'button');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState('');

  const handleConfirm = async () => {
    if (confirmation.kind !== 'button') return;
    setError(null);
    setLoading(true);
    try {
      const result = await confirmEmail(confirmation.tokenHash);
      removeTokenFromAddressBar();
      if (result === 'ok') onConfirmed();
      else setExpired(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('teacher.validation.genericError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh bg-bg-app flex items-center justify-center p-4">
      <div className="bg-bg-surface rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-md text-center">
        {expired ? (
          <>
            <AlertTriangle className="w-16 h-16 text-warning-500 mx-auto mb-4" aria-hidden="true" />
            <h1 className="text-2xl font-extrabold tracking-tight text-text-main mb-2">
              {t('teacher.confirm.expiredTitle')}
            </h1>
            <p className="text-text-muted mb-5">{t('teacher.confirm.expiredMessage')}</p>
            <Button variant="primary" size="lg" onClick={onLogin} className="w-full rounded-full">
              {t('teacher.login.submit')}
            </Button>
            <div className="mt-6 pt-5 border-t border-border-subtle text-left">
              <label htmlFor="confirm-email" className="block text-sm font-medium text-text-main mb-1">
                {t('teacher.confirm.newMailLabel')}
              </label>
              <input
                id="confirm-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('teacher.login.emailPlaceholder')}
                className="w-full px-4 py-3 mb-3 border-2 border-border-subtle rounded-xl focus:ring-2 focus:ring-accent-400 focus:border-accent-400 outline-none transition-all text-text-main placeholder:text-text-muted/50 bg-neutral-50"
                autoComplete="email"
              />
              <ResendConfirmation email={email} />
            </div>
          </>
        ) : (
          <>
            <MailCheck className="w-16 h-16 text-accent-500 mx-auto mb-4" aria-hidden="true" />
            <h1 className="text-2xl font-extrabold tracking-tight text-text-main mb-2">
              {t('teacher.confirm.title')}
            </h1>
            <p className="text-text-muted mb-5">{t('teacher.confirm.message')}</p>
            {error && (
              <div role="alert" className="bg-error-50 border border-error-200 text-error-700 px-4 py-3 rounded-xl mb-4">
                {error}
              </div>
            )}
            <Button variant="primary" size="lg" onClick={handleConfirm} disabled={loading} className="w-full rounded-full">
              {loading ? t('teacher.confirm.submitLoading') : t('teacher.confirm.submit')}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

export default TeacherConfirmEmail;
