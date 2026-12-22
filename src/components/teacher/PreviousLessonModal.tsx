/**
 * PreviousLessonModal — "Verder met de vorige" of "Nieuwe les" (migratie 052).
 *
 * Verschijnt als een les in deze klas al eerder is gedaan en er werk is
 * ingeleverd. Beide keuzes zijn gelijkwaardig: de docent weet of dit dezelfde
 * les is of een nieuwe, de app niet.
 */

import { useTranslation } from 'react-i18next';
import { CirclePlus, RotateCcw, type LucideIcon } from 'lucide-react';
import { Modal } from '../ui';
import type { PreviousLesson } from '../../lib/assignments';

interface PreviousLessonModalProps {
  /** null = gesloten */
  previous: PreviousLesson | null;
  className: string;
  /** Naam van de lopende opdracht die vervangen wordt, als die er is */
  replaces?: string | null;
  onChoose: (newLesson: boolean) => void;
  onClose: () => void;
}

export function PreviousLessonModal({ previous, className, replaces, onChoose, onClose }: PreviousLessonModalProps) {
  const { t } = useTranslation();
  const date = previous
    ? new Date(previous.activatedAt).toLocaleDateString(t('common.dateLocale'), { day: 'numeric', month: 'long', year: 'numeric' })
    : '';

  return (
    <Modal isOpen={!!previous} onClose={onClose} title={t('assignments.previousLesson.title')} size="md" showClose>
      <p className="text-text-muted text-sm mb-4 leading-relaxed">
        {t('assignments.previousLesson.body', { className, date, count: previous?.submissionCount ?? 0 })}
        {replaces && <> {t('teacher.wizard.replaceWarningShort', { name: replaces })}</>}
      </p>
      <div className="space-y-3">
        <Choice
          icon={CirclePlus}
          label={t('assignments.previousLesson.new')}
          hint={t('assignments.previousLesson.newHint')}
          onClick={() => onChoose(true)}
        />
        <Choice
          icon={RotateCcw}
          label={t('assignments.previousLesson.resume')}
          hint={t('assignments.previousLesson.resumeHint')}
          onClick={() => onChoose(false)}
        />
      </div>
    </Modal>
  );
}

function Choice({ icon: Icon, label, hint, onClick }: { icon: LucideIcon; label: string; hint: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-start gap-3 text-left rounded-2xl border-2 border-border-subtle bg-bg-surface hover:border-accent-400 hover:bg-accent-50 px-4 py-3 min-h-[64px]"
    >
      <Icon className="w-5 h-5 shrink-0 mt-0.5 text-accent-700" aria-hidden="true" />
      <span className="min-w-0">
        <span className="block font-extrabold text-text-main">{label}</span>
        <span className="block text-sm text-text-muted">{hint}</span>
      </span>
    </button>
  );
}
