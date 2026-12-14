/**
 * PhoneScreen — een "venster" als volledig telefoonscherm (mobiele indeling,
 * voorstel 8). Kop bovenaan, middenstuk scrolt, voet met de knoppen staat
 * altijd vast onderaan en kan nooit wegscrollen.
 *
 * Alleen voor telefoons: de aanroeper kiest via usePhoneLayout() of hij dit
 * scherm of zijn gewone venster toont. Rendert via een portal in <body>, zodat
 * geen enkele ouder (transform/overflow) het fixed-scherm kan afknippen.
 *
 * Het dialog-gedrag (Escape, focus-trap, scroll-lock) blijft bij de aanroeper:
 * geef de ref van useModalBehavior mee als `dialogRef`.
 */

import type { ReactNode, Ref } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';

interface PhoneScreenProps {
  /** Ref van useModalBehavior (komt op het role="dialog"-element) */
  dialogRef?: Ref<HTMLDivElement>;
  /** id van de titel in `header` (aria-labelledby) */
  labelledBy?: string;
  /** Kop: titel, naam, sluitknop — de aanroeper bepaalt de inhoud */
  header: ReactNode;
  /** Vaste voet met knoppen */
  footer: ReactNode;
  /** Middenstuk */
  children: ReactNode;
  /** Extra klassen voor het middenstuk (bv. twee kolommen liggend) */
  bodyClassName?: string;
}

export default function PhoneScreen({
  dialogRef,
  labelledBy,
  header,
  footer,
  children,
  bodyClassName,
}: PhoneScreenProps) {
  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      className="fixed inset-0 z-50 flex flex-col bg-bg-surface"
      style={{
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      <div className="flex items-center gap-2 px-3 min-h-12 border-b border-border-subtle bg-neutral-50 shrink-0">
        {header}
      </div>
      <div className={cn('flex-1 min-h-0 overflow-y-auto', bodyClassName)}>{children}</div>
      <div
        className="shrink-0 flex items-center gap-2 px-3 pt-2 border-t border-border-subtle bg-neutral-50"
        style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
      >
        {footer}
      </div>
    </div>,
    document.body,
  );
}
