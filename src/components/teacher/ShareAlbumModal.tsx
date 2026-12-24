/**
 * ShareAlbumModal - Klas-album delen (R4, migratie 031)
 *
 * Genereert (of verlengt) de album-deelcode voor één klas-opdracht en
 * toont de luisterlink + QR. Wie de link opent ziet alle ingeleverde
 * composities van de opdracht in het presentatiescherm. Zonder namen van
 * leerlingen, tenzij de docent die hier aanzet (migratie 054).
 */

import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Copy, Check, QrCode, Loader2 } from 'lucide-react';
import QRCode from 'qrcode';
import { fetchAlbumShowNames, shareClassAlbum, updateAlbumShowNames } from '../../lib/albums';
import { cn } from '../../utils/cn';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { PhoneModalOptions } from '../ui/ModalPhone';
import { usePhoneLayout } from '../../hooks/usePhoneLayout';
import { logger } from '../../utils/logger';
import { copyToClipboard } from '../../utils/copyToClipboard';
import { buildAlbumLink } from '../../utils/entryLinks';

interface ShareAlbumModalProps {
  isOpen: boolean;
  onClose: () => void;
  assignmentId: string;
  assignmentName: string;
  /** Aantal formeel ingeleverde composities bij deze opdracht. Bij 0 wordt er
   *  géén deelcode aangemaakt: een leeg album delen heeft geen zin (B1). */
  submittedCount: number;
}

export function ShareAlbumModal({ isOpen, onClose, assignmentId, assignmentName, submittedCount }: ShareAlbumModalProps) {
  const { t } = useTranslation();
  const phone = usePhoneLayout();
  const [shareCode, setShareCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** Namen in het album: null = de database kent de keuze nog niet (vóór 054) */
  const [showNames, setShowNames] = useState<boolean | null>(null);
  const [savingNames, setSavingNames] = useState(false);
  const [namesError, setNamesError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  // Code genereren/verlengen bij openen. State-updates één tick uitstellen
  // (react-hooks/set-state-in-effect), zelfde patroon als elders.
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      if (cancelled) return;
      if (!isOpen) {
        setShareCode(null);
        setError(null);
        setShowNames(null);
        setNamesError(null);
        setCopied(false);
        setShowQr(false);
        setQrDataUrl(null);
        return;
      }
      // Leeg album: niets delen, alleen uitleggen waarom (B1)
      if (submittedCount === 0) return;
      setLoading(true);
      shareClassAlbum(assignmentId)
        .then(async (code) => {
          // De link pas tonen als vaststaat of er namen bij staan
          const names = await fetchAlbumShowNames(assignmentId);
          if (cancelled) return;
          setShowNames(names);
          setShareCode(code);
        })
        .catch((err) => {
          logger.error('Album delen mislukt:', err);
          if (!cancelled) setError(err instanceof Error ? err.message : t('album.shareError'));
        })
        .finally(() => { if (!cancelled) setLoading(false); });
    }, 0);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [isOpen, assignmentId, submittedCount, t]);

  const shareUrl = shareCode
    ? buildAlbumLink(shareCode)
    : null;

  useEffect(() => {
    if (!showQr || !shareUrl) return;
    QRCode.toDataURL(shareUrl, { width: 280, margin: 2 })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(null));
  }, [showQr, shareUrl]);

  const handleToggleNames = async () => {
    setSavingNames(true);
    setNamesError(null);
    try {
      setShowNames(await updateAlbumShowNames(assignmentId, !showNames));
    } catch (err) {
      setNamesError(err instanceof Error ? err.message : t('album.namesError'));
    } finally {
      setSavingNames(false);
    }
  };

  const handleCopy = useCallback(async () => {
    if (!shareUrl) return;
    if (await copyToClipboard(shareUrl)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [shareUrl]);

  return (
    // Telefoon: "Sluiten" als vaste voet en liggend breder (voorstel 11)
    <PhoneModalOptions
      className="landscape-phone:max-w-2xl"
      footer={(
        <Button variant="primary" onClick={onClose} className="w-full">
          {t('common.close')}
        </Button>
      )}
    >
    <Modal isOpen={isOpen} onClose={onClose} title={t('album.shareTitle')} size="sm">
      {submittedCount === 0 ? (
        <div className="bg-warning-50 border border-warning-500 rounded-xl px-4 py-3 mb-2">
          <p className="text-text-main text-sm font-bold mb-1">{t('album.noSubmissions')}</p>
          <p className="text-text-muted text-sm leading-relaxed">{t('album.shareEmptyHint')}</p>
        </div>
      ) : (
        <>
        <p className="text-text-muted text-sm mb-4 leading-relaxed">
          {t('album.shareDescription', { name: assignmentName })}
        </p>

        {loading && (
          <div className="text-center py-6">
            <Loader2 className="w-8 h-8 text-accent-500 animate-spin mx-auto" />
          </div>
        )}

        {error && (
          <p role="alert" className="bg-error-50 border border-error-200 text-error-700 px-3 py-2 rounded-lg mb-4 text-sm">
            {error}
          </p>
        )}

        {shareUrl && shareCode && (
          <>
            {/* Namen van leerlingen (054): standaard uit, de docent kiest */}
            <div className="border border-border-subtle rounded-xl px-3 py-2 mb-4">
              {showNames === null ? (
                <p className="text-text-muted text-sm leading-relaxed">{t('album.namesAlwaysOn')}</p>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <span id={`album-names-${assignmentId}`} className="text-sm font-semibold text-text-main">
                      {t('album.namesLabel')}
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={showNames}
                      aria-labelledby={`album-names-${assignmentId}`}
                      disabled={savingNames}
                      onClick={() => void handleToggleNames()}
                      className="inline-flex items-center min-h-[44px] shrink-0 disabled:opacity-60"
                    >
                      <span
                        className={cn('relative inline-block w-11 h-6 rounded-full transition-colors', showNames ? 'bg-accent-500' : 'bg-neutral-300')}
                        aria-hidden="true"
                      >
                        <span className={cn('absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all', showNames ? 'left-[22px]' : 'left-0.5')} />
                      </span>
                    </button>
                  </div>
                  <p className="text-text-muted text-xs leading-relaxed" aria-live="polite">
                    {showNames ? t('album.namesOnHint') : t('album.namesOffHint')}
                  </p>
                </>
              )}
              {namesError && <p role="alert" className="text-error-700 text-xs mt-1">{namesError}</p>}
            </div>

            {/* Liggende telefoon: code en link links, QR-code rechts (voorstel 11) */}
            <div className="landscape-phone:grid landscape-phone:grid-cols-2 landscape-phone:gap-x-6 landscape-phone:items-start">
            <div>
            {/* Code groot en prominent (I2, wens Bert 19-7) — zelfde stijl als de
                klascode in ClassDetail; intypbaar via "Ik heb een code". */}
            <div className="flex justify-center mb-3">
              <span className="inline-flex items-center bg-accent-100 text-accent-800 px-5 py-2.5 rounded-xl font-mono font-extrabold text-2xl sm:text-3xl tracking-widest">
                {shareCode}
              </span>
            </div>
            <button
              onClick={handleCopy}
              className="w-full flex items-center justify-between gap-2 bg-accent-50 border border-accent-200 rounded-xl px-3 py-2.5 mb-2 hover:bg-accent-100 transition-colors"
              title={t('album.copyLink')}
            >
              <span className="font-mono text-sm text-accent-800 truncate">{shareUrl}</span>
              {copied ? <Check className="w-4 h-4 text-success-600 shrink-0" /> : <Copy className="w-4 h-4 text-accent-600 shrink-0" />}
            </button>
            <p className="text-text-muted text-xs mb-4 text-center">
              {t('album.validity')}
            </p>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowQr((v) => !v)}
              className="w-full inline-flex items-center justify-center gap-1.5 mb-2"
            >
              <QrCode className="w-4 h-4" />
              {showQr ? t('album.hideQr') : t('album.showQr')}
            </Button>
            </div>
            {showQr && qrDataUrl && (
              <div className="flex justify-center mb-2">
                <img src={qrDataUrl} alt={t('album.qrAlt')} className="rounded-xl border border-border-subtle landscape-phone:max-h-[calc(100dvh-13rem)] landscape-phone:w-auto" />
              </div>
            )}
            </div>
          </>
        )}
        </>
      )}

      {!phone && (
      <Button variant="primary" onClick={onClose} className="w-full mt-2">
        {t('common.close')}
      </Button>
      )}
    </Modal>
    </PhoneModalOptions>
  );
}

export default ShareAlbumModal;
