/**
 * useSheetGestures — gedrag van het staande telefoonpaneel van <Modal>
 * (mobiel voorstel 11): inschuiven van onderen bij openen, en de grijper
 * omlaag vegen sluit (vanaf SWIPE_CLOSE_PX). Doet niets als `active` uit is,
 * dus tablet en desktop merken er niets van.
 */

import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent, type RefObject } from 'react';

/** Vanaf deze afstand (px) sluit een veeg omlaag op de grijper het paneel */
const SWIPE_CLOSE_PX = 80;

interface SheetGestureOptions {
  /** Paneel open én staand telefoonpaneel */
  active: boolean;
  /** Vegen mag sluiten (zelfde regel als tikken op de achtergrond) */
  canClose: boolean;
  onClose: () => void;
}

export function useSheetGestures(
  panelRef: RefObject<HTMLDivElement | null>,
  { active, canClose, onClose }: SheetGestureOptions,
) {
  // --- Inschuiven van onderen ---
  useEffect(() => {
    if (!active) return;
    const el = panelRef.current;
    if (!el || typeof el.animate !== 'function') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    el.animate(
      [{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }],
      { duration: 220, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
    );
  }, [active, panelRef]);

  // --- Grijper: omlaag vegen sluit ---
  const dragStartY = useRef<number | null>(null);
  const onPointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (!canClose) return;
    dragStartY.current = e.clientY;
    // transition-all zou het slepen laten naijlen
    if (panelRef.current) panelRef.current.style.transition = 'none';
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }, [canClose, panelRef]);
  const onPointerMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null || !panelRef.current) return;
    const dy = Math.max(0, e.clientY - dragStartY.current);
    panelRef.current.style.transform = dy ? `translateY(${dy}px)` : '';
  }, [panelRef]);
  const onPointerUp = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null) return;
    const dy = e.clientY - dragStartY.current;
    dragStartY.current = null;
    const el = panelRef.current;
    if (dy > SWIPE_CLOSE_PX) {
      onClose();
      return;
    }
    if (el) {
      el.style.transition = 'transform 150ms ease-out';
      el.style.transform = '';
      window.setTimeout(() => { el.style.transition = ''; }, 160);
    }
  }, [panelRef, onClose]);

  return { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp };
}
