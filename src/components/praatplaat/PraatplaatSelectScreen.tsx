/**
 * PraatplaatSelectScreen - Leerling kiest positie op de praatplaat (#72)
 *
 * Flow: Leerling voert klascode in → actieve praatplaat gevonden → dit scherm.
 * De leerling klikt op een plek op de afbeelding om een positie te kiezen.
 * Na bevestiging gaat de leerling naar de kaart om samples te verzamelen.
 *
 * Positie wordt opgeslagen als genormaliseerde x,y (0-1) in appStore.
 */

import { Scene } from '../ui/Scene';
import { useState, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, MapPin, Check } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { useThemeStore } from '../../stores/themeStore';
import { getThemeSummary, DEFAULT_THEME_ID } from '../../data/themes';
import { Button } from '../ui/Button';
import { praatplaatToStoryboard } from '../../utils/praatplaatStoryboard';
import { usePhoneLayout } from '../../hooks/usePhoneLayout';
import { cn } from '../../utils/cn';

export function PraatplaatSelectScreen() {
  const { t } = useTranslation();
  const activePraatplaat = useAppStore((s) => s.activePraatplaat);
  const setPraatplaatPosition = useAppStore((s) => s.setPraatplaatPosition);
  const setActiveStoryboard = useAppStore((s) => s.setActiveStoryboard);
  const setComposeMode = useAppStore((s) => s.setComposeMode);
  const goToMap = useAppStore((s) => s.goToMap);
  const goToStart = useAppStore((s) => s.goToStart);
  const phone = usePhoneLayout();

  // Plek verzetten vanaf het podium: begin bij de huidige plek
  const [selectedPos, setSelectedPos] = useState<{ x: number; y: number } | null>(
    () => (useAppStore.getState().praatplaatReturnToStage ? useAppStore.getState().praatplaatPosition : null),
  );
  const imageRef = useRef<HTMLDivElement>(null);
  const [imageRatio, setImageRatio] = useState(16 / 9);

  // Verwerk klik op afbeelding
  const handleImageClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
      const el = imageRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      let clientX: number;
      let clientY: number;

      if ('touches' in e) {
        // Touch event
        const touch = e.touches[0];
        if (!touch) return;
        clientX = touch.clientX;
        clientY = touch.clientY;
      } else {
        // Mouse event
        clientX = e.clientX;
        clientY = e.clientY;
      }

      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;

      // Clamp to 0-1
      setSelectedPos({
        x: Math.max(0, Math.min(1, x)),
        y: Math.max(0, Math.min(1, y)),
      });
    },
    []
  );

  // Keyboard support: Enter/Space selecteert het midden van de afbeelding (UX-A11Y-1)
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        // Selecteer het midden als er nog geen positie is, anders bevestig de huidige
        if (!selectedPos) {
          setSelectedPos({ x: 0.5, y: 0.5 });
        }
      }
    },
    [selectedPos]
  );

  // Bevestig positie, stel storyboard in, en ga naar kaart
  const handleConfirm = useCallback(() => {
    if (!selectedPos || !activePraatplaat) return;
    setPraatplaatPosition(selectedPos);
    // Plek verzetten vanaf het podium: zelfde soundscape, terug naar het podium
    if (useAppStore.getState().praatplaatReturnToStage) {
      useAppStore.setState({ praatplaatReturnToStage: false });
      useAppStore.getState().goToStage();
      return;
    }
    // Herbevestig het thema-geluidenpalet van deze praatplaat (vangnet als de
    // leerling na een herlaad direct op dit scherm binnenkomt) — testronde 5 / D2.
    const ppThemeId = activePraatplaat.themeId;
    void useThemeStore.getState().setTheme(
      ppThemeId && getThemeSummary(ppThemeId) ? ppThemeId : DEFAULT_THEME_ID,
    );
    // Stel praatplaat in als storyboard zodat de afbeelding in de studio te zien is
    setActiveStoryboard(praatplaatToStoryboard(activePraatplaat));
    setComposeMode('image');
    goToMap();
  }, [selectedPos, activePraatplaat, setPraatplaatPosition, setActiveStoryboard, setComposeMode, goToMap]);

  function handleBack() {
    if (useAppStore.getState().praatplaatReturnToStage) {
      useAppStore.setState({ praatplaatReturnToStage: false });
      useAppStore.getState().goToStage();
    } else {
      goToStart();
    }
  }

  if (!activePraatplaat) {
    // Fallback — zou niet moeten voorkomen
    goToStart();
    return null;
  }

  // Plaat + gekozen plek, gedeeld door alle indelingen
  const imageAndMarker = (
    <>
      <img
        src={activePraatplaat.imageUrl}
        alt={activePraatplaat.name}
        onLoad={(e) => {
          const img = e.currentTarget;
          if (img.naturalWidth > 0 && img.naturalHeight > 0) setImageRatio(img.naturalWidth / img.naturalHeight);
        }}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        draggable={false}
      />

      {/* Geselecteerde positie marker */}
      {selectedPos && (
        <div
          className="absolute -translate-x-1/2 -translate-y-full pointer-events-none"
          style={{
            left: `${selectedPos.x * 100}%`,
            top: `${selectedPos.y * 100}%`,
          }}
        >
          {/* Pin */}
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-accent-500 border-3 border-white shadow-lg flex items-center justify-center animate-bounce">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            {/* Triangle pointer */}
            <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-accent-500 -mt-0.5" />
          </div>
        </div>
      )}
    </>
  );

  // --- Telefoon (mobiel voorstel 3): de plaat vult het scherm ---
  // Staand: één regel uitleg bovenin, vegen (Scene pan) of "Hele plaat"; "Ga
  // verder" verschijnt pas na een keuze, onderaan op duimhoogte. Liggend: plaat
  // links op volle hoogte, uitleg en knop in een smalle kolom rechts.
  // Alleen onClick (geen onTouchStart): een veeg mag geen plek kiezen. De klik
  // rekent t.o.v. het kader zelf, dus de 0-1-positie klopt ook als je hebt
  // geschoven of uitgezoomd.
  if (phone) {
    const isPortrait = phone === 'portrait';
    const confirmButton = selectedPos && (
      <Button
        variant="primary"
        size="lg"
        onClick={handleConfirm}
        className={cn('w-full shadow-xl', !isPortrait && '!text-base !px-3 !min-h-[48px]')}
      >
        <Check className="w-5 h-5 mr-2 shrink-0" />
        {t('praatplaat.select.confirm')}
      </Button>
    );
    const overlay = (
      <>
        <div className="absolute top-3 inset-x-3 z-20 flex items-center gap-2 pointer-events-none">
          <button
            type="button"
            onClick={handleBack}
            aria-label={t('common.back')}
            className="pointer-events-auto shrink-0 flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] px-3 rounded-xl bg-white text-text-main text-sm font-semibold shadow-lg active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden />
            {!isPortrait && <span>{t('common.back')}</span>}
          </button>
          {isPortrait && (
            <p className="min-w-0 truncate text-sm font-bold text-white bg-black/60 backdrop-blur-sm px-3 py-2 rounded-full">
              {t('mobile.praatplaat.instructionShort')}
            </p>
          )}
        </div>
        {isPortrait && confirmButton && (
          <div className="absolute inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30">
            {confirmButton}
          </div>
        )}
      </>
    );

    return (
      <div
        className={cn('relative h-dvh bg-brand-900 flex overflow-hidden', isPortrait ? 'flex-col' : 'flex-row')}
        // Staand: "Hele plaat" en de positiebalk schuiven boven "Ga verder"
        style={isPortrait && selectedPos ? ({ '--scene-controls-bottom': 'calc(max(1rem, env(safe-area-inset-bottom)) + 64px)' } as React.CSSProperties) : undefined}
      >
        <Scene
          pan
          panStart={0.5}
          ratio={imageRatio}
          overlay={overlay}
          frameRef={imageRef}
          frameClassName="cursor-crosshair select-none"
          frameProps={{
            onClick: handleImageClick,
            onKeyDown: handleKeyDown,
            role: 'button',
            tabIndex: 0,
            'aria-label': t('praatplaat.select.imageAria'),
          }}
        >
          {imageAndMarker}
        </Scene>

        {!isPortrait && (
          <div className="shrink-0 w-[150px] flex flex-col gap-3 py-3 pl-2 pr-[max(0.75rem,env(safe-area-inset-right))] min-h-0">
            <h1 className="text-base font-extrabold leading-tight text-text-inverse line-clamp-2">
              {activePraatplaat.name}
            </h1>
            <p className="text-sm leading-snug text-white/85">
              {t('praatplaat.select.instruction')}
            </p>
            {selectedPos && (
              <p className="text-xs leading-snug text-white/60">
                {t('mobile.praatplaat.chosen')}
              </p>
            )}
            <div className="mt-auto">{confirmButton}</div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="h-dvh bg-gradient-to-b from-brand-900 to-brand-800 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-black/20">
        <button
          onClick={handleBack}
          className="text-white/70 hover:text-white text-sm flex items-center gap-1 min-h-11 pr-3"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('common.back')}
        </button>
        <h1 className="text-white font-semibold text-sm sm:text-base truncate max-w-[60%] text-center">
          {activePraatplaat.name}
        </h1>
        <div className="w-16" /> {/* Spacer */}
      </header>

      {/* Instructie */}
      <div className="text-center px-4 py-3">
        <p className="text-white text-lg sm:text-2xl font-semibold">
          {selectedPos
            ? t('praatplaat.select.confirmHint')
            : t('praatplaat.select.instruction')
          }
        </p>
      </div>

      {/* Afbeelding met klik-handler */}
      {/* V2 Fase 1: de plaat past altijd in de ruimte tussen instructie en
          knop (Scene), en het kader heeft de verhouding van het BEELD ZELF.
          Daardoor wordt er nooit iets afgesneden en betekent een gekozen plek
          hetzelfde als in de presentatie (FittedImage, ook niet-afsnijdend). */}
      <Scene
        ratio={imageRatio}
        className="px-2 pb-2"
        frameRef={imageRef}
        frameClassName="rounded-xl shadow-2xl cursor-crosshair select-none"
        frameProps={{
          onClick: handleImageClick,
          onTouchStart: handleImageClick,
          onKeyDown: handleKeyDown,
          role: 'button',
          tabIndex: 0,
          autoFocus: true,
          'aria-label': t('praatplaat.select.imageAria'),
        }}
      >
          {imageAndMarker}
      </Scene>

      {/* Footer met bevestigknop */}
      <div className="shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:pb-6 flex justify-center">
        {selectedPos ? (
          <Button
            variant="primary"
            size="lg"
            onClick={handleConfirm}
            className="min-w-[200px]"
          >
            <Check className="w-5 h-5 mr-2" />
            {t('praatplaat.select.confirm')}
          </Button>
        ) : (
          <p className="text-white/40 text-sm">
            {t('praatplaat.select.tapHint')}
          </p>
        )}
      </div>
    </div>
  );
}

export default PraatplaatSelectScreen;
