/**
 * SequencerPanelModals — de vensters van StudioSequencerPanel (eerste-keer-
 * tip, hernoemen, verwijderen) voor de telefoonindeling (voorstel 7). Zelfde
 * opmaak als in het panel; alle staat en acties komen uit het panel.
 */

import { useTranslation } from 'react-i18next';
import { Button, Modal } from '../../ui';
import TipModal from '../../ui/TipModal';

interface SequencerPanelModalsProps {
  sequenceName: string;
  clipCount: number;
  showFirstRunHint: boolean;
  onDismissFirstRunHint: () => void;
  renameOpen: boolean;
  renameValue: string;
  onRenameValueChange: (value: string) => void;
  onCloseRename: () => void;
  /** Naam opslaan en venster sluiten */
  onSaveRename: () => void;
  deleteOpen: boolean;
  onCloseDelete: () => void;
  onDeleteConfirm: () => void;
}

export default function SequencerPanelModals({
  sequenceName, clipCount, showFirstRunHint, onDismissFirstRunHint,
  renameOpen, renameValue, onRenameValueChange, onCloseRename, onSaveRename,
  deleteOpen, onCloseDelete, onDeleteConfirm,
}: SequencerPanelModalsProps) {
  const { t } = useTranslation();
  return (
    <>
      {/* --- Eenmalige uitleg (leerling) --- */}
      <TipModal
        isOpen={showFirstRunHint}
        onDismiss={onDismissFirstRunHint}
        text={t('sequencer.studio.firstRunHint')}
        animation="sequencer-ritme-melodie"
      />

      {/* --- Hernoemen --- */}
      <Modal
        isOpen={renameOpen}
        onClose={onCloseRename}
        title={t('sequencer.sequences.rename')}
        size="sm"
      >
        <input
          type="text"
          value={renameValue}
          onChange={(e) => onRenameValueChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onSaveRename();
          }}
          placeholder={t('sequencer.sequences.namePlaceholder')}
          maxLength={60}
          autoFocus
          className="w-full min-h-11 px-3 mb-6 rounded-lg border border-border-subtle bg-white text-sm text-text-main"
        />
        <div className="flex gap-3">
          <Button variant="secondary" onClick={onCloseRename} className="flex-1">
            {t('common.cancel')}
          </Button>
          <Button variant="primary" onClick={onSaveRename} className="flex-1">
            {t('common.save')}
          </Button>
        </div>
      </Modal>

      {/* --- Verwijderen (bevestiging) --- */}
      <Modal
        isOpen={deleteOpen}
        onClose={onCloseDelete}
        title={t('sequencer.sequences.delete')}
        size="sm"
      >
        <p className="text-text-muted text-sm mb-6 leading-relaxed text-center whitespace-pre-line">
          {t('sequencer.sequences.deleteConfirm', { name: sequenceName })}
          {clipCount > 0 && `\n${t('sequencer.studio.deleteWithClips')}`}
        </p>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={onCloseDelete} className="flex-1">
            {t('common.cancel')}
          </Button>
          <Button
            variant="primary"
            onClick={onDeleteConfirm}
            className="flex-1 !bg-error-600 hover:!bg-error-700 !text-white"
          >
            {t('common.delete')}
          </Button>
        </div>
      </Modal>
    </>
  );
}
