/**
 * ClassCodeOverlay - Fullscreen code display for projector mode
 *
 * Shows a 4-digit class code in very large text on a dark background,
 * suitable for displaying on a digital whiteboard (digibord).
 */

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';
import { usePhoneLayout } from '../../hooks/usePhoneLayout';

interface ClassCodeOverlayProps {
  code: string;
  onClose: () => void;
}

export function ClassCodeOverlay({ code, onClose }: ClassCodeOverlayProps) {
  const { t } = useTranslation();
  const phone = usePhoneLayout();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('teacher.classCodeOverlay.label')}
      className="fixed inset-0 z-50 bg-brand-900 flex items-center justify-center p-4"
    >
      {/* Telefoon: sluitkruisje rechtsboven, los van de rest (voorstel 11) */}
      {phone && (
        <button
          type="button"
          onClick={onClose}
          aria-label={t('common.close')}
          className="flex absolute top-[max(0.5rem,env(safe-area-inset-top))] right-[max(0.5rem,env(safe-area-inset-right))] w-11 h-11 items-center justify-center rounded-full text-white bg-brand-700 hover:bg-brand-600"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      )}

      <div className="text-center">
        {/* Label */}
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8 tracking-wide short:text-3xl short:mb-2">
          {t('teacher.classCodeOverlay.label')}
        </h2>

        {/* Code in very large text */}
        <div className="text-9xl sm:text-[200px] font-bold text-white tracking-widest font-mono mb-12 short:text-[min(40dvh,160px)] short:leading-none short:mb-0 portrait-phone:text-[min(26vw,8rem)]">
          {code}
        </div>

        {/* Close button (tablet/desktop; op een telefoon het kruisje rechtsboven) */}
        {!phone && (
          <Button
            variant="secondary"
            size="lg"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-white bg-brand-700 hover:bg-brand-600"
          >
            <X className="w-5 h-5" />
            {t('common.close')}
          </Button>
        )}
      </div>

      {/* Hint text at bottom (een telefoon heeft geen ESC-toets) */}
      {!phone && (
        <div className="absolute bottom-4 text-white text-sm opacity-60">
          {t('teacher.classCodeOverlay.escapeHint')}
        </div>
      )}
    </div>
  );
}

export default ClassCodeOverlay;
