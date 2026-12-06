/**
 * "Tik en zet neer": korte hint zolang er een geluid klaarstaat, plus de
 * afspraak dat tikken ergens anders het klaarzetten stopt.
 */

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Hand, X } from 'lucide-react';
import { useSelectionStore } from '../../../stores/selectionStore';
import { cn } from '../../../utils/cn';

export function ArmedSoundHint({ className }: { className?: string }) {
  const { t } = useTranslation();
  const armed = useSelectionStore((s) => s.armedSound);
  const feedback = useSelectionStore((s) => s.placeFeedback);
  const disarm = useSelectionStore((s) => s.disarmSound);

  // "Geen plek" kort laten zien, daarna weer de gewone hint
  const [seenAt, setSeenAt] = useState(0);
  const showNoRoom = !!feedback && !feedback.ok && feedback.at > seenAt;
  useEffect(() => {
    if (!feedback || feedback.ok) return;
    const timer = setTimeout(() => setSeenAt(feedback.at), 2200);
    return () => clearTimeout(timer);
  }, [feedback]);

  if (!armed) return null;
  const name = armed.effectSound?.name ?? t(armed.sample.name);

  return (
    <div
      role="status"
      data-armed-keep="true"
      data-testid="armed-hint"
      className={cn(
        'pointer-events-auto inline-flex items-center gap-2 rounded-full shadow-lg pl-3.5 pr-1 min-h-11 max-w-[calc(100vw-1.5rem)]',
        showNoRoom ? 'bg-error-600 text-white' : 'bg-brand-900 text-white',
        className,
      )}
    >
      <Hand className="w-4 h-4 shrink-0 text-accent-400" aria-hidden="true" />
      <span className="text-sm font-semibold truncate">
        {showNoRoom ? t('mobile.studio.noRoom') : t('mobile.studio.tapTrackHint', { name })}
      </span>
      <button
        type="button"
        onClick={disarm}
        aria-label={t('mobile.studio.stopPlacing')}
        title={t('mobile.studio.stopPlacing')}
        className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full hover:bg-white/15 active:bg-white/25"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
