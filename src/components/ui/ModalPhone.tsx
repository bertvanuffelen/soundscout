/**
 * ModalPhone — <Modal> op een telefoon (mobiel voorstel 11). <Modal> kiest
 * deze weergave zodra usePhoneLayout() een telefoon ziet; tablet en desktop
 * gebruiken ongewijzigd de gewone weergave in Modal.tsx.
 *
 * - Staand: paneel van onderen (duimhoogte), afgeronde bovenkant, grijper.
 *   Grijper omlaag vegen of de achtergrond tikken sluit (als closeOnBackdrop).
 *   Max ≈ 90dvh; de inhoud scrolt, kop en voet niet.
 * - Liggend: venster over de volle hoogte, zo breed als nodig (tot ≈ 720px),
 *   gecentreerd. Twee kolommen regelt elke modal zelf (`landscape-phone:grid-cols-2`).
 * - In beide: de `footer` (hoofdknop) staat vast onderaan; het sluitkruisje
 *   staat altijd rechtsboven (≥ 44px) zodra de modal te sluiten is.
 * - `phoneVariant="fullscreen"`: op een telefoon het hele scherm.
 *
 * <PhoneModalOptions footer className> om een <Modal> heen geeft alleen op een
 * telefoon een vaste voet / extra klassen, zonder de <Modal>-regel zelf te
 * wijzigen (desktop blijft letterlijk zoals het was).
 */

import { createContext, useContext, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useModalBehavior } from '../../hooks/useModalBehavior';
import { useSheetGestures } from './useSheetGestures';
import type { ModalProps } from './Modal';

interface PhoneOptions {
  /** Vaste voet op een telefoon (als de modal zelf geen `footer` heeft) */
  footer?: ReactNode;
  /** Extra klassen op het venster, op een telefoon */
  className?: string;
}

const NO_OPTIONS: PhoneOptions = {};
const PhoneOptionsContext = createContext<PhoneOptions>(NO_OPTIONS);

/** Telefoon-opties voor de <Modal> direct hierbinnen; op tablet/desktop zonder effect */
export function PhoneModalOptions({ children, ...options }: PhoneOptions & { children: ReactNode }) {
  return <PhoneOptionsContext.Provider value={options}>{children}</PhoneOptionsContext.Provider>;
}

const sizeStyles = {
  sm: 'max-w-[280px] sm:max-w-sm',
  md: 'max-w-[320px] sm:max-w-md',
  lg: 'max-w-[360px] sm:max-w-lg',
  xl: 'max-w-[95vw] sm:max-w-3xl lg:max-w-5xl',
};

/** Liggende telefoon: zo breed als nodig, nooit breder dan ≈ 720px (xl: 90vw) */
const shortSizeStyles = {
  sm: 'landscape-phone:max-w-md',
  md: 'landscape-phone:max-w-xl',
  lg: 'landscape-phone:max-w-[720px]',
  xl: 'landscape-phone:max-w-[90vw]',
};

export function ModalPhone({
  layout,
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  closeOnBackdrop = true,
  closeOnEscape = true,
  className,
  footer: footerProp,
  showClose,
  phoneVariant = 'sheet',
}: ModalProps & { layout: 'portrait' | 'landscape' }) {
  const { t } = useTranslation();
  // Extra telefoon-opties van een omringende <PhoneModalOptions> (zie onder)
  const options = useContext(PhoneOptionsContext);
  const footer = footerProp ?? options.footer;
  // Gedeeld dialog-gedrag (focus trap, Escape, scroll-lock, focus-restore)
  const modalRef = useModalBehavior(onClose, { closeOnEscape, isOpen });
  const phone = layout;
  const fullscreen = phoneVariant === 'fullscreen';
  const isSheet = phone === 'portrait' && !fullscreen;
  const dismissible = closeOnBackdrop || closeOnEscape;
  // Kruisje: expliciet aan/uit wint; anders alleen op een telefoon
  const closeVisible = showClose ?? (phone !== null && dismissible);

  // Staand paneel: inschuiven + grijper omlaag vegen sluit
  const gripHandlers = useSheetGestures(modalRef, { active: isOpen && isSheet, canClose: closeOnBackdrop, onClose });

  if (!isOpen) return null;

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6',
        fullscreen
          ? 'phone:p-0'
          : cn(
              'portrait-phone:items-end portrait-phone:p-0 portrait-phone:pt-[max(1rem,env(safe-area-inset-top))]',
              'landscape-phone:py-2 landscape-phone:px-[max(0.5rem,env(safe-area-inset-left),env(safe-area-inset-right))]',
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
            ? 'phone:max-w-none phone:h-dvh phone:max-h-dvh phone:rounded-none phone:pt-[env(safe-area-inset-top)]'
            : cn(
                // Staand: paneel van onderen, volle breedte, ≈ 90dvh
                'portrait-phone:max-w-none portrait-phone:rounded-b-none portrait-phone:rounded-t-3xl portrait-phone:max-h-[90dvh]',
                // Liggend: volle hoogte (min. kantlijn), zo breed als nodig
                'landscape-phone:max-h-[calc(100dvh-1rem)]',
                shortSizeStyles[size],
              ),
          className,
          options.className,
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
            {...gripHandlers}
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
              'landscape-phone:top-1.5 landscape-phone:right-1.5',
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
              'landscape-phone:pt-3 landscape-phone:pb-1',
              isSheet && 'pt-1',
              // Ook liggend (≥ 640px breed, sm:px-6) ruimte voor het kruisje
              closeVisible && 'pr-14 sm:pr-14',
            )}
          >
            <h2
              id="modal-title"
              className="text-xl sm:text-2xl font-bold text-text-main landscape-phone:text-xl"
            >
              {title}
            </h2>
          </div>
        )}

        <div
          id="modal-body"
          className={cn(
            'min-h-0 overflow-y-auto overscroll-contain',
            fullscreen && 'phone:flex-1',
            title ? 'px-4 sm:px-6' : cn('px-4 sm:px-6 pt-4 sm:pt-6 landscape-phone:pt-3', isSheet && 'pt-1'),
            // Zonder titel: ruimte voor het kruisje rechtsboven
            !title && closeVisible && 'pr-14 sm:pr-14',
            footer
              ? 'pb-2'
              : 'pb-4 sm:pb-6 landscape-phone:pb-3 portrait-phone:pb-[max(1rem,env(safe-area-inset-bottom))]',
          )}
        >
          {/* Geneste vensters erven de telefoon-opties niet */}
          <PhoneOptionsContext.Provider value={NO_OPTIONS}>{children}</PhoneOptionsContext.Provider>
        </div>
        {footer && (
          <div
            className={cn(
              'shrink-0 px-4 sm:px-6 pt-2 pb-4 sm:pb-6',
              'landscape-phone:pb-3 portrait-phone:pb-[max(1rem,env(safe-area-inset-bottom))]',
              // Telefoon: een dun lijntje laat zien dat de inhoud erboven scrolt
              'phone:border-t phone:border-border-subtle phone:pt-3 landscape-phone:pt-2',
            )}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
