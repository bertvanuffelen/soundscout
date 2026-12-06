/**
 * StagePhoneStoryboard — storyboard op het podium van een telefoon
 * (voorstel 9): het beeld (volle breedte of zo groot als past) met stipjes,
 * vegen en vergroten, i.p.v. de miniaturenstrip van StageVisual.
 */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../../stores/appStore';
import { useTimelineStore } from '../../stores/timelineStore';
import { getActiveImageIndex } from '../../utils/storytelling';
import { useDerivedBeat } from '../../hooks/useBeatFrame';
import type { PhoneLayout } from '../../hooks/usePhoneLayout';
import { PhoneStoryboardImage } from '../presentation/PhoneStoryboardImage';
import { ImageLightbox } from '../ui/ImageLightbox';

export function StagePhoneStoryboard({ phone, isPlaying, onPlayStop, onSelectImage }: {
  phone: Exclude<PhoneLayout, null>;
  isPlaying: boolean;
  onPlayStop: () => void;
  /** Tik op beeld i: speel vanaf het begin van dat beeld */
  onSelectImage: (index: number) => void;
}) {
  const { t } = useTranslation();
  const storyboard = useAppStore((s) => s.activeStoryboard);
  const totalBeats = useTimelineStore((s) => s.totalBeats);
  const sections = useTimelineStore((s) => s.sections);
  const imageCount = storyboard?.images.length ?? 0;
  const activeIndex = useDerivedBeat((beat) => getActiveImageIndex(beat, totalBeats, imageCount, sections));
  const [enlarged, setEnlarged] = useState(false);
  if (!storyboard) return null;
  const current = storyboard.images[Math.max(0, Math.min(activeIndex, imageCount - 1))];

  return (
    <>
      <PhoneStoryboardImage
        storyboard={storyboard}
        activeIndex={activeIndex}
        fit={phone === 'landscape' ? 'fill' : 'width'}
        className={phone === 'landscape' ? 'p-2' : undefined}
        onSelect={onSelectImage}
        onEnlarge={() => setEnlarged(true)}
      />
      {enlarged && current && (
        <ImageLightbox
          src={current.url}
          alt={t(current.label)}
          onClose={() => setEnlarged(false)}
          isPlaying={isPlaying}
          onPlayPause={onPlayStop}
        />
      )}
    </>
  );
}
