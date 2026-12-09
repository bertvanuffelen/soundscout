/**
 * ⋯-menu in de telefoon-studiobalk: wat op desktop in de tijdlijnkop staat
 * (deel markeren, wissen, +8/−8 maten, zoomen). Elke regel 44px hoog.
 */

import { useEffect, useState, type RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import { Eraser, Flag, MoreHorizontal, Plus, Minus, ZoomIn, ZoomOut } from 'lucide-react';
import { cn } from '../../../utils/cn';
import type { Sample } from '../../../types';
import { useTimelineTools } from './useTimelineTools';

const ITEM = 'w-full min-h-11 flex items-center gap-3 px-3 rounded-lg text-sm font-semibold text-text-main hover:bg-neutral-100 active:bg-neutral-200 transition-colors disabled:opacity-40 disabled:pointer-events-none';

export function PhoneTimelineMenu({ samples, scrollRef }: { samples: Sample[]; scrollRef?: RefObject<HTMLDivElement | null> }) {
  const { t } = useTranslation();
  const tools = useTimelineTools(samples, scrollRef);
  const [open, setOpen] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [sectionNotice, setSectionNotice] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => { setOpen(false); setConfirmClear(false); setSectionNotice(false); };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-label={t('mobile.studio.more')}
        aria-haspopup="menu"
        aria-expanded={open}
        data-testid="studio-more"
        className="w-11 h-11 flex items-center justify-center rounded-xl text-white hover:bg-brand-800 active:bg-brand-700 transition-colors"
      >
        <MoreHorizontal className="w-5 h-5" aria-hidden="true" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={close} aria-hidden="true" />
          <div
            role="menu"
            aria-label={t('mobile.studio.menuTitle')}
            className="absolute right-0 top-full mt-2 z-50 w-72 max-h-[calc(100dvh-4rem)] overflow-y-auto bg-bg-surface border border-border-subtle rounded-xl shadow-lg p-1.5"
          >
            {tools.showMarkSection && (
              <button
                role="menuitem"
                className={ITEM}
                disabled={!tools.canMarkSection}
                onClick={() => {
                  if (tools.markSection()) close();
                  else setSectionNotice(true);
                }}
              >
                <Flag className="w-5 h-5 text-accent-600 shrink-0" aria-hidden="true" />
                {t('studio.sections.markSection')}
              </button>
            )}
            {sectionNotice && (
              <p className="text-xs text-text-muted px-3 pb-1">{t('studio.sections.needsPlayhead')}</p>
            )}

            <div className="flex gap-1" role="group" aria-label={t('mobile.studio.measures', { maten: tools.totalBeats / 4 })}>
              <button role="menuitem" className={cn(ITEM, 'flex-1 px-2')} disabled={!tools.canShrink} onClick={tools.shrink}>
                <Minus className="w-5 h-5 text-text-muted shrink-0" aria-hidden="true" />
                {t('mobile.studio.shorter')}
              </button>
              <button role="menuitem" className={cn(ITEM, 'flex-1 px-2')} disabled={!tools.canExtend} onClick={tools.extend}>
                <Plus className="w-5 h-5 text-text-muted shrink-0" aria-hidden="true" />
                {t('mobile.studio.longer')}
              </button>
            </div>
            <p className="text-xs text-text-muted px-3 pb-1 tabular-nums">{t('mobile.studio.measures', { maten: tools.totalBeats / 4 })}</p>

            <div className="flex gap-1">
              <button role="menuitem" className={cn(ITEM, 'flex-1 px-2')} disabled={!tools.canZoomOut} onClick={tools.zoomOut}>
                <ZoomOut className="w-5 h-5 text-text-muted shrink-0" aria-hidden="true" />
                {t('studio.zoomOut')}
              </button>
              <button role="menuitem" className={cn(ITEM, 'flex-1 px-2')} disabled={!tools.canZoomIn} onClick={tools.zoomIn}>
                <ZoomIn className="w-5 h-5 text-text-muted shrink-0" aria-hidden="true" />
                {t('studio.zoomIn')}
              </button>
            </div>

            <div className="h-px bg-border-subtle my-1" aria-hidden="true" />
            {confirmClear ? (
              <div className="flex items-center gap-2 px-2 py-1">
                <span className="flex-1 text-sm font-semibold text-error-600">{t('studio.clearConfirm')}</span>
                <button
                  className="min-h-11 px-3 rounded-lg text-sm font-semibold text-text-muted hover:bg-neutral-100"
                  onClick={() => setConfirmClear(false)}
                >
                  {t('common.cancel')}
                </button>
                <button
                  className="min-h-11 px-3 rounded-lg text-sm font-extrabold text-white bg-error-600 hover:bg-error-700"
                  onClick={() => { tools.clearAll(); close(); }}
                >
                  {t('common.delete')}
                </button>
              </div>
            ) : (
              <button role="menuitem" className={cn(ITEM, 'text-error-600')} disabled={tools.hasNoClips} onClick={() => setConfirmClear(true)}>
                <Eraser className="w-5 h-5 shrink-0" aria-hidden="true" />
                {t('studio.clearTimeline')}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
