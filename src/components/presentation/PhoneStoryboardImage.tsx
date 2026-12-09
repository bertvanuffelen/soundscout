/**
 * PhoneStoryboardImage — het storyboardbeeld op een telefoon (mobiele audit,
 * voorstel 9 en 10).
 *
 * Op een telefoon is het beeld de hoofdzaak: geen strook miniaturen, maar
 * stipjes op het beeld. Vegen over het beeld bladert naar de vorige/volgende
 * scène (alleen als `onSelect` is gegeven) en een vergrootknop van 44px opent
 * het beeld schermvullend met afspelen/pauze (`onEnlarge`).
 *
 * Desktop en digibord gebruiken dit niet; daar blijft StoryboardViewer.
 */

import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Maximize2 } from 'lucide-react';
import type { Storyboard } from '../../types';
import { CrossfadeImage } from '../ui/CrossfadeImage';
import { cn } from '../../utils/cn';

interface PhoneStoryboardImageProps {
  storyboard: Storyboard;
  activeIndex: number;
  /** 'fill' = zo groot als de ruimte toelaat (16:9); 'width' = volle breedte */
  fit: 'fill' | 'width';
  /** Spring naar scène i (stipjes + vegen). Zonder: geen stipjes, niet vegen. */
  onSelect?: (index: number) => void;
  /** Vergrootknop rechtsboven */
  onEnlarge?: () => void;
  /** Scènenaam linksonder (standaard) of onder de zwevende kop (balk onderin) */
  labelPosition?: 'bottom' | 'below-header';
  className?: string;
}

const SWIPE_MIN_PX = 40;

export function PhoneStoryboardImage({
  storyboard,
  activeIndex,
  fit,
  onSelect,
  onEnlarge,
  labelPosition = 'bottom',
  className,
}: PhoneStoryboardImageProps) {
  const { t } = useTranslation();
  const count = storyboard.images.length;
  const index = Math.max(0, Math.min(activeIndex, count - 1));
  const image = storyboard.images[index];
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  if (!image) return null;

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch || !onSelect) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy)) return;
    const next = dx < 0 ? index + 1 : index - 1;
    if (next >= 0 && next < count) onSelect(next);
  };

  const label = (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-900/70 backdrop-blur-sm px-3 py-1 text-xs font-bold text-white">
      {t(image.label)}
      {count > 1 && <span className="text-white/75">· {index + 1}/{count}</span>}
    </span>
  );

  return (
    <div className={cn('w-full h-full flex items-center justify-center', className)}>
      <div
        className={cn(
          'relative overflow-hidden bg-black/20',
          fit === 'fill' ? 'h-full aspect-video max-w-full rounded-xl' : 'w-full aspect-video',
        )}
        onTouchStart={onSelect ? handleTouchStart : undefined}
        onTouchEnd={onSelect ? handleTouchEnd : undefined}
        title={onSelect && count > 1 ? t('mobile.stage.swipeHint') : undefined}
      >
        <CrossfadeImage
          src={image.url}
          alt={t(image.label)}
          containerClassName="w-full h-full"
          className="w-full h-full object-cover"
        />

        <div className={cn('absolute left-2.5', labelPosition === 'below-header' ? 'top-[60px]' : 'bottom-2.5')}>{label}</div>

        {onEnlarge && (
          <button
            type="button"
            onClick={onEnlarge}
            aria-label={t('mobile.stage.enlarge')}
            title={t('mobile.stage.enlarge')}
            className="absolute top-1.5 right-1.5 w-11 h-11 flex items-center justify-center rounded-full bg-brand-900/60 text-white hover:bg-brand-900/80 backdrop-blur-sm transition-colors"
          >
            <Maximize2 className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        {onSelect && count > 1 && (
          <div className="absolute bottom-0 inset-x-0 flex justify-center pointer-events-none">
            <div className="flex pointer-events-auto">
              {storyboard.images.map((img, i) => (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => onSelect(i)}
                  aria-label={t('mobile.stage.scene', { n: i + 1 })}
                  aria-current={i === index}
                  className="w-7 h-11 flex items-center justify-center"
                >
                  <span
                    className={cn(
                      'block h-2 rounded-full shadow transition-all',
                      i === index ? 'w-5 bg-white' : 'w-2 bg-white/55',
                    )}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PhoneStoryboardImage;
