import { useRef } from 'react';

/** Omhoog (of omlaag) vegen herkennen op een vlak, zonder scrollen te hinderen. */
export function useVerticalSwipe(onSwipe: () => void, direction: 'up' | 'down') {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onPointerDown: (e: React.PointerEvent) => { start.current = { x: e.clientX, y: e.clientY }; },
    onPointerUp: (e: React.PointerEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      const ok = direction === 'up' ? dy < -36 : dy > 36;
      if (ok && Math.abs(dy) > Math.abs(dx) * 1.2) onSwipe();
    },
    onPointerCancel: () => { start.current = null; },
  };
}
