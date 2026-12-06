import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import type { Sample } from '../../types';
import { SampleIcon } from '../../utils/iconMap';
import { cn } from '../../utils/cn';

interface RecorderBarProps {
  slots: (Sample | null)[];
  onEject: (sampleId: string) => void;
  onPreview: (sampleId: string) => void;
  /**
   * Indeling (mobiel voorstel 1):
   * - 'bar' (standaard): de balk onder de plaat — tablet en desktop, ongewijzigd
   * - 'strip': staande telefoon — één dunne strook van zes vakjes onderaan
   * - 'column': liggende telefoon — 2×3 vakjes in de kolom rechts
   */
  variant?: 'bar' | 'strip' | 'column';
}

export function RecorderBar({ slots, onEject, onPreview, variant = 'bar' }: RecorderBarProps) {
  if (variant === 'bar') return <DesktopBar slots={slots} onEject={onEject} onPreview={onPreview} />;
  return <PhoneRecorder slots={slots} onEject={onEject} onPreview={onPreview} variant={variant} />;
}

// --- Telefoon: strook (staand) of kolom (liggend) ---
// Tik op een vol vakje = luisteren én het vakje kiezen; dan verschijnt een
// duidelijke "Verwijder"-knop (≥ 44px). Zo past het in 52px-vakjes zonder
// piepkleine knopjes.

function PhoneRecorder({
  slots, onEject, onPreview, variant,
}: Required<Pick<RecorderBarProps, 'slots' | 'onEject' | 'onPreview'>> & { variant: 'strip' | 'column' }) {
  const { t } = useTranslation();
  const count = slots.filter((s) => s !== null).length;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedIndex = selectedId ? slots.findIndex((s) => s?.id === selectedId) : -1;
  const selected = selectedIndex >= 0 ? slots[selectedIndex] : null;

  // Keuze vervalt vanzelf na een paar tellen
  useEffect(() => {
    if (!selectedId) return;
    const id = window.setTimeout(() => setSelectedId(null), 4000);
    return () => window.clearTimeout(id);
  }, [selectedId]);

  const handleSlot = (slot: Sample) => {
    onPreview(slot.id);
    setSelectedId((cur) => (cur === slot.id ? null : slot.id));
  };

  const handleEject = (slot: Sample) => {
    onEject(slot.id);
    setSelectedId(null);
  };

  const isStrip = variant === 'strip';
  const countLabel = t('mobile.location.recorderCount', { count, total: slots.length });

  const ejectButton = selected && (
    <button
      type="button"
      onClick={() => handleEject(selected)}
      data-recorder-eject
      className={cn(
        'flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-full',
        'bg-error-600 text-white text-sm font-bold shadow-lg active:scale-95 transition-transform',
      )}
    >
      <X className="w-4 h-4 shrink-0" aria-hidden />
      <span className="truncate">{t('mobile.location.ejectSample', { name: t(selected.name) })}</span>
    </button>
  );

  const slotEls = slots.map((slot, i) => (
    <div
      key={i}
      data-recorder-slot={i}
      data-empty={slot ? 'false' : 'true'}
      className={isStrip ? 'w-[52px] h-[52px] shrink-0' : 'w-full aspect-square'}
    >
      {slot ? (
        <button
          type="button"
          onClick={() => handleSlot(slot)}
          aria-label={`${t(slot.name)} — ${t('recorder.preview')}`}
          aria-pressed={selectedId === slot.id}
          className={cn(
            'animate-slot-pop w-full h-full flex flex-col items-center justify-center gap-0.5 rounded-xl p-0.5',
            'bg-bg-surface transition-transform active:scale-95',
            selectedId === slot.id && 'ring-2 ring-error-500 ring-offset-1 ring-offset-brand-900',
          )}
          style={{ borderColor: slot.color, borderWidth: '2px', borderStyle: 'solid' }}
        >
          <SampleIcon name={slot.icon} size={18} className="text-text-main shrink-0" />
          <span className="text-xs font-semibold text-text-main truncate w-full text-center leading-tight">
            {t(slot.name)}
          </span>
        </button>
      ) : (
        <div
          className={cn(
            'w-full h-full rounded-xl border-2 border-dashed',
            isStrip ? 'border-neutral-300' : 'border-white/30',
          )}
          aria-label={t('recorder.empty')}
        />
      )}
    </div>
  ));

  if (isStrip) {
    return (
      <div
        className="relative shrink-0 bg-bg-surface border-t border-border-subtle px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
        data-recorder="strip"
        role="group"
        aria-label={countLabel}
      >
        {/* Teller zweeft rechts boven de strook, op de plaat */}
        <div className="pointer-events-none absolute right-2 bottom-full mb-2 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white">
          {countLabel}
        </div>
        {selected && (
          <div
            className="absolute bottom-full mb-2 z-40 max-w-[calc(100%-1rem)]"
            style={{
              // Boven het gekozen vakje, maar binnen het scherm
              left: `clamp(0.5rem, calc(${((selectedIndex + 0.5) / slots.length) * 100}% - 5.5rem), calc(100% - 11.5rem))`,
            }}
          >
            {ejectButton}
          </div>
        )}
        <div className="flex justify-between gap-1">{slotEls}</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 min-h-0" data-recorder="column" role="group" aria-label={countLabel}>
      <div className="flex items-center justify-between px-0.5">
        <h3 className="text-sm font-bold text-text-inverse">{t('recorder.title')}</h3>
        <span className="text-xs font-semibold text-white/70">{count}/{slots.length}</span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">{slotEls}</div>
      {selected ? (
        ejectButton
      ) : (
        <p className="text-xs leading-snug text-white/60 px-0.5">
          {count > 0 ? t('mobile.location.slotHint') : t('mobile.location.tapHint')}
        </p>
      )}
    </div>
  );
}

// --- Tablet en desktop: ongewijzigd ---

function DesktopBar({ slots, onEject, onPreview }: Required<Pick<RecorderBarProps, 'slots' | 'onEject' | 'onPreview'>>) {
  const { t } = useTranslation();
  const count = slots.filter((s) => s !== null).length;

  return (
    // In de flow (niet absolute): de balk reserveert zijn eigen ruimte onder
    // de plaat, zodat de plaat er nooit achter kan schuiven (testronde 1)
    <div className="shrink-0 md:mx-2 md:mb-2 bg-bg-surface/95 backdrop-blur-sm border-t border-border-subtle md:border md:rounded-2xl md:shadow-lg px-2 sm:px-4 py-2 sm:py-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
        <h3 className="text-xs sm:text-sm font-bold text-text-main">{t('recorder.title')}</h3>
        <span className="text-[10px] sm:text-xs font-semibold text-text-muted bg-neutral-100 px-1.5 sm:px-2 py-0.5 rounded-full">
          {count}/{slots.length}
        </span>
      </div>

      <div className="flex gap-1.5 sm:gap-2 overflow-x-auto">
        {/* Leeg en gevuld vak zijn even hoog: anders groeit de balk bij het eerste geluid en verspringt de hele locatie (stagingtest 16-11). */}
        {slots.map((slot, i) => (
          <div key={i} className="flex-1 min-w-[48px] sm:min-w-[56px]" data-recorder-slot={i} data-empty={slot ? 'false' : 'true'}>
            {slot ? (
              <div
                className="animate-slot-pop flex flex-col items-center justify-center gap-0.5 sm:gap-1 rounded-xl p-1.5 sm:p-2 min-h-[72px] sm:min-h-[88px] transition-colors duration-150 cursor-pointer hover:bg-neutral-50 active:bg-neutral-100"
                style={{
                  backgroundColor: `${slot.color}15`,
                  borderColor: slot.color,
                  borderWidth: '2px',
                  borderStyle: 'solid',
                }}
                onClick={() => onPreview(slot.id)}
              >
                <SampleIcon name={slot.icon} size={18} className="text-text-main sm:w-[22px] sm:h-[22px]" />
                <span className="text-[9px] sm:text-[10px] font-medium text-text-muted truncate w-full text-center leading-tight">
                  {t(slot.name)}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEject(slot.id);
                  }}
                  className="text-[10px] sm:text-xs text-error-400 hover:text-error-600 active:text-error-600 font-semibold cursor-pointer transition-colors px-2 sm:px-3 py-1 sm:py-1.5 -mb-0.5 sm:-mb-1 rounded-md hover:bg-error-50 active:bg-error-100"
                  title={t('recorder.eject')}
                >
                  {t('recorder.eject')}
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl p-1.5 sm:p-2 border-2 border-dashed border-neutral-300 min-h-[72px] sm:min-h-[88px]">
                <span className="text-neutral-300 text-[10px] sm:text-xs">{t('recorder.empty')}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
