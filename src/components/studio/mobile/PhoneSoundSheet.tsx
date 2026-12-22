/**
 * De geluidenla (telefoon staand): een paneel van onderen met de hele
 * bibliotheek — Verzamelen, + Sequence, + Geluidseffect en alle geluiden.
 * De tijdlijn blijft erboven zichtbaar. Omlaag vegen of buiten tikken sluit.
 */

import { useEffect, type ReactNode } from 'react';
import { useVerticalSwipe } from './useVerticalSwipe';
import { useTranslation } from 'react-i18next';
import { ChevronsUp } from 'lucide-react';

/** Knop vooraan in de geluidenstrook: opent de la. */
export function OpenSheetButton({ onOpen }: { onOpen: () => void }) {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={t('mobile.studio.allSounds')}
      title={t('mobile.studio.allSounds')}
      data-testid="open-sound-sheet"
      className="w-11 h-11 shrink-0 flex items-center justify-center rounded-xl border-2 border-dashed border-accent-400 bg-accent-50 text-accent-900 active:bg-accent-200 transition-colors"
    >
      <ChevronsUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}

export function PhoneSoundSheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  const { t } = useTranslation();
  const swipeDown = useVerticalSwipe(onClose, 'down');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <>
      <div className="absolute inset-0 z-30 bg-brand-900/30" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-label={t('mobile.studio.allSounds')}
        data-testid="sound-sheet"
        className="absolute inset-x-0 bottom-0 z-40 flex flex-col max-h-[85%] bg-bg-surface rounded-t-2xl shadow-[0_-8px_24px_rgb(15_23_42/0.18)]"
      >
        <button
          type="button"
          onClick={onClose}
          {...swipeDown}
          aria-label={t('common.close')}
          className="h-7 shrink-0 flex items-center justify-center touch-none"
        >
          <span className="w-10 h-1.5 rounded-full bg-neutral-300" aria-hidden="true" />
        </button>
        <div className="flex flex-col min-h-0 px-4 pb-4">{children}</div>
      </div>
    </>
  );
}
