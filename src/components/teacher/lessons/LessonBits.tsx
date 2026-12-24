/** Kleine bouwstenen die het overzicht en de lespagina's delen. */

import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { AssignmentType } from '../../../lib/assignments';
import { TYPE_META } from '../assignmentTypeMeta';
import { cn } from '../../../utils/cn';

export function TypeBadge({ type }: { type: AssignmentType }) {
  const { t } = useTranslation();
  const meta = TYPE_META[type];
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full text-xs font-bold px-2.5 py-0.5', meta.badge)}>
      <meta.Icon className="w-3.5 h-3.5" aria-hidden="true" />
      {t(meta.labelKey)}
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 text-text-muted text-xs font-bold px-2.5 py-0.5">
      {children}
    </span>
  );
}

export function Panel({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl bg-bg-surface border border-border-subtle p-4 sm:p-6">
      {title && <h2 className="text-lg font-extrabold text-text-main mb-3">{title}</h2>}
      {children}
    </section>
  );
}

export function Fold({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="rounded-2xl bg-bg-surface border border-border-subtle px-4 sm:px-6 py-4">
      <summary className="font-extrabold text-text-main cursor-pointer">{title}</summary>
      {children}
    </details>
  );
}

export function Steps({ items }: { items: string[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, i) => (
        <li key={item} className="flex gap-3 text-text-main">
          <span className="w-8 h-8 rounded-full bg-brand-900 text-white font-extrabold flex items-center justify-center shrink-0" aria-hidden="true">
            {i + 1}
          </span>
          <span className="pt-1">{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function Dots({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5 text-text-main">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5">
          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-400 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
