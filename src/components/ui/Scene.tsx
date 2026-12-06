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
 *
 * Op een telefoon neemt ScenePhone het over (vegen, zwevende knoppen).
 */

import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from '../../utils/cn';
import { usePhoneLayout } from '../../hooks/usePhoneLayout';
import { ScenePhone } from './ScenePhone';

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
export type { SceneProps };

export function Scene({
  children, ratio = 16 / 9, className, frameClassName, frameStyle, frameRef, frameProps, wrapFrame,
  pan, panStart, overlay,
}: SceneProps) {
  // Telefoon: vegen door de plaat + zwevende knoppen (ScenePhone); tablet en desktop ongewijzigd
  const layout = usePhoneLayout();
  if (layout) {
    return (
      <ScenePhone
        layout={layout}
        ratio={ratio} className={className} frameClassName={frameClassName} frameStyle={frameStyle}
        frameRef={frameRef} frameProps={frameProps} wrapFrame={wrapFrame}
        pan={pan} panStart={panStart} overlay={overlay}
      >
        {children}
      </ScenePhone>
    );
  }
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
    <div className={cn('flex-1 min-h-0 min-w-0 flex items-center justify-center [container-type:size]', className)}>
      <div className="w-full" style={{ maxWidth: `min(100cqw, calc(100cqh * ${ratio}))` }}>
        {wrapFrame ? wrapFrame(frame) : frame}
      </div>
    </div>
  );
}

export default Scene;
