/**
 * StepPager — segmentschakelaar "Tel 1–8 / Tel 9–16" (telefoon, voorstel 7).
 * Werkt voor elke lengte (4–32): pagina's van `pageSize` tellen.
 */

import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import { stepPages } from './stepPages';

interface StepPagerProps {
  lengthSteps: number;
  pageSize: number;
  page: number;
  onChange: (page: number) => void;
}

export default function StepPager({ lengthSteps, pageSize, page, onChange }: StepPagerProps) {
  const { t } = useTranslation();
  const pages = stepPages(lengthSteps, pageSize);
  if (pages.length < 2) return null;
  return (
    <div
      role="group"
      aria-label={t('mobile.sequencer.pages')}
      className="flex items-center gap-1 p-1 rounded-xl bg-brand-100"
    >
      {pages.map(([from, to], index) => (
        <button
          key={from}
          type="button"
          onClick={() => onChange(index)}
          aria-pressed={index === page}
          className={cn(
            'min-h-11 px-3 rounded-lg text-sm font-extrabold whitespace-nowrap flex-1',
            index === page ? 'bg-white text-text-main shadow-sm' : 'text-text-muted hover:bg-white/50'
          )}
        >
          {t('mobile.sequencer.page', { from: from + 1, to })}
        </button>
      ))}
    </div>
  );
}
