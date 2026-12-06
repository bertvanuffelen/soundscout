/**
 * Modal - Reusable modal/dialog component
 *
 * Features:
 * - Backdrop click to close
 * - Escape key to close
 * - Focus trap (automatic Tab cycling)
 * - Auto-focus first focusable element
 * - Animations
 *
 * Telefoon (mobiel voorstel 11, dec 2026) — tablet en desktop blijven exact
 * zoals ze waren; alles hieronder hangt aan de varianten `portrait-phone:` /
 * `short:` / `phone:` (index.css) of aan usePhoneLayout(). Let op: `phone:`
 * wordt hier steeds samen met `short:` geschreven — de liggende helft van
 * `phone:` kwam niet in de CSS terecht (ontbrekende @media in de variant).
 * - Staand: paneel van onderen (duimhoogte), afgeronde bovenkant, grijper.
 *   Grijper omlaag vegen of de achtergrond tikken sluit (als closeOnBackdrop).
 *   Max ≈ 90dvh; de inhoud scrolt, kop en voet niet.
 * - Liggend: venster over de volle hoogte, zo breed als nodig (tot ≈ 720px),
 *   gecentreerd. Twee kolommen regelt elke modal zelf (`short:grid-cols-2`).
 * - In beide: de `footer` (hoofdknop) staat vast onderaan; het sluitkruisje
 *   staat altijd rechtsboven (≥ 44px) zodra de modal te sluiten is.
 * - `phoneVariant="fullscreen"`: op een telefoon het hele scherm.
 */

import { useCallback, useEffect, useRef, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useModalBehavior } from '../../hooks/useModalBehavior';
import { usePhoneLayout } from '../../hooks/usePhoneLayout';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  /** Size of the modal */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Whether clicking backdrop closes modal */
  closeOnBackdrop?: boolean;
  /** Whether pressing Escape closes modal */
  closeOnEscape?: boolean;
  /** Additional CSS classes for modal container */
  className?: string;
  /** Vaste voetregel (knoppen) die altijd zichtbaar blijft, ook als de
   *  inhoud scrolt (E11, eindtest) */
  footer?: ReactNode;
  /** Sluitkruisje rechtsboven. Niet opgegeven: op tablet/desktop uit, op een
   *  telefoon aan zodra de modal te sluiten is (voorstel 11). */
  showClose?: boolean;
  /** Op een telefoon: paneel van onderen (standaard) of het hele scherm */
  phoneVariant?: 'sheet' | 'fullscreen';
}

const sizeStyles = {
  sm: 'max-w-[280px] sm:max-w-sm',
  md: 'max-w-[320px] sm:max-w-md',
  lg: 'max-w-[360px] sm:max-w-lg',
  xl: 'max-w-[95vw] sm:max-w-3xl lg:max-w-5xl',
};

/** Liggende telefoon: zo breed als nodig, nooit breder dan ≈ 720px (xl: 90vw) */
const shortSizeStyles = {
  sm: 'short:max-w-md',
  md: 'short:max-w-xl',
  lg: 'short:max-w-[720px]',
  xl: 'short:max-w-[90vw]',
};

/** Vanaf deze afstand (px) sluit een veeg omlaag op de grijper het paneel */
const SWIPE_CLOSE_PX = 80;

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  closeOnBackdrop = true,
  closeOnEscape = true,
  className,
  footer,
  showClose,
  phoneVariant = 'sheet',
}: ModalProps) {
  const { t } = useTranslation();
  // Gedeeld dialog-gedrag (focus trap, Escape, scroll-lock, focus-restore)
  const modalRef = useModalBehavior(onClose, { closeOnEscape, isOpen });
  const phone = usePhoneLayout();
  const fullscreen = phoneVariant === 'fullscreen';
  const isSheet = phone === 'portrait' && !fullscreen;
  const dismissible = closeOnBackdrop || closeOnEscape;
  // Kruisje: expliciet aan/uit wint; anders alleen op een telefoon
  const closeVisible = showClose ?? (phone !== null && dismissible);

  // --- Staand paneel: inschuiven van onderen ---
  useEffect(() => {
    if (!isOpen || !isSheet) return;
    const el = modalRef.current;
    if (!el || typeof el.animate !== 'function') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    el.animate(
      [{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }],
      { duration: 220, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
    );
  }, [isOpen, isSheet, modalRef]);

  // --- Grijper: omlaag vegen sluit ---
  const dragStartY = useRef<number | null>(null);
  const handleGripDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (!closeOnBackdrop) return;
    dragStartY.current = e.clientY;
    // transition-all zou het slepen laten naijlen
    if (modalRef.current) modalRef.current.style.transition = 'none';
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }, [closeOnBackdrop, modalRef]);
  const handleGripMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null || !modalRef.current) return;
    const dy = Math.max(0, e.clientY - dragStartY.current);
    modalRef.current.style.transform = dy ? `translateY(${dy}px)` : '';
  }, [modalRef]);
  const handleGripUp = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null) return;
    const dy = e.clientY - dragStartY.current;
    dragStartY.current = null;
    const el = modalRef.current;
    if (dy > SWIPE_CLOSE_PX) {
      onClose();
      return;
    }
    if (el) {
      el.style.transition = 'transform 150ms ease-out';
      el.style.transform = '';
      window.setTimeout(() => { el.style.transition = ''; }, 160);
    }
  }, [modalRef, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6',
        fullscreen
          ? 'phone:p-0 short:p-0'
          : cn(
              'portrait-phone:items-end portrait-phone:p-0 portrait-phone:pt-[max(1rem,env(safe-area-inset-top))]',
              'short:py-2 short:px-[max(0.5rem,env(safe-area-inset-left),env(safe-area-inset-right))]',
            ),
      )}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 transition-opacity"
        onClick={closeOnBackdrop ? onClose : undefined}
        aria-hidden="true"
      />

      {/* Modal content */}
      <div
        ref={modalRef}
        className={cn(
          // Altijd binnen het scherm; de inhoud scrolt, kop en voet niet
          'relative w-full bg-white rounded-2xl shadow-2xl flex flex-col max-h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-3rem)]',
          'transform transition-all',
          'animate-in fade-in zoom-in-95 duration-200',
          sizeStyles[size],
          fullscreen
            ? cn(
                'phone:max-w-none phone:h-dvh phone:max-h-dvh phone:rounded-none phone:pt-[env(safe-area-inset-top)]',
                'short:max-w-none short:h-dvh short:max-h-dvh short:rounded-none short:pt-[env(safe-area-inset-top)]',
              )
            : cn(
                // Staand: paneel van onderen, volle breedte, ≈ 90dvh
                'portrait-phone:max-w-none portrait-phone:rounded-b-none portrait-phone:rounded-t-3xl portrait-phone:max-h-[90dvh]',
                // Liggend: volle hoogte (min. kantlijn), zo breed als nodig
                'short:max-h-[calc(100dvh-1rem)]',
                shortSizeStyles[size],
              ),
          className
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        aria-describedby="modal-body"
      >
        {/* Grijper (alleen staand paneel) */}
        {isSheet && (
          <div
            data-testid="modal-grip"
            className={cn('shrink-0 flex justify-center pt-2 pb-1 touch-none', closeOnBackdrop && 'cursor-grab')}
            onPointerDown={handleGripDown}
            onPointerMove={handleGripMove}
            onPointerUp={handleGripUp}
            onPointerCancel={handleGripUp}
            aria-hidden="true"
          >
            <span className="block w-10 h-1.5 rounded-full bg-neutral-300" />
          </div>
        )}
        {closeVisible && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className={cn(
              'absolute top-2 right-2 sm:top-3 sm:right-3 z-10 w-11 h-11 flex items-center justify-center rounded-full text-text-muted hover:text-text-main hover:bg-neutral-100 transition-colors',
              'short:top-1.5 short:right-1.5',
              isSheet && 'top-3',
            )}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
        {title && (
          <div
            className={cn(
              'px-4 sm:px-6 pt-4 sm:pt-6 pb-1 sm:pb-2 shrink-0',
              'short:pt-3 short:pb-1',
              isSheet && 'pt-1',
              closeVisible && 'pr-14 sm:pr-14',
            )}
          >
            <h2
              id="modal-title"
              className="text-xl sm:text-2xl font-bold text-text-main short:text-xl"
            >
              {title}
            </h2>
          </div>
        )}

        <div
          id="modal-body"
          className={cn(
            'min-h-0 overflow-y-auto overscroll-contain',
            fullscreen && 'phone:flex-1 short:flex-1',
            title ? 'px-4 sm:px-6' : cn('px-4 sm:px-6 pt-4 sm:pt-6 short:pt-3', isSheet && 'pt-1'),
            // Zonder titel: ruimte voor het kruisje rechtsboven
            !title && closeVisible && 'pr-14 sm:pr-14',
            footer
              ? 'pb-2'
              : 'pb-4 sm:pb-6 short:pb-3 portrait-phone:pb-[max(1rem,env(safe-area-inset-bottom))]',
          )}
        >
          {children}
        </div>
        {footer && (
          <div
            className={cn(
              'shrink-0 px-4 sm:px-6 pt-2 pb-4 sm:pb-6',
              'short:pb-3 portrait-phone:pb-[max(1rem,env(safe-area-inset-bottom))]',
              // Telefoon: een dun lijntje laat zien dat de inhoud erboven scrolt
              'phone:border-t phone:border-border-subtle phone:pt-3 short:border-t short:border-border-subtle short:pt-2',
            )}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
