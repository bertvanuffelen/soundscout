/**
 * ResendConfirmation - knop "Bevestigingsmail opnieuw sturen"
 *
 * Supabase stuurt per adres hooguit één mail per minuut. Daarom telt de knop
 * na elke verzending af in plaats van een foutmelding te geven.
 */

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MailCheck } from 'lucide-react';
import { resendConfirmationEmail } from '../../lib/auth';
import { Button } from '../ui/Button';

const WAIT_SECONDS = 60;

interface ResendConfirmationProps {
  email: string;
  /** Er is net al een mail verstuurd: begin met aftellen */
  justSent?: boolean;
}

export function ResendConfirmation({ email, justSent = false }: ResendConfirmationProps) {
  const { t } = useTranslation();
  const [readyAt, setReadyAt] = useState<number>(() => (justSent ? Date.now() + WAIT_SECONDS * 1000 : 0));
  const [now, setNow] = useState(() => Date.now());
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const secondsLeft = Math.max(0, Math.ceil((readyAt - now) / 1000));

  useEffect(() => {
    if (secondsLeft === 0) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleResend = async () => {
    setError(null);
    setSent(false);
    if (!email.trim()) {
      setError(t('teacher.validation.emailRequired'));
      return;
    }
    try {
      setSending(true);
      await resendConfirmationEmail(email.trim());
      setSent(true);
      setNow(Date.now());
      setReadyAt(Date.now() + WAIT_SECONDS * 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('teacher.validation.genericError'));
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <Button
        variant="secondary"
        size="md"
        onClick={handleResend}
        disabled={sending || secondsLeft > 0}
        className="w-full rounded-full"
      >
        {sending
          ? t('teacher.login.resendLoading')
          : secondsLeft > 0
            ? t('teacher.confirm.resendWait', { seconds: secondsLeft })
            : t('teacher.login.resendConfirmation')}
      </Button>
      <div role="status" aria-live="polite">
        {sent && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-success-700 text-sm font-medium">
            <MailCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            {t('teacher.login.resendSuccess')}
          </p>
        )}
        {error && <p className="mt-2 text-error-700 text-sm">{error}</p>}
      </div>
    </div>
  );
}

export default ResendConfirmation;
