/**
 * SaveOnlineModal - Modal voor het online bewaren van een compositie (#52)
 *
 * Flow:
 * 1. Invoer: naam (optioneel — leeg = willekeurige schuilnaam, besluit 2 van
 *    de lanceerstrategie), klascode (optioneel). Geen e-mailveld meer (AUD-11).
 * 2. Bezig met bewaren (loading)
 * 3. Succes → Toont 6-karakter bewaarcode + "mee naar huis" (code, link, mail, QR)
 * 4. Error → Foutmelding + opnieuw proberen
 */

import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Save, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { saveCompositionOnline } from '../../lib/submissions';
import type { CompositionData } from '../../types';
import { useModalBehavior } from '../../hooks/useModalBehavior';
import { SaveCodeTakeHome } from './SaveCodeTakeHome';
import { generateRandomName } from '../../utils/randomNames';

interface SaveOnlineModalProps {
  compositionName: string;
  compositionData: CompositionData;
  studentName?: string;
  onClose: () => void;
  onSaved?: (saveCode: string, saveSecret: string) => void;
}

type ModalState = 'form' | 'saving' | 'success' | 'error';

export function SaveOnlineModal({
  compositionName,
  compositionData,
  studentName: initialStudentName,
  onClose,
  onSaved,
}: SaveOnlineModalProps) {
  const { t, i18n } = useTranslation();
  const modalRef = useModalBehavior(onClose);
  const [state, setState] = useState<ModalState>('form');
  const [name, setName] = useState(initialStudentName || '');
  const [classCode, setClassCode] = useState('');
  const [saveCode, setSaveCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSave = useCallback(async () => {
    setState('saving');
    setError(null);

    try {
      const result = await saveCompositionOnline({
        // Leeg = schuilnaam, zoals de hint onder het veld belooft
        studentName: name.trim() || generateRandomName(i18n.language),
        compositionName,
        compositionData,
        classCode: classCode.trim() || undefined,
      });

      setSaveCode(result.saveCode);
      setState('success');

      // Notify parent to store saveCode + saveSecret in localStorage
      onSaved?.(result.saveCode, result.saveSecret);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('saveOnline.saveError'));
      setState('error');
    }
  }, [name, compositionName, compositionData, classCode, t, i18n.language, onSaved]);



  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 portrait-phone:items-end portrait-phone:p-0 portrait-phone:pt-[max(1rem,env(safe-area-inset-top))] landscape-phone:py-2">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md portrait-phone:max-w-none portrait-phone:rounded-b-none portrait-phone:rounded-t-3xl portrait-phone:max-h-[90dvh] portrait-phone:overflow-y-auto portrait-phone:overscroll-contain portrait-phone:pb-[max(1.5rem,env(safe-area-inset-bottom))] landscape-phone:max-h-[calc(100dvh-1rem)] landscape-phone:overflow-y-auto landscape-phone:overscroll-contain"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-text-main flex items-center gap-2">
            <Save className="w-5 h-5 text-accent-500" />
            {t('saveOnline.title')}
          </h2>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-text-muted p-1 phone:inline-flex phone:items-center phone:justify-center phone:min-w-11 phone:min-h-11"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form state */}
        {state === 'form' && (
          <div>
            <p className="text-text-muted text-sm mb-4">
              {t('saveOnline.description')}
            </p>

            {/* Naam (optioneel) — met privacy-hint */}
            <label htmlFor="save-online-name" className="block text-sm font-medium text-text-muted mb-1">
              {t('saveOnline.nameLabel')}
            </label>
            <input
              id="save-online-name"
              type="text"
              aria-describedby="save-online-name-hint"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('saveOnline.namePlaceholder')}
              maxLength={50}
              className="w-full px-3 py-2 bg-neutral-50 border border-border-subtle rounded-lg text-sm text-text-muted mb-1 focus:outline-none focus:border-accent-400"
            />
            <p id="save-online-name-hint" className="text-xs text-text-muted mb-3">
              {t('saveOnline.nameHint')}
            </p>

            {/* Class code (optional) */}
            <label className="block text-sm font-medium text-text-muted mb-1">
              {t('saveOnline.classCodeLabel')}
            </label>
            <input
              type="text"
              value={classCode}
              onChange={(e) => setClassCode(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))}
              placeholder={t('saveOnline.classCodePlaceholder')}
              maxLength={4}
              className="w-full px-3 py-2 bg-neutral-50 border border-border-subtle rounded-lg text-sm text-text-muted font-mono text-center tracking-widest mb-4 focus:outline-none focus:border-accent-400"
            />

            <div className="flex gap-3">
              <Button variant="secondary" onClick={onClose} className="flex-1">
                {t('common.cancel')}
              </Button>
              <Button
                variant="primary"
                onClick={handleSave}
                className="flex-1"
              >
                <Save className="w-4 h-4 mr-1.5" />
                {t('saveOnline.saveButton')}
              </Button>
            </div>
          </div>
        )}

        {/* Saving state */}
        {state === 'saving' && (
          <div className="text-center py-8">
            <Loader2 className="w-12 h-12 text-accent-500 mx-auto mb-4 animate-spin" />
            <p className="text-text-muted">{t('saveOnline.saving')}</p>
          </div>
        )}

        {/* Success state */}
        {state === 'success' && saveCode && (
          <div>
            <p className="text-text-muted mb-4">{t('saveOnline.successDescription')}</p>

            {/* Save code display */}
            <div className="bg-accent-50 border-2 border-accent-200 rounded-xl p-5 mb-4">
              <p className="text-xs text-accent-600 font-medium mb-1 text-center">
                {t('saveOnline.yourCode')}
              </p>
              <p className="text-3xl font-mono font-bold text-text-main tracking-[0.3em] text-center">
                {saveCode}
              </p>
              <p className="text-xs text-accent-600 mt-2 text-center">
                {t('saveOnline.rememberCode')}
              </p>
            </div>

            {/* Mee naar huis: code/link kopiëren, mailen, QR met link */}
            <div className="mb-4">
              <SaveCodeTakeHome code={saveCode} compositionName={compositionName} />
            </div>

            {/* Expiry note */}
            <p className="text-xs text-neutral-400 text-center mb-4">
              {t('saveOnline.expiryNote')}
            </p>

            <Button variant="primary" onClick={onClose} className="w-full">
              {t('feedback.close')}
            </Button>
          </div>
        )}

        {/* Error state */}
        {state === 'error' && (
          <div className="text-center py-4">
            <AlertCircle className="w-12 h-12 text-error-500 mx-auto mb-4" />
            <p className="text-error-600 mb-4">{error}</p>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={onClose} className="flex-1">
                {t('feedback.close')}
              </Button>
              <Button variant="primary" onClick={handleSave} className="flex-1">
                {t('common.retry')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SaveOnlineModal;
