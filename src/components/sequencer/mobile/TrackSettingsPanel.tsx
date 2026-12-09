/**
 * TrackSettingsPanel — spoorinstellingen op de telefoon (mobiele indeling,
 * voorstel 7). Op een telefoon staan inkorten, volume, uitklinken/afkappen en
 * dempen niet meer als losse knopjes per rij, maar achter de naam van het
 * geluid: tik op de naam → dit kleine paneel.
 *
 * Zelfde acties als TrackControls (desktop), alleen anders gegroepeerd en met
 * tikdoelen van 44px.
 */

import { useTranslation } from 'react-i18next';
import { Music, Scissors, Trash2, Volume2, VolumeX } from 'lucide-react';
import { Button, Modal } from '../../ui';
import type { Sample } from '../../../types';
import type { SequencerTrack, SequencerTrackMode } from '../../../types/sequencer';
import { cn } from '../../../utils/cn';

interface TrackSettingsPanelProps {
  isOpen: boolean;
  track: SequencerTrack | undefined;
  sample: Sample | undefined;
  canRemove: boolean;
  onClose: () => void;
  onOpenPicker: () => void;
  onOpenTrim: () => void;
  onSetMode: (mode: SequencerTrackMode) => void;
  onToggleMute: () => void;
  onSetVolume: (volume: number) => void;
  onRemove: () => void;
}

export default function TrackSettingsPanel({
  isOpen,
  track,
  sample,
  canRemove,
  onClose,
  onOpenPicker,
  onOpenTrim,
  onSetMode,
  onToggleMute,
  onSetVolume,
  onRemove,
}: TrackSettingsPanelProps) {
  const { t } = useTranslation();
  if (!track) return null;
  const isMuted = track.mute === true;
  const name = sample ? t(sample.name) : t('mobile.sequencer.emptyTrack');

  const rowButton =
    'w-full min-h-11 px-3 rounded-lg border border-border-subtle bg-white flex items-center gap-2 text-sm font-semibold text-text-main hover:bg-neutral-50 disabled:opacity-40';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={name} size="sm" showClose>
      <div className="flex flex-col gap-3" aria-label={t('mobile.sequencer.settings', { name })}>
        {/* Ander geluid */}
        <button type="button" onClick={onOpenPicker} className={rowButton}>
          <Music className="w-4 h-4 shrink-0" aria-hidden />
          {sample ? t('sequencer.changeSample') : t('sequencer.chooseSample')}
        </button>

        {/* Inkorten */}
        <button type="button" onClick={onOpenTrim} disabled={!sample} className={rowButton}>
          <Scissors className="w-4 h-4 shrink-0" aria-hidden />
          {t('sequencer.trim.title')}
        </button>

        {/* Uitklinken / afkappen */}
        <div>
          <p className="text-xs font-semibold text-text-muted mb-1">{t('sequencer.mode.label')}</p>
          <div
            className="flex rounded-lg border border-border-subtle overflow-hidden"
            role="group"
            aria-label={t('sequencer.mode.label')}
          >
            {(['ring', 'cut'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onSetMode(mode)}
                aria-pressed={track.mode === mode}
                className={cn(
                  'flex-1 min-h-11 text-sm font-extrabold',
                  track.mode === mode
                    ? 'bg-accent-400 text-accent-900'
                    : 'bg-white text-text-muted hover:bg-neutral-50'
                )}
              >
                {t(`sequencer.mode.${mode}`)}
              </button>
            ))}
          </div>
        </div>

        {/* Volume + dempen */}
        <div>
          <p className="text-xs font-semibold text-text-muted mb-1">{t('sequencer.volume')}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleMute}
              aria-pressed={isMuted}
              aria-label={isMuted ? t('sequencer.unmute') : t('sequencer.mute')}
              className={cn(
                'w-11 h-11 shrink-0 rounded-lg flex items-center justify-center border',
                isMuted
                  ? 'bg-error-500 border-error-500 text-white'
                  : 'bg-white border-border-subtle text-text-muted hover:bg-neutral-50'
              )}
            >
              {isMuted ? <VolumeX className="w-5 h-5" aria-hidden /> : <Volume2 className="w-5 h-5" aria-hidden />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={track.volume ?? 1}
              onChange={(e) => onSetVolume(Number(e.target.value))}
              aria-label={t('sequencer.volume')}
              className="flex-1 h-11 accent-accent-500"
            />
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          {canRemove && (
            <button
              type="button"
              onClick={onRemove}
              aria-label={t('sequencer.removeTrack')}
              title={t('sequencer.removeTrack')}
              className="w-11 h-11 shrink-0 rounded-lg flex items-center justify-center border border-border-subtle bg-white text-error-500 hover:bg-error-50"
            >
              <Trash2 className="w-5 h-5" aria-hidden />
            </button>
          )}
          <Button variant="primary" onClick={onClose} className="flex-1 min-h-11">
            {t('sequencer.studio.done')}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
