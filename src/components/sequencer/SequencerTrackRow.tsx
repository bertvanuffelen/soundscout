/**
 * SequencerTrackRow — één spoor: bediening links (sticky) + stapcellen.
 *
 * Duur-arcering: elk vakje dat binnen de (getrimde) sampleduur ná een
 * actieve stap valt, krijgt een permanente diagonale arcering — zo ziet
 * de leerling hoeveel vakjes een geluid beslaat (wrapt over de loopgrens).
 */

import { memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import type { Sample } from '../../types';
import type { SequencerTrack, SequencerTrackMode } from '../../types/sequencer';
import { effectiveDuration, stepSpanCells } from '../../utils/sequencer';
import { cn } from '../../utils/cn';
import TrackControls from './TrackControls';
import TrackChip from './mobile/TrackChip';
import type { PhoneLayout } from '../../hooks/usePhoneLayout';

interface SequencerTrackRowProps {
  track: SequencerTrack;
  sample: Sample | undefined;
  lengthSteps: number;
  bpm: number;
  /** Actieve kolom tijdens afspelen, anders -1 */
  currentStep: number;
  canRemove: boolean;
  onToggleStep: (stepIndex: number) => void;
  onOpenPicker: () => void;
  onOpenTrim: () => void;
  onSetMode: (mode: SequencerTrackMode) => void;
  onToggleMute: () => void;
  onSetVolume: (volume: number) => void;
  onRemove: () => void;
  /**
   * Mobiele indeling (voorstel 7): op een telefoon een naamknop i.p.v. de
   * losse bediening; tik op de naam → spoorinstellingen. null = desktop.
   */
  layout?: PhoneLayout;
  /** Telefoon: welke tellen zichtbaar zijn [van, tot) — staand per 8 */
  stepRange?: readonly [number, number];
  onOpenSettings?: () => void;
}

export default memo(function SequencerTrackRow({
  track,
  sample,
  lengthSteps,
  bpm,
  currentStep,
  canRemove,
  onToggleStep,
  onOpenPicker,
  onOpenTrim,
  onSetMode,
  onToggleMute,
  onSetVolume,
  onRemove,
  layout = null,
  stepRange,
  onOpenSettings,
}: SequencerTrackRowProps) {
  const { t } = useTranslation();

  // Arcering: welke niet-actieve cellen vallen in de staart van een actieve stap?
  const shadedCells = useMemo(() => {
    const shaded = new Set<number>();
    if (!sample) return shaded;
    const span = stepSpanCells(
      effectiveDuration(sample, track.trimStart, track.trimEnd),
      bpm
    );
    if (span <= 1) return shaded;
    for (let step = 0; step < lengthSteps; step++) {
      if (!track.steps[step]) continue;
      for (let offset = 1; offset < span; offset++) {
        shaded.add((step + offset) % lengthSteps);
      }
    }
    return shaded;
  }, [sample, track.steps, track.trimStart, track.trimEnd, bpm, lengthSteps]);

  const color = sample?.color ?? 'var(--color-accent-400)';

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
              index % 4 === 0 && index > fromStep && (layout ? 'ml-1.5' : 'ml-2'),
              isActive
                ? 'border-transparent'
                : 'bg-white border-border-subtle hover:border-neutral-400',
              isMutedStyle(track.mute, isActive),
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

  // --- Telefoon: naamknop + vakjes (staand onder elkaar, liggend naast elkaar) ---
  if (layout) {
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

  return (
    <div className="flex items-stretch gap-2">
      {/* Bediening — vaste breedte; alleen de vakjes schalen mee */}
      <div className="w-44 sm:w-52 shrink-0 bg-bg-app pr-1">
        <TrackControls
          track={track}
          sample={sample}
          canRemove={canRemove}
          onOpenPicker={onOpenPicker}
          onOpenTrim={onOpenTrim}
          onSetMode={onSetMode}
          onToggleMute={onToggleMute}
          onSetVolume={onSetVolume}
          onRemove={onRemove}
        />
      </div>

      {/* Stapcellen — schalen mee met de vensterbreedte (flex-1), max 44px */}
      {cells}
    </div>
  );
});

/** Gedempt spoor: actieve cellen worden vaal */
function isMutedStyle(mute: boolean | undefined, isActive: boolean): string {
  return mute && isActive ? 'opacity-40' : '';
}
