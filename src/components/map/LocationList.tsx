/**
 * LocationList — de locaties van de kaart als lijst (mobiel voorstel 2).
 *
 * Op een telefoon staan de namen niet als losse tekst op de plattegrond maar
 * hier: liggend in de kolom rechts, staand in een paneel van onderen.
 * Tikken in de lijst doet hetzelfde als tikken op de kaart.
 *
 * Bewust GEEN title-attribuut op de rijen: de markers op de kaart dragen de
 * naam als title (audit-specs en tests zoeken daarop).
 */

import { useTranslation } from 'react-i18next';
import { Check, MapPin } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface LocationListItem {
  id: string;
  name: string;
  collected: number;
  total: number;
}

interface LocationListProps {
  items: LocationListItem[];
  onSelect: (locationId: string) => void;
  /** 'dark' = op de donkere kolom (liggend), 'light' = in het witte paneel (staand). */
  tone: 'dark' | 'light';
}

export function LocationList({ items, onSelect, tone }: LocationListProps) {
  const { t } = useTranslation();
  return (
    <ul className="flex flex-col gap-1.5" data-location-list>
      {items.map((item) => {
        const complete = item.total > 0 && item.collected === item.total;
        const started = item.collected > 0;
        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              aria-label={`${t(item.name)}, ${t('mobile.map.progress', { collected: item.collected, total: item.total })}`}
              className={cn(
                'w-full min-h-[44px] flex items-center gap-2 rounded-xl px-2.5 text-left transition-transform active:scale-[0.98]',
                tone === 'dark'
                  ? 'bg-brand-800 text-text-inverse hover:bg-brand-700'
                  : 'bg-bg-surface text-text-main border border-border-subtle hover:bg-neutral-50',
                complete && 'ring-2 ring-success-500',
              )}
            >
              {tone === 'light' && (
                <MapPin
                  className={cn('w-5 h-5 shrink-0', complete ? 'text-success-600' : started ? 'text-accent-600' : 'text-text-muted')}
                  aria-hidden
                />
              )}
              <span className={cn('flex-1 min-w-0 font-semibold', tone === 'dark' ? 'text-xs leading-tight line-clamp-3 py-1 hyphens-auto [overflow-wrap:anywhere]' : 'text-base truncate')}>
                {t(item.name)}
              </span>
              <span
                className={cn(
                  'shrink-0 flex items-center gap-0.5 text-xs font-bold tabular-nums',
                  complete ? 'text-success-500' : started ? 'text-accent-400' : tone === 'dark' ? 'text-white/60' : 'text-text-muted',
                )}
              >
                {complete && <Check className="w-3.5 h-3.5" aria-hidden />}
                {item.collected}/{item.total}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
