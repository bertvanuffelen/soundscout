/**
 * TrackChip — de naam van het geluid als knop (telefoon, voorstel 7).
 * Zonder geluid: "Kies een geluid" (opent de kiezer). Met geluid: tik opent
 * de spoorinstellingen. Staand staat er een ⋯-knop naast.
 */

import { useTranslation } from 'react-i18next';
import { MoreHorizontal, VolumeX } from 'lucide-react';
import type { Sample } from '../../../types';
import type { SequencerTrack } from '../../../types/sequencer';
import { SampleIcon } from '../../../utils/iconMap';

interface TrackChipProps {
  track: SequencerTrack;
  sample: Sample | undefined;
  showMore: boolean;
  onClick: () => void;
  onMore: () => void;
}

export default function TrackChip({ track, sample, showMore, onClick, onMore }: TrackChipProps) {
  const { t } = useTranslation();
  const name = sample ? t(sample.name) : t('mobile.sequencer.emptyTrack');
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={onClick}
        className="flex-1 min-w-0 min-h-11 flex items-center gap-1.5 px-2 rounded-lg border bg-white border-border-subtle hover:bg-neutral-50 text-left"
        title={sample ? t('mobile.sequencer.settings', { name }) : t('sequencer.chooseSample')}
      >
        {sample ? (
          <>
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: sample.color }}
              aria-hidden
            />
            <SampleIcon name={sample.icon} size={14} className="text-text-main shrink-0" />
            <span className="text-xs font-extrabold text-text-main truncate">{name}</span>
            {track.mute && (
              <VolumeX
                className="w-3.5 h-3.5 shrink-0 text-error-500 ml-auto"
                aria-label={t('mobile.sequencer.muted')}
              />
            )}
          </>
        ) : (
          <span className="text-xs font-semibold text-text-muted truncate">
            {t('sequencer.chooseSample')}
          </span>
        )}
      </button>
      {showMore && (
        <button
          type="button"
          onClick={onMore}
          aria-label={t('mobile.sequencer.settings', { name })}
          className="w-11 h-11 shrink-0 rounded-lg flex items-center justify-center text-text-muted hover:bg-neutral-100"
        >
          <MoreHorizontal className="w-5 h-5" aria-hidden />
        </button>
      )}
    </div>
  );
}
