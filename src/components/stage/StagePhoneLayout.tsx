/**
 * StagePhoneLayout — de kop van het podium op een liggende telefoon
 * (voorstel 9): terugknop, titel (donker) en status bovenin de linkerkolom,
 * boven het beeld. De rest van de liggende indeling zijn landscape-phone:-klassen in
 * StageView; alle staat blijft daar.
 */

import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Lock, Pencil } from 'lucide-react';

export interface StagePhoneLandscapeHeaderProps {
  onBackToStudio: () => void;
  isSubmitting: boolean;
  title: string;
  onTitleChange: (value: string) => void;
  titleLocked: boolean;
  statusChip: ReactNode;
}

export function StagePhoneLandscapeHeader({
  onBackToStudio,
  isSubmitting,
  title,
  onTitleChange,
  titleLocked,
  statusChip,
}: StagePhoneLandscapeHeaderProps) {
  const { t } = useTranslation();
  return (
    <div className="shrink-0 flex items-center gap-1.5 px-2 pt-1.5">
      <button
        type="button"
        onClick={onBackToStudio}
        disabled={isSubmitting}
        aria-label={t('stage.backToStudio')}
        title={t('stage.backToStudio')}
        className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white disabled:opacity-50 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" aria-hidden="true" />
      </button>
      <label className="flex-1 min-w-0 flex items-center gap-2 rounded-xl px-2 py-1 hover:bg-white/10 focus-within:bg-white/10">
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          readOnly={titleLocked}
          placeholder={t('podium.titlePlaceholder')}
          aria-label={t('podium.titleLabel')}
          maxLength={40}
          className="flex-1 min-w-0 bg-transparent font-extrabold focus:outline-none truncate text-base text-white placeholder:text-white/50"
        />
        {titleLocked
          ? <Lock className="w-4 h-4 shrink-0 text-white/60" aria-hidden="true" />
          : <Pencil className="w-4 h-4 shrink-0 text-white/60" aria-hidden="true" />}
      </label>
      <div className="shrink-0">{statusChip}</div>
    </div>
  );
}
