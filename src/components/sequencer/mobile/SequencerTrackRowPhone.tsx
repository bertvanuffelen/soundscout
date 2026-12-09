/**
 * SequencerTrackRowPhone — één spoor op een telefoon (mobiele indeling,
 * voorstel 7): naamknop + vakjes; staand onder elkaar, liggend naast elkaar.
 * Alleen de zichtbare tellen [van, tot) — staand per 8. Arcering en staat
 * komen uit SequencerTrackRow (één bron).
 */

import { useTranslation } from 'react-i18next';
import type { Sample } from '../../../types';
import type { SequencerTrack } from '../../../types/sequencer';
import { cn } from '../../../utils/cn';
import TrackChip from './TrackChip';

interface SequencerTrackRowPhoneProps {
  layout: 'portrait' | 'landscape';
  track: SequencerTrack;
  sample: Sample | undefined;
  color: string;
  /** Vakjes in de staart van een actieve stap */
  shadedCells: Set<number>;
  currentStep: number;
  lengthSteps: number;
  stepRange?: readonly [number, number];
  onToggleStep: (stepIndex: number) => void;
  onOpenPicker: () => void;
  onOpenSettings?: () => void;
}

export default function SequencerTrackRowPhone({
  layout, track, sample, color, shadedCells, currentStep, lengthSteps, stepRange,
  onToggleStep, onOpenPicker, onOpenSettings,
}: SequencerTrackRowPhoneProps) {
  const { t } = useTranslation();
  const [fromStep, toStep] = stepRange ?? [0, lengthSteps];
  const steps = Array.from({ length: Math.max(0, toStep - fromStep) }, (_, i) => fromStep + i);

  const cells = (
    <div className="flex items-center gap-1 flex-1 min-w-0">
      {steps.map((index) => {
        const isActive = track.steps[index] === true;
        const isShaded = !isActive && shadedCells.has(index);
        const isCurrent = index === currentStep;
        return (
          <button
            key={index}
            type="button"
            onClick={() => onToggleStep(index)}
            aria-pressed={isActive}
            aria-label={t('sequencer.steps', { step: index + 1 })}
            className={cn(
              'relative flex-1 min-w-0 max-w-11 h-11 rounded-lg border-2 transition-colors',
              index % 4 === 0 && index > fromStep && 'ml-1.5',
              isActive
                ? 'border-transparent'
                : 'bg-white border-border-subtle hover:border-neutral-400',
              track.mute && isActive ? 'opacity-40' : '',
              isCurrent && 'ring-2 ring-accent-600 ring-offset-1'
            )}
            style={isActive ? { backgroundColor: color } : undefined}
          >
            {isShaded && (
              <span
                aria-hidden
                className="absolute inset-0 rounded-md pointer-events-none"
                style={{
                  backgroundImage: `repeating-linear-gradient(45deg, transparent 0 4px, ${color}55 4px 8px)`,
                }}
              />
            )}
          </button>
        );
      })}
    </div>
  );

  const chip = (
    <TrackChip
      track={track}
      sample={sample}
      showMore={layout === 'portrait'}
      onClick={sample ? (onOpenSettings ?? onOpenPicker) : onOpenPicker}
      onMore={onOpenSettings ?? onOpenPicker}
    />
  );

  return layout === 'portrait' ? (
    <div className="flex flex-col gap-1.5">
      {chip}
      {cells}
    </div>
  ) : (
    <div className="flex items-center gap-2">
      <div className="w-28 shrink-0">{chip}</div>
      {cells}
    </div>
  );
}
