/**
 * ShareNamesToggle - Namen van leerlingen in een gedeelde link (migratie 054)
 *
 * Standaard uit; de docent kiest per link. Gebruikt bij het klasalbum en de
 * luisterpagina van een praatplaat. De keuze wordt meteen opgeslagen.
 */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { updateShareNames, type ShareNamesTable } from '../../lib/shareNames';
import { cn } from '../../utils/cn';

interface ShareNamesToggleProps {
  table: ShareNamesTable;
  id: string;
  /** null = de database kent de keuze nog niet (vóór 054): namen staan er altijd bij */
  value: boolean | null;
  onChange: (value: boolean) => void;
}

export function ShareNamesToggle({ table, id, value, onChange }: ShareNamesToggleProps) {
  const { t } = useTranslation();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleToggle = async () => {
    setSaving(true);
    setError(null);
    try {
      onChange(await updateShareNames(table, id, !value));
    } catch (err) {
      setError(err instanceof Error ? err.message : t('album.namesError'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="border border-border-subtle rounded-xl px-3 py-2 mb-4">
      {value === null ? (
        <p className="text-text-muted text-sm leading-relaxed">{t('album.namesAlwaysOn')}</p>
      ) : (
        <>
          <div className="flex items-center justify-between gap-3">
            <span id={`share-names-${id}`} className="text-sm font-semibold text-text-main">
              {t('album.namesLabel')}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={value}
              aria-labelledby={`share-names-${id}`}
              disabled={saving}
              onClick={() => void handleToggle()}
              className="inline-flex items-center min-h-[44px] shrink-0 disabled:opacity-60"
            >
              <span
                className={cn('relative inline-block w-11 h-6 rounded-full transition-colors', value ? 'bg-accent-500' : 'bg-neutral-300')}
                aria-hidden="true"
              >
                <span className={cn('absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all', value ? 'left-[22px]' : 'left-0.5')} />
              </span>
            </button>
          </div>
          <p className="text-text-muted text-xs leading-relaxed" aria-live="polite">
            {value ? t('album.namesOnHint') : t('album.namesOffHint')}
          </p>
        </>
      )}
      {error && <p role="alert" className="text-error-700 text-xs mt-1">{error}</p>}
    </div>
  );
}

export default ShareNamesToggle;
