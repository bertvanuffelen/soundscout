/**
 * LuisterspiegelStep — inhoud van de podiumstap "Luisterspiegel".
 *
 * Eén vraag die bij de les hoort (`mirror` in `src/opdrachten/<id>/opdracht.json`):
 *  1. eerst luisteren;
 *  2. de vraag, en één ding kiezen om te veranderen;
 *  3. terug uit de studio met een andere versie: opnieuw luisteren, de tweede
 *     vraag, en aan elkaar vertellen wat er veranderd is.
 * De leerling typt niets, de keuze blijft alleen in het geheugen van dit
 * tabblad en overslaan kan altijd.
 */

import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Check, ChevronRight, Headphones, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';
import { soundMap, type SoundMap } from '../../utils/luisterspiegel';
import { pickLang, type OpdrachtMirror } from '../../opdrachten';
import type { Sample, Track } from '../../types';

export type MirrorResult = 'done' | 'skipped';

export interface LuisterspiegelStepProps {
  mirror: OpdrachtMirror;
  tracks: Track[];
  /** Sample-lijst inclusief de virtuele sequence-samples (`withSequenceSamples`) */
  samples: Sample[];
  /** In deze stap naar deze versie geluisterd */
  heard: boolean;
  /** Wat de leerling gaat veranderen (index in `mirror.choices`) */
  choice: number | null;
  /** De soundscape is anders dan toen de leerling koos */
  changed: boolean;
  onListen: () => void;
  onChoose: (choice: number | null) => void;
  onBackToStudio: () => void;
  onContinue: (result: MirrorResult) => void;
  disabled?: boolean;
}

export function LuisterspiegelStep({
  mirror, tracks, samples, heard, choice, changed, onListen, onChoose, onBackToStudio, onContinue, disabled = false,
}: LuisterspiegelStepProps) {
  const { t, i18n } = useTranslation();
  const map = useMemo(() => soundMap(tracks, samples), [tracks, samples]);
  const isEmpty = map.blocks.length === 0;
  const secondVersion = choice !== null && changed;

  const skipButton = (
    <Button variant="secondary" onClick={() => onContinue('skipped')} className="w-full">
      {t('luisterspiegel.skip')}
      <ChevronRight className="w-4 h-4 ml-1" aria-hidden="true" />
    </Button>
  );
  const studioButton = (
    <Button variant="primary" onClick={onBackToStudio} disabled={disabled} className="w-full">
      <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
      {t('luisterspiegel.backToStudio')}
    </Button>
  );

  if (isEmpty) {
    return (
      <>
        <p className="text-sm text-text-muted">{t('luisterspiegel.empty')}</p>
        {studioButton}
        {skipButton}
      </>
    );
  }

  const chosen = choice === null ? undefined : mirror.choices[choice];
  const chosenLine = secondVersion && chosen && (
    <p className="rounded-xl bg-accent-50 px-3 py-2 text-sm text-text-main">
      {t('luisterspiegel.youChose')} <b>{pickLang(chosen, i18n.language)}</b>
    </p>
  );

  // Eerst luisteren. Wie zonder verandering uit de studio terugkomt, ziet de
  // vraag en zijn keuze meteen weer.
  if (!heard && (choice === null || secondVersion)) {
    return (
      <>
        {chosenLine}
        <p className="text-sm font-bold text-text-main">
          {secondVersion ? t('luisterspiegel.listenAgain') : t('luisterspiegel.listen')}
        </p>
        <Button variant="primary" onClick={onListen} className="w-full">
          <Headphones className="w-4 h-4 mr-2" aria-hidden="true" />
          {t('luisterspiegel.listenButton')}
        </Button>
        {skipButton}
      </>
    );
  }

  if (secondVersion) {
    return (
      <>
        {chosenLine}
        <SoundMapView map={map} />
        <p className="text-base font-bold text-text-main text-balance">{pickLang(mirror.after, i18n.language)}</p>
        <p className="text-sm text-text-main">{t('luisterspiegel.tell')}</p>
        <Button variant="primary" onClick={() => onContinue('done')} className="w-full">
          <Check className="w-4 h-4 mr-2" aria-hidden="true" />
          {t('luisterspiegel.finish')}
        </Button>
        <Button variant="secondary" onClick={() => onChoose(null)} className="w-full">
          <RefreshCw className="w-4 h-4 mr-2" aria-hidden="true" />
          {t('luisterspiegel.changeMore')}
        </Button>
      </>
    );
  }

  return (
    <>
      <SoundMapView map={map} />
      <p className="text-base font-bold text-text-main text-balance">{pickLang(mirror.question, i18n.language)}</p>
      <div role="group" aria-label={t('luisterspiegel.choose')} className="flex flex-col gap-1.5">
        <p className="text-sm text-text-muted">{t('luisterspiegel.choose')}</p>
        {mirror.choices.map((option, i) => (
          <button
            key={option.nl}
            type="button"
            aria-pressed={choice === i}
            onClick={() => onChoose(i)}
            className={cn(
              'flex items-center justify-between gap-2 min-h-11 rounded-xl border-2 px-3 py-2 text-left text-sm font-bold text-text-main transition-colors',
              choice === i ? 'border-accent-500 bg-accent-100' : 'border-border-subtle bg-white hover:bg-neutral-50',
            )}
          >
            {pickLang(option, i18n.language)}
            {choice === i && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
          </button>
        ))}
      </div>
      {choice !== null && studioButton}
      {skipButton}
    </>
  );
}

// --- Klankkaart: waar klinkt iets, waar niet ---

function SoundMapView({ map }: { map: SoundMap }) {
  const { t } = useTranslation();
  return (
    <div
      role="img"
      aria-label={t('luisterspiegel.mapLabel')}
      className="flex flex-col gap-0.5 rounded-xl border border-border-subtle bg-neutral-50 p-2.5"
    >
      {map.trackIndexes.map((trackIndex) => (
        <div key={trackIndex} className="relative h-3 rounded-sm bg-white">
          {map.blocks.filter((b) => b.trackIndex === trackIndex).map((block) => (
            <span
              key={block.clipId}
              className="absolute inset-y-0 rounded-sm"
              style={{
                left: `${(block.startBeat / map.totalBeats) * 100}%`,
                width: `max(3px, ${(block.lengthBeats / map.totalBeats) * 100}%)`,
                backgroundColor: block.color,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default LuisterspiegelStep;
