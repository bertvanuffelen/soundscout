/**
 * PhoneStudioLayout — de telefoonindeling van de studio (staand én liggend):
 * het deel bínnen de DndContext. StudioView houdt alle gedeelde staat en
 * handlers (afspelen, DnD, clip-bewerken, sequencer, geluidseffecten) en
 * rendert zelf de bovenbalk (PhoneStudioTopBar), de templatebanner, de
 * DragOverlay, de afspeelbalk (staand) en de vensters; dit bestand bepaalt de
 * opbouw daartussen plus de staat die alleen hier bestaat (geluidenla,
 * ingeklapte kolom/beeld, klaarzetten).
 *
 * Staand: beeld bovenaan (vol breed), tijdlijn, geluidenstrook of clip-
 * actiebalk, afspeelbalk op duimhoogte.
 * Liggend: één balk bovenin (incl. transport), zijkolom met beeld + geluiden
 * (of de clip-actiebalk), tijdlijn ernaast.
 */

import { useCallback, useState, type ComponentProps, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSelectionStore, type ArmedSound } from '../../../stores/selectionStore';
import type { PhoneLayout } from '../../../hooks/usePhoneLayout';
import { SampleLibrary } from '../SampleLibrary';
import { StorytellingPanel } from '../storytelling';
import type { ClipEditProps } from '../Timeline';
import { PhoneClipActionBar } from './PhoneClipActionBar';
import { PhoneSoundSheet, OpenSheetButton } from './PhoneSoundSheet';
import { useVerticalSwipe } from './useVerticalSwipe';
import { ArmedSoundHint } from './ArmedSoundHint';
import { StorytellingCollapseContext } from './storytellingCollapse';

type LibraryProps = Omit<ComponentProps<typeof SampleLibrary>, 'layout' | 'columns' | 'leading' | 'onArm' | 'armedKey'>
  & Required<Pick<ComponentProps<typeof SampleLibrary>, 'onCollectMore' | 'onAddSequence' | 'onAddEffectSound'>>;

export interface PhoneStudioLayoutProps {
  orientation: Exclude<PhoneLayout, null>;
  libraryProps: LibraryProps;
  clipEdit: ClipEditProps | null;
  bpm: number;
  onClearSelection: () => void;
  hasStorytelling: boolean;
  /** Tijdlijn of (met een open sequence) het sequencer-paneel */
  timeline: ReactNode;
}

// De tijdlijn (Timeline, role=region) vult op de telefoon de vrije hoogte:
// zonder max-hoogte en niet vast — via de ouder, zodat Timeline zelf
// ongewijzigd blijft (desktop onaangeroerd).

export function PhoneStudioLayout({
  orientation,
  libraryProps,
  clipEdit,
  bpm,
  onClearSelection,
  hasStorytelling,
  timeline,
}: PhoneStudioLayoutProps) {
  const { t } = useTranslation();
  const landscape = orientation === 'landscape';

  // --- Telefoon-staat: tik en zet neer, geluidenla, inklappen ---
  const armedKey = useSelectionStore((s) => s.armedSound?.key ?? null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [soundsCollapsed, setSoundsCollapsed] = useState(false);
  const [imageCollapsed, setImageCollapsed] = useState(false);
  const closeSheet = useCallback(() => setSheetOpen(false), []);
  const collapseImage = useCallback(() => setImageCollapsed(true), []);
  const swipeUpToSheet = useVerticalSwipe(() => setSheetOpen(true), 'up');
  // Een geluid aantikken zet het klaar (of weer weg) en sluit de la
  const handleArm = useCallback((sound: ArmedSound) => {
    useSelectionStore.getState().toggleArmedSound(sound);
    setSheetOpen(false);
  }, []);

  const phoneLibraryProps = { ...libraryProps, onArm: handleArm, armedKey };
  const armedHint = (
    <div className="absolute inset-x-0 bottom-2 z-30 flex justify-center pointer-events-none px-3">
      <ArmedSoundHint />
    </div>
  );
  const collapsedImage = (
    <button
      type="button"
      onClick={() => setImageCollapsed(false)}
      className="shrink-0 h-11 flex items-center gap-2 px-3 bg-brand-900 text-white border-b border-brand-800 text-sm font-semibold"
      data-testid="storytelling-expand"
    >
      <Image className="w-4 h-4 text-accent-400" aria-hidden="true" />
      <span className="flex-1 text-left truncate">{t('mobile.studio.expandImage')}</span>
      <ChevronDown className="w-5 h-5" aria-hidden="true" />
    </button>
  );

  if (landscape) {
    // Beeld bovenin de zijkolom; met een gekozen clip krijgt de actiebalk de hele kolom
    const showSide = !soundsCollapsed || !!clipEdit;
    return (
          <div className="flex-1 min-h-0 flex pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
            {showSide && (
              <div
                className={`shrink-0 flex flex-col min-h-0 bg-bg-surface ${hasStorytelling ? 'w-[300px]' : 'w-[180px]'}`}
                data-testid="phone-side-column"
              >
                {hasStorytelling && !clipEdit && (
                  <div className="shrink-0 h-[169px]">
                    <StorytellingPanel className="h-full" />
                  </div>
                )}
                {clipEdit ? (
                  <PhoneClipActionBar key={clipEdit.clip.id} clipEdit={clipEdit} bpm={bpm} orientation="landscape" onClose={onClearSelection} />
                ) : (
                  <SampleLibrary {...phoneLibraryProps} layout="column" columns={hasStorytelling ? 2 : 1} />
                )}
              </div>
            )}
            {!clipEdit && (
              <button
                type="button"
                onClick={() => setSoundsCollapsed((v) => !v)}
                aria-label={soundsCollapsed ? t('mobile.studio.expandSounds') : t('mobile.studio.collapseSounds')}
                title={soundsCollapsed ? t('mobile.studio.expandSounds') : t('mobile.studio.collapseSounds')}
                aria-expanded={!soundsCollapsed}
                data-testid="toggle-sound-column"
                className="relative shrink-0 w-6 flex items-center justify-center bg-bg-surface border-x border-border-subtle text-text-muted hover:bg-neutral-100 active:bg-neutral-200 after:absolute after:content-[''] after:inset-y-0 after:-inset-x-2.5"
              >
                {soundsCollapsed ? <ChevronRight className="w-4 h-4" aria-hidden="true" /> : <ChevronLeft className="w-4 h-4" aria-hidden="true" />}
              </button>
            )}
            <div className="relative flex-1 min-w-0 flex flex-col [&>[role=region]]:flex-1 [&>[role=region]]:min-h-0 [&>[role=region]]:max-h-none">
              {timeline}
              {armedHint}
            </div>
          </div>
    );
  }

  // Staand: beeld bovenaan (vol breed), tijdlijn, geluidenstrook of
  // clip-actiebalk (de afspeelbalk op duimhoogte rendert StudioView).
  return (
    <>
      {hasStorytelling && (imageCollapsed ? collapsedImage : (
        <div className="shrink-0 w-full aspect-video max-h-[34dvh]">
          <StorytellingCollapseContext.Provider value={collapseImage}>
            <StorytellingPanel className="h-full" />
          </StorytellingCollapseContext.Provider>
        </div>
      ))}
        <div className="relative flex-1 min-h-0 flex flex-col [&>[role=region]]:flex-1 [&>[role=region]]:min-h-0 [&>[role=region]]:max-h-none">
          {timeline}
          {!sheetOpen && armedHint}
          <PhoneSoundSheet open={sheetOpen} onClose={closeSheet}>
            <SampleLibrary
              {...phoneLibraryProps}
              layout="sheet"
              onCollectMore={() => { closeSheet(); libraryProps.onCollectMore(); }}
              onAddSequence={() => { closeSheet(); libraryProps.onAddSequence(); }}
              onAddEffectSound={() => { closeSheet(); libraryProps.onAddEffectSound(); }}
            />
          </PhoneSoundSheet>
        </div>
        {clipEdit ? (
          <PhoneClipActionBar key={clipEdit.clip.id} clipEdit={clipEdit} bpm={bpm} orientation="portrait" onClose={onClearSelection} />
        ) : !sheetOpen && (
          <div {...swipeUpToSheet} style={{ touchAction: 'pan-x' }}>
            <SampleLibrary {...phoneLibraryProps} layout="strip" leading={<OpenSheetButton onOpen={() => setSheetOpen(true)} />} />
          </div>
        )}
    </>
  );
}

export default PhoneStudioLayout;
