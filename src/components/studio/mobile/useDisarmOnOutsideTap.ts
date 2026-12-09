import { useEffect } from 'react';
import { useSelectionStore } from '../../../stores/selectionStore';

/**
 * Tik buiten een spoor, een geluidschip of de hint → niets meer klaar.
 * (Bewust op pointerdown: zo werkt ook een tik op de afspeelknop of de balk.)
 */
export function useDisarmOnOutsideTap(enabled: boolean) {
  const armed = useSelectionStore((s) => s.armedSound !== null);
  useEffect(() => {
    if (!enabled || !armed) return;
    const onDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest) return;
      if (target.closest('[data-tap-place], [data-sound-chip], [data-armed-keep]')) return;
      useSelectionStore.getState().disarmSound();
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') useSelectionStore.getState().disarmSound(); };
    document.addEventListener('pointerdown', onDown, true);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown, true);
      document.removeEventListener('keydown', onKey);
    };
  }, [enabled, armed]);
}
