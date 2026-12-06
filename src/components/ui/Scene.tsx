/**
 * Scene — dé manier om een beeld met dingen erop te tonen
 * (V2 Fase 1, v2-architecture-proposal.md §6.1 regel 1).
 *
 * Vult de ruimte die de ouder geeft met een kader in een vaste verhouding
 * (standaard 16:9) dat ALTIJD past: de kleinste van "volle breedte" en
 * "hoogte × verhouding". Het rekent in container-eenheden, dus met de ruimte
 * die het écht krijgt — niet met de vensterhoogte en geen vaste header-maten.
 *
 * Alles wat je erin zet (hotspots, kaartmarkers, een gekozen plek) positioneer
 * je in percentages van het kader; die kloppen dan op elk scherm.
 *
 * Gebruik:
 *   <div className="h-dvh flex flex-col">
 *     <header className="shrink-0">…</header>
 *     <Scene className="p-2">            ← neemt de rest van de hoogte
 *       <img className="absolute inset-0 w-full h-full object-cover" … />
 *       <button style={{ left: '40%', top: '30%' }} className="absolute" />
 *     </Scene>
 *   </div>
 *
 * De ouder moet een flex-container zijn met een begrensde hoogte.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { Maximize2, Minimize2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import { usePhoneLayout } from '../../hooks/usePhoneLayout';

interface SceneProps {
  children: ReactNode;
  /** Breedte ÷ hoogte van het kader. Standaard 16/9. */
  ratio?: number;
  /** Klassen voor het buitenvlak (de beschikbare ruimte), bv. padding. */
  className?: string;
  /** Klassen voor het kader zelf, bv. afronding en schaduw. */
  frameClassName?: string;
  frameStyle?: CSSProperties;
  frameRef?: Ref<HTMLDivElement>;
  /** Extra attributen op het kader (klik-handlers, role, tabIndex, aria-*). */
  frameProps?: HTMLAttributes<HTMLDivElement>;
  /** Extra's om het kader heen die mee moeten schalen (bv. een witte kaart). */
  wrapFrame?: (frame: ReactNode) => ReactNode;
  /**
   * Staande telefoon: de plaat vult de volle hoogte en je veegt opzij om rond
   * te kijken; "Hele plaat" schakelt terug naar passend (mobiel voorstel 1-3).
   * Op andere schermen verandert er niets.
   */
  pan?: boolean;
  /** Startpositie bij vegen, 0 = links, 0.5 = midden (standaard), 1 = rechts. */
  panStart?: number;
  /**
   * Zwevende knoppen die NIET mee mogen schuiven met de plaat (Terug, naam,
   * Naar Studio). Gepositioneerd t.o.v. de hele beschikbare ruimte.
   * Hoogte van de plaat-knoppen onderin stel je bij met de CSS-variabele
   * --scene-controls-bottom op een ouder.
   */
  overlay?: ReactNode;
}

export function Scene(props: SceneProps) {
  const layout = usePhoneLayout();
  const [whole, setWhole] = useState(false);
  if (props.pan && layout === 'portrait' && !whole) {
    return <PanScene {...props} onWhole={() => setWhole(true)} />;
  }
  const zoomBack = props.pan && layout === 'portrait' && whole;
  return (
    <FitScene
      {...props}
      overlay={
        <>
          {props.overlay}
          {zoomBack && <PanToggle label="zoomIn" onClick={() => setWhole(false)} />}
        </>
      }
    />
  );
}

// --- Veegbare plaat (staande telefoon) ---

function PanToggle({ label, onClick }: { label: 'zoomIn' | 'wholeImage'; onClick: () => void }) {
  const { t } = useTranslation();
  const Icon = label === 'zoomIn' ? Maximize2 : Minimize2;
  return (
    <button
      type="button"
      onClick={onClick}
      data-scene-toggle={label}
      className="absolute bottom-[calc(var(--scene-controls-bottom,0.75rem))] left-3 z-30 flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full bg-bg-surface/95 text-text-main text-sm font-bold shadow-lg backdrop-blur-sm active:scale-95 transition-transform"
    >
      <Icon className="w-4 h-4" aria-hidden />
      {t(`mobile.scene.${label}`)}
    </button>
  );
}

function PanScene({
  children, ratio = 16 / 9, className, frameClassName, frameStyle, frameRef, frameProps, overlay, panStart = 0.5, onWhole,
}: SceneProps & { onWhole: () => void }) {
  const { t } = useTranslation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ left: 0, width: 1 });
  const [hint, setHint] = useState(true);

  const measure = useCallback(() => {
    const el = scrollRef.current;
    if (!el || el.scrollWidth === 0) return;
    setView({ left: el.scrollLeft / el.scrollWidth, width: el.clientWidth / el.scrollWidth });
  }, []);

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const center = () => {
      el.scrollLeft = Math.max(0, (el.scrollWidth - el.clientWidth) * panStart);
      measure();
    };
    center();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(center) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [panStart, measure]);

  useEffect(() => {
    const id = window.setTimeout(() => setHint(false), 3500);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className={cn('relative flex-1 min-h-0 min-w-0', className)} data-scene-mode="pan">
      <div
        ref={scrollRef}
        onScroll={() => { measure(); setHint(false); }}
        className="absolute inset-0 overflow-x-auto overflow-y-hidden overscroll-x-contain [container-type:size] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div
          {...frameProps}
          ref={frameRef}
          className={cn('relative overflow-hidden', frameClassName)}
          style={{ height: '100cqh', width: `calc(100cqh * ${ratio})`, ...frameStyle }}
        >
          {children}
        </div>
      </div>
      {overlay}
      {/* Waar ben je op de plaat: een balkje met het zichtbare stuk */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[calc(var(--scene-controls-bottom,0.75rem)+18px)] z-30 h-1.5 w-20 rounded-full bg-white/35"
      >
        <div
          className="absolute inset-y-0 rounded-full bg-white"
          style={{ left: `${view.left * 100}%`, width: `${Math.min(1, view.width) * 100}%` }}
        />
      </div>
      {hint && (
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-30 rounded-full bg-black/60 px-4 py-2 text-sm font-semibold text-white">
          {t('mobile.scene.panHint')}
        </div>
      )}
      <PanToggle label="wholeImage" onClick={onWhole} />
    </div>
  );
}

// --- Passend kader (standaard) ---

function FitScene({
  children, ratio = 16 / 9, className, frameClassName, frameStyle, frameRef, frameProps, wrapFrame, overlay,
}: SceneProps) {
  const frame = (
    <div
      {...frameProps}
      ref={frameRef}
      className={cn('relative w-full overflow-hidden', frameClassName)}
      style={{ aspectRatio: String(ratio), ...frameStyle }}
    >
      {children}
    </div>
  );

  return (
    <div className={cn('relative flex-1 min-h-0 min-w-0 flex items-center justify-center [container-type:size]', className)} data-scene-mode="fit">
      <div className="w-full" style={{ maxWidth: `min(100cqw, calc(100cqh * ${ratio}))` }}>
        {wrapFrame ? wrapFrame(frame) : frame}
      </div>
      {overlay}
    </div>
  );
}

export default Scene;
