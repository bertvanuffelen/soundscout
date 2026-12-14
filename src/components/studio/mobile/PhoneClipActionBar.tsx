/**
 * Clip-actiebalk voor telefoons: een gekozen clip opent een balk met icoon
 * én woord (Inkorten, Vervormen, Volume, Kopie, Weg). Staand onderaan boven
 * de afspeelbalk (een rij knoppen van 56px); liggend in de zijkolom op de
 * plek van de geluiden (een lijst, met ook Naam geven).
 *
 * Inkorten opent de TrimModal (via StudioView), Vervormen de EffectsModal —
 * precies zoals de tijdlijnkop op desktop dat doet.
 */

import { useCallback, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { Scissors, Sparkles, Volume2, VolumeX, Copy, Trash2, Tag, X, Grid3x3, Lock } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { SampleIcon } from '../../../utils/iconMap';
import { getClipPlaybackDuration } from '../../../utils/audio';
import { hasClipEffects } from '../../../utils/clipEffectsUi';
import { VolumePopover } from '../VolumePopover';
import { EffectsModal } from '../EffectsModal';
import type { ClipEditProps } from '../Timeline';

interface PhoneClipActionBarProps {
  clipEdit: ClipEditProps;
  bpm: number;
  orientation: 'portrait' | 'landscape';
  onClose: () => void;
}

interface Action {
  key: string;
  icon: ReactNode;
  label: string;
  longLabel: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  active?: boolean;
  danger?: boolean;
  wide?: boolean;
  stopMouseDown?: boolean;
}

export function PhoneClipActionBar({ clipEdit, bpm, orientation, onClose }: PhoneClipActionBarProps) {
  const { t, i18n } = useTranslation();
  const { clip, sample, locked } = clipEdit;
  const isSequence = !!clipEdit.onEditPattern;
  const muted = clip.effects?.mute ?? false;
  const landscape = orientation === 'landscape';

  // Ankerpositie van het volumevenster (bij het tikken gemeten); null = dicht
  const [volumeAnchor, setVolumeAnchor] = useState<DOMRect | null>(null);
  const [showEffects, setShowEffects] = useState(false);
  const [editingLabel, setEditingLabel] = useState(false);
  const [labelDraft, setLabelDraft] = useState('');

  const startLabel = useCallback(() => {
    setLabelDraft(clip.label ?? '');
    setEditingLabel(true);
  }, [clip.label]);

  const submitLabel = useCallback(() => {
    clipEdit.onClipLabelChange?.(labelDraft.trim());
    setEditingLabel(false);
  }, [clipEdit, labelDraft]);

  const closeVolume = useCallback(() => setVolumeAnchor(null), []);

  const actions: Action[] = [];
  if (isSequence) {
    actions.push({ key: 'pattern', icon: <Grid3x3 className="w-5 h-5" />, label: t('mobile.studio.pattern'), longLabel: t('mobile.studio.pattern'), onClick: clipEdit.onEditPattern!, active: true, wide: true });
  } else {
    if (!locked) actions.push({ key: 'trim', icon: <Scissors className="w-5 h-5" />, label: t('mobile.studio.trim'), longLabel: t('mobile.studio.trim'), onClick: clipEdit.onTrim });
    if (clipEdit.onClipEffectsApply) actions.push({ key: 'effects', icon: <Sparkles className="w-5 h-5" />, label: t('mobile.studio.effects'), longLabel: t('mobile.studio.effects'), onClick: () => { setVolumeAnchor(null); setShowEffects(true); }, active: hasClipEffects(clip.effects) });
  }
  if (clipEdit.onClipVolumeChange && clipEdit.onClipMuteToggle) {
    actions.push({ key: 'volume', icon: muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />, label: t('mobile.studio.volume'), longLabel: t('mobile.studio.volume'), onClick: (e) => { const rect = e.currentTarget.getBoundingClientRect(); setVolumeAnchor((v) => (v ? null : rect)); }, active: muted, stopMouseDown: true });
  }
  if (!locked && clipEdit.onDuplicate) actions.push({ key: 'copy', icon: <Copy className="w-5 h-5" />, label: t('mobile.studio.copy'), longLabel: t('mobile.studio.copyLong'), onClick: clipEdit.onDuplicate });
  if (landscape && clipEdit.onClipLabelChange) actions.push({ key: 'label', icon: <Tag className="w-5 h-5" />, label: t('mobile.studio.label'), longLabel: t('mobile.studio.label'), onClick: startLabel, active: !!clip.label });
  if (!locked) actions.push({ key: 'delete', icon: <Trash2 className="w-5 h-5" />, label: t('mobile.studio.delete'), longLabel: t('mobile.studio.deleteLong'), onClick: clipEdit.onDelete, danger: true });

  const duration = getClipPlaybackDuration(clip, sample, bpm).toLocaleString(i18n.language, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  const labelInput = (
    <input
      autoFocus
      type="text"
      value={labelDraft}
      onChange={(e) => setLabelDraft(e.target.value.slice(0, 30))}
      onBlur={submitLabel}
      onKeyDown={(e) => {
        if (e.key === 'Enter') submitLabel();
        else if (e.key === 'Escape') setEditingLabel(false);
      }}
      placeholder={t('studio.clipLabelPlaceholder')}
      aria-label={t('mobile.studio.label')}
      className="flex-1 min-w-0 h-10 text-base px-2 rounded-lg border-2 border-accent-400 focus:outline-none bg-bg-surface text-text-main"
    />
  );

  const header = (
    <div className={cn('flex items-center gap-2 min-w-0', landscape ? 'h-11 pl-2.5' : 'h-11 pl-3')}>
      {editingLabel && !landscape ? labelInput : (
        <>
          {!landscape && <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: sample.color }} aria-hidden="true" />}
          {locked
            ? <Lock className="w-4 h-4 text-text-muted shrink-0" aria-hidden="true" />
            : <SampleIcon name={sample.icon} size={16} className="text-text-main shrink-0" />}
          <span className="type-body font-extrabold text-text-main truncate min-w-0">{clip.label || t(sample.name)}</span>
          <span className="text-sm text-text-muted shrink-0 tabular-nums">{duration} s</span>
          <span className="flex-1" />
          {!landscape && clipEdit.onClipLabelChange && (
            <button
              type="button"
              onClick={startLabel}
              aria-label={t('mobile.studio.label')}
              title={t('mobile.studio.label')}
              className={cn('w-11 h-11 shrink-0 flex items-center justify-center rounded-xl transition-colors', clip.label ? 'text-accent-700 bg-accent-50' : 'text-text-muted hover:bg-neutral-100')}
            >
              <Tag className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </>
      )}
      <button
        type="button"
        onClick={onClose}
        aria-label={t('mobile.studio.closeClip')}
        title={t('mobile.studio.closeClip')}
        data-testid="clip-bar-close"
        className="w-11 h-11 shrink-0 flex items-center justify-center rounded-xl text-text-muted hover:bg-neutral-100 active:bg-neutral-200 transition-colors"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>
    </div>
  );

  // Positie van het volumevenster: staand boven de knop, liggend ernaast
  const volumeRect = volumeAnchor;

  return (
    <div
      role="toolbar"
      aria-label={t('mobile.studio.clipBar')}
      data-testid="clip-action-bar"
      onClick={(e) => e.stopPropagation()}
      className={cn(
        'bg-bg-surface flex flex-col min-h-0',
        landscape ? 'flex-1' : 'shrink-0 border-t border-border-subtle pb-1.5',
      )}
    >
      {header}
      {landscape ? (
        <div className="flex flex-col gap-1 px-1.5 pb-1.5 overflow-y-auto min-h-0">
          {actions.map((a) =>
            a.key === 'label' && editingLabel ? (
              <div key={a.key} className="flex items-center gap-2 min-h-11 px-1">{labelInput}</div>
            ) : (
              <button
                key={a.key}
                type="button"
                onClick={a.onClick}
                onMouseDown={a.stopMouseDown ? (e) => e.stopPropagation() : undefined}
                data-testid={`clip-action-${a.key}`}
                className={cn(
                  'w-full min-h-11 flex items-center gap-3 px-2.5 rounded-xl text-sm font-extrabold transition-colors',
                  a.danger ? 'text-error-600 hover:bg-error-50 active:bg-error-100' : 'text-text-main hover:bg-neutral-100 active:bg-neutral-200',
                  a.active && !a.danger && 'bg-accent-50 text-accent-800',
                )}
              >
                <span aria-hidden="true" className="shrink-0">{a.icon}</span>
                <span className="truncate">{a.longLabel}</span>
              </button>
            ),
          )}
        </div>
      ) : (
        <div className="flex gap-1 px-1.5">
          {actions.map((a) => (
            <button
              key={a.key}
              type="button"
              onClick={a.onClick}
              onMouseDown={a.stopMouseDown ? (e) => e.stopPropagation() : undefined}
              data-testid={`clip-action-${a.key}`}
              className={cn(
                'min-h-14 flex flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-extrabold transition-colors',
                a.wide ? 'flex-[2]' : 'flex-1',
                'min-w-0 px-1',
                a.danger ? 'text-error-600 hover:bg-error-50 active:bg-error-100' : 'text-text-main hover:bg-neutral-100 active:bg-neutral-200',
                a.active && !a.danger && 'bg-accent-50 text-accent-800',
              )}
            >
              <span aria-hidden="true">{a.icon}</span>
              <span className="truncate max-w-full">{a.label}</span>
            </button>
          ))}
        </div>
      )}

      {volumeRect && clipEdit.onClipVolumeChange && clipEdit.onClipMuteToggle && createPortal(
        <div
          style={landscape
            ? { position: 'fixed', left: volumeRect.right + 8, top: Math.max(8, Math.min(volumeRect.top - 40, window.innerHeight - 240)), zIndex: 9999 }
            : { position: 'fixed', left: Math.max(8, Math.min(volumeRect.left - 60, window.innerWidth - 248)), top: volumeRect.top - 8, transform: 'translateY(-100%)', zIndex: 9999 }}
        >
          <VolumePopover
            volumeDb={clip.effects?.volume ?? 0}
            isMuted={muted}
            onVolumeChange={clipEdit.onClipVolumeChange}
            onMuteToggle={clipEdit.onClipMuteToggle}
            onClose={closeVolume}
            label={t(sample.name)}
          />
        </div>,
        document.body,
      )}

      {/* Vervormen — zelfde venster en aanroep als in de tijdlijnkop */}
      {clipEdit.onClipEffectsApply && !isSequence && (
        <EffectsModal
          clip={clip}
          sample={sample}
          bpm={bpm}
          isOpen={showEffects}
          onClose={() => setShowEffects(false)}
          onApply={(effects) => {
            clipEdit.onClipEffectsApply!(effects);
            setShowEffects(false);
          }}
        />
      )}
    </div>
  );
}
