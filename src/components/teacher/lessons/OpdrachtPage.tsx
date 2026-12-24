/**
 * OpdrachtPage — pagina van één compositieopdracht, met vier tabs: Over de les,
 * Vooraf, Maken en Nabespreken. De docent kiest hier het thema en de werkwijze
 * (met één advies); titel, beeld, geluiden en leerlingkaart gaan mee.
 * De inhoud komt uit src/opdrachten/<id>/.
 */

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Clock, Loader2, Play, Users } from 'lucide-react';
import type { TeacherClass } from '../../../hooks/useClasses';
import { getThemeSummary, isThemeVisible, loadTheme } from '../../../data/themes';
import {
  loadOpdrachtLes, opdrachtCard, opdrachtTitle, opdrachtWays, pickLang,
  type Opdracht, type OpdrachtChoice, type OpdrachtLes, type OpdrachtTheme,
} from '../../../opdrachten';
import { Button } from '../../ui/Button';
import { TeacherPageHeader } from '../common';
import { TYPE_META } from '../assignmentTypeMeta';
import { ThemeSeasonBadge } from '../ThemeSeasonBadge';
import { StudentPreview } from '../wizard/StudentPreview';
import { cn } from '../../../utils/cn';
import { logger } from '../../../utils/logger';
import { SetUpForClass, type ClassTarget } from './SetUpForClass';
import { Dots, Fold, Panel, Steps, Tag } from './LessonBits';

type Tab = 'about' | 'before' | 'make' | 'review';

interface OpdrachtPageProps extends ClassTarget {
  opdracht: Opdracht;
  choice: OpdrachtChoice;
  onChoice: (choice: OpdrachtChoice) => void;
  onBack: () => void;
  onContinue: (classData: TeacherClass, fast: boolean) => void;
}

function locationOf(theme: OpdrachtTheme) {
  return getThemeSummary(theme.themeId)?.locations.find((loc) => loc.id === theme.locationId);
}

export function OpdrachtPage({ opdracht, choice, onChoice, onBack, classes, onCreateClass, onContinue }: OpdrachtPageProps) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [tab, setTab] = useState<Tab>('about');
  const [settingUp, setSettingUp] = useState(false);
  const [loaded, setLoaded] = useState<{ key: string; les: OpdrachtLes | null } | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const lesKey = `${opdracht.id}:${lang}:${attempt}`;
  useEffect(() => {
    let cancelled = false;
    loadOpdrachtLes(opdracht.id, lang)
      .then((les) => { if (!cancelled) setLoaded({ key: lesKey, les }); })
      .catch((err) => {
        logger.error('Lestekst laden mislukt:', err);
        if (!cancelled) setLoaded({ key: lesKey, les: null });
      });
    return () => { cancelled = true; };
  }, [opdracht.id, lang, lesKey]);
  // De vorige taal blijft staan tot de nieuwe er is
  const les = loaded?.les ?? null;
  const failed = loaded?.key === lesKey && !les;

  const theme = opdracht.themes.find((th) => th.themeId === choice.themeId) ?? opdracht.themes[0];
  const themeName = t(getThemeSummary(theme.themeId)?.name ?? '');
  const ways = opdrachtWays(opdracht, theme);
  const title = opdrachtTitle(opdracht, theme, choice.way, lang);
  const card = opdrachtCard(opdracht, theme, choice.way, lang);
  const image = theme.images?.[0].url ?? locationOf(theme)?.backgroundImage ?? null;

  const pickTheme = (next: OpdrachtTheme) => {
    // Een template hoort bij één thema: bestaat hij daar niet, dan het advies
    const available = opdrachtWays(opdracht, next);
    onChoice({ ...choice, themeId: next.themeId, way: available.includes(choice.way) ? choice.way : available[0] });
  };

  const setUpButton = (className: string) => (
    <Button variant="primary" onClick={() => setSettingUp(true)} className={cn('items-center gap-1.5 rounded-full', className)}>
      <Play className="w-4 h-4" aria-hidden="true" />{t('lessonCards.activate')}
    </Button>
  );
  const minutes = (count: number) => t('lessonIdeas.minutes', { count });

  return (
    <div className="min-h-dvh bg-bg-app pb-28 sm:pb-10">
      <TeacherPageHeader title={title} onBack={onBack} backLabel={t('lessonCards.tabTitle')} />
      <main className="max-w-4xl mx-auto px-4 py-6">
        <section className="rounded-2xl bg-bg-surface border border-border-subtle overflow-hidden grid sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] mb-5">
          {image && <img src={image} alt="" className="w-full h-44 sm:h-full object-cover" />}
          <div className="p-4 sm:p-6">
            <p className="text-xl sm:text-2xl font-extrabold tracking-tight text-text-main leading-snug">{pickLang(opdracht.idea, lang)}</p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {opdracht.groups.map((group) => <Tag key={group}>{t(`lessonCards.levels.${group}`)}</Tag>)}
              <Tag>{t(`lessonIdeas.angles.${opdracht.angle}`)}</Tag>
              <Tag><Clock className="w-3.5 h-3.5" aria-hidden="true" />{minutes(opdracht.minutes)}</Tag>
              {les && <Tag><Users className="w-3.5 h-3.5" aria-hidden="true" />{les.grouping}</Tag>}
            </div>
            {setUpButton('hidden sm:inline-flex mt-5')}
          </div>
        </section>

        <div role="tablist" className="grid grid-cols-[1fr_.9fr_.9fr_1.25fr] sm:grid-cols-4 gap-0.5 bg-bg-surface border border-border-subtle rounded-2xl p-1 sm:p-1.5 mb-5">
          {([['about', null], ['before', les?.before.minutes], ['make', les?.make.minutes], ['review', les?.review.minutes]] as const).map(([id, count]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={cn(
                'rounded-xl px-0.5 py-2 text-center min-h-[52px] leading-tight',
                tab === id ? 'bg-brand-900 text-white' : 'text-text-muted hover:text-text-main',
              )}
            >
              <span className="block font-extrabold text-[13px] sm:text-base">{t(`lessonIdeas.tabs.${id}`)}</span>
              {count && <span className={cn('block text-xs', tab === id && 'text-brand-300')}>{t('lessonIdeas.minutesShort', { count })}</span>}
            </button>
          ))}
        </div>

        {!les && (
          <div className="py-12 text-center text-text-muted">
            {failed ? (
              <>
                <p className="mb-4">{t('lessonIdeas.loadError')}</p>
                <Button variant="secondary" onClick={() => setAttempt((n) => n + 1)}>{t('common.retry')}</Button>
              </>
            ) : <Loader2 className="w-8 h-8 text-accent-500 animate-spin mx-auto" aria-label={t('common.loading')} />}
          </div>
        )}

        {les && (
          <div className="space-y-5">
            {tab === 'about' && (
              <>
                <section className="rounded-2xl bg-bg-surface border border-border-subtle p-4 sm:p-6">
                  <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_210px]">
                    <div>
                      <h2 className="text-lg font-extrabold text-text-main mb-2">{t('lessonIdeas.chooseTheme')}</h2>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {opdracht.themes.filter((th) => isThemeVisible(th.themeId)).map((th) => {
                          const selected = th.themeId === theme.themeId;
                          const location = locationOf(th);
                          return (
                            <button
                              key={th.themeId}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => pickTheme(th)}
                              className={cn(
                                'text-left rounded-xl border-2 overflow-hidden',
                                selected ? 'border-accent-400 bg-accent-50' : 'border-border-subtle bg-bg-surface hover:border-accent-300',
                              )}
                            >
                              <img src={th.images?.[0].url ?? location?.backgroundImage} alt="" className="w-full aspect-video object-cover" />
                              <span className="block px-2 py-1.5">
                                <span className="block font-extrabold text-sm text-text-main">{t(getThemeSummary(th.themeId)?.name ?? '')}</span>
                                <span className="block text-xs text-text-muted">{location && t(location.name)}</span>
                                <ThemeSeasonBadge themeId={th.themeId} />
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <h2 className="text-lg font-extrabold text-text-main mt-6 mb-2">{t('lessonIdeas.chooseWay')}</h2>
                      <div className="grid gap-2">
                        {ways.map((way) => {
                          const meta = TYPE_META[way];
                          const selected = way === choice.way;
                          return (
                            <button
                              key={way}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => onChoice({ ...choice, way })}
                              className={cn(
                                'text-left rounded-xl border-2 px-3 py-2.5 flex gap-3',
                                meta.tone.bg,
                                selected ? meta.tone.selected : cn(meta.tone.border, meta.tone.hoverBorder),
                              )}
                            >
                              <meta.Icon className={cn('w-5 h-5 shrink-0 mt-0.5', meta.tone.icon)} aria-hidden="true" />
                              <span className="min-w-0">
                                <span className="font-extrabold text-text-main">{t(meta.labelKey)}</span>{' '}
                                {way === opdracht.advice && (
                                  <span className={cn('ml-1 rounded-full px-2 py-0.5 text-xs font-bold', meta.badge)}>{t('lessonIdeas.advice')}</span>
                                )}
                                <span className="block text-sm text-text-muted">{les.ways[way]?.when}</span>
                                {selected && <span className="block text-sm text-text-main mt-1">{les.ways[way]?.how}</span>}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex justify-center md:block">
                      <StudentPreview
                        title={title}
                        imageUrl={image}
                        type={choice.way}
                        cardTitle={card.title}
                        bullets={card.bullets}
                        durationLabel={pickLang(opdracht.duration, lang)}
                      />
                    </div>
                  </div>
                </section>

                <div className="grid gap-5 md:grid-cols-2">
                  <Panel title={t('lessonIdeas.goals')}><Dots items={les.goals} /></Panel>
                  <Panel title={t('lessonIdeas.subject')}>
                    <p className="text-text-main">{les.subject.text}</p>
                    <h3 className="mt-3 text-sm font-bold text-text-main">{t('lessonIdeas.words')}</h3>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">{les.subject.words.map((w) => <Tag key={w}>{w}</Tag>)}</div>
                    <p className="mt-3 text-sm text-text-muted">{les.subject.background}</p>
                  </Panel>
                </div>

                <Panel title={t('lessonIdeas.story')}><p className="text-text-main">{les.story}</p></Panel>

                <Panel title={t('lessonIdeas.settings')}>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h3 className="font-bold text-text-main mb-2">{t('lessonIdeas.automatic')}</h3>
                      <ul className="space-y-2">
                        {[
                          t('lessonIdeas.auto.way'),
                          t('lessonIdeas.auto.sounds', { theme: themeName }),
                          t('lessonIdeas.auto.card'),
                          t('lessonIdeas.auto.duration', { duration: pickLang(opdracht.duration, lang) }),
                          t('lessonIdeas.auto.peer'),
                        ].map((item) => (
                          <li key={item} className="flex gap-2 text-text-main">
                            <Check className="w-5 h-5 text-success-600 shrink-0" aria-hidden="true" />{item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-bold text-text-main mb-2">{t('lessonIdeas.youDo')}</h3>
                      <ul className="space-y-2.5">
                        {les.teacherDoes.map((item) => (
                          <li key={item.when}>
                            <span className="block text-sm font-bold text-text-muted">{item.when}</span>
                            <span className="text-text-main">{item.what}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Panel>

                <Background les={les} />
              </>
            )}

            {tab === 'before' && (
              <>
                <Panel title={les.before.title}><Steps items={les.before.steps} /></Panel>
                <Panel title={t('lessonIdeas.then')}>
                  <p className="text-text-main mb-4">{t('lessonIdeas.thenCode')}</p>
                  {setUpButton('inline-flex')}
                </Panel>
              </>
            )}

            {tab === 'make' && (
              <>
                <Panel title={t('lessonIdeas.lessonPlan')}>
                  <ol className="divide-y divide-border-subtle -my-3">
                    {les.make.phases.map((phase) => (
                      <li key={phase.name} className="py-3 grid gap-x-5 gap-y-1 sm:grid-cols-[110px_minmax(0,1fr)_minmax(0,1fr)]">
                        <span>
                          <b className="text-text-main">{phase.name}</b>{' '}
                          <span className="sm:block text-sm text-text-muted">{minutes(phase.minutes)}</span>
                        </span>
                        <span className="text-text-main">
                          <span className="block text-sm font-bold text-text-muted">{t('lessonIdeas.pupils')}</span>{phase.pupils}
                        </span>
                        <span className="text-text-main">
                          <span className="block text-sm font-bold text-text-muted">{t('lessonIdeas.you')}</span>{phase.teacher}
                        </span>
                      </li>
                    ))}
                  </ol>
                </Panel>
                {Object.keys(theme.sounds).length > 0 && (
                  <Panel title={t('lessonIdeas.soundsIn', { theme: themeName })}>
                    <ThemeSounds theme={theme} groups={les.make.sounds} />
                    {les.make.soundsNote && <p className="mt-3 text-sm text-text-muted">{les.make.soundsNote}</p>}
                  </Panel>
                )}
                {opdracht.example && les.example && (
                  <Fold title={t('lessonIdeas.example')}>
                    <p className="text-sm text-text-muted mt-2">{t('lessonIdeas.exampleHint')}</p>
                    <ExampleTimeline example={opdracht.example} text={les.example} />
                  </Fold>
                )}
                <div className="grid gap-5 md:grid-cols-2">
                  <Panel title={t('lessonIdeas.easier')}><p className="text-text-main">{les.make.easier}</p></Panel>
                  <Panel title={t('lessonIdeas.harder')}><p className="text-text-main">{les.make.harder}</p></Panel>
                </div>
              </>
            )}

            {tab === 'review' && (
              <>
                <Panel title={t('lessonIdeas.listenTogether')}><Steps items={les.review.steps} /></Panel>
                <Panel title={t('lessonIdeas.rubric')}>
                  <p className="text-sm text-text-muted -mt-2 mb-3">{t('lessonIdeas.rubricHint')}</p>
                  <div className="space-y-4">
                    {les.review.rubric.map((row) => (
                      <div key={row.name}>
                        <h3 className="font-bold text-text-main">{row.name}</h3>
                        <div className="grid sm:grid-cols-3 gap-2 mt-1.5">
                          {row.levels.map((level, i) => (
                            <p key={level} className="rounded-xl bg-bg-app border border-border-subtle p-3 text-sm text-text-main">
                              <span className="block font-bold text-text-muted">{t(`common.starLevels.${i + 1}`)}</span>{level}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </Panel>
              </>
            )}
          </div>
        )}
      </main>

      {/* Telefoon: vaste knop onderaan */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-bg-app/95 backdrop-blur border-t border-border-subtle px-4 py-3">
        {setUpButton('flex w-full justify-center min-h-[52px]')}
      </div>

      {settingUp && (
        <SetUpForClass
          title={title}
          themeId={theme.themeId}
          classes={classes}
          onCreateClass={onCreateClass}
          onClose={() => setSettingUp(false)}
          onContinue={onContinue}
        />
      )}
    </div>
  );
}

/** Geluiden per groep, met de namen uit het thema zelf. */
function ThemeSounds({ theme, groups }: { theme: OpdrachtTheme; groups: Record<string, string> }) {
  const { t } = useTranslation();
  const [names, setNames] = useState<{ themeId: string; byId: Map<string, string> } | null>(null);
  useEffect(() => {
    let cancelled = false;
    void loadTheme(theme.themeId).then((config) => {
      if (!cancelled && config) setNames({ themeId: theme.themeId, byId: new Map(config.samples.map((s) => [s.id, s.name])) });
    }).catch((err) => logger.warn('Geluidsnamen laden mislukt:', err));
    return () => { cancelled = true; };
  }, [theme.themeId]);
  const ready = names?.themeId === theme.themeId;
  return (
    <div className="grid gap-3 sm:grid-cols-2 text-text-main">
      {Object.entries(theme.sounds).map(([group, ids]) => (
        <p key={group}>
          <span className="block text-sm font-bold text-text-muted">{groups[group]}</span>
          {ready ? ids.map((id) => t(names.byId.get(id) ?? id)).join(', ') : '…'}
        </p>
      ))}
    </div>
  );
}

const SOUND_COLORS = ['bg-brand-700', 'bg-accent-500', 'bg-success-500', 'bg-error-500'];

function ExampleTimeline({ example, text }: { example: NonNullable<Opdracht['example']>; text: NonNullable<OpdrachtLes['example']> }) {
  return (
    <>
      <div
        className="mt-3 rounded-xl bg-bg-app p-3 grid gap-1"
        style={{ gridTemplateColumns: `repeat(${example.bars}, 1fr)`, gridTemplateRows: `repeat(${example.rows}, 26px)` }}
        role="img"
        aria-label={text.label}
      >
        {example.clips.map((clip) => (
          <span
            key={`${clip.row}-${clip.bar}`}
            className={cn('rounded-md', SOUND_COLORS[clip.sound - 1])}
            style={{ gridRow: clip.row, gridColumn: `${clip.bar} / span ${clip.length}` }}
          />
        ))}
        {example.silence && (
          <span
            className="rounded-md border-2 border-dashed border-neutral-400"
            style={{ gridRow: '1 / -1', gridColumn: `${example.silence.bar} / span ${example.silence.length}` }}
          />
        )}
      </div>
      <div
        className="grid gap-1 px-3 pt-1.5 text-sm font-bold text-text-main"
        style={{ gridTemplateColumns: text.parts.map((part) => `${part.bars}fr`).join(' ') }}
        aria-hidden="true"
      >
        {text.parts.map((part, i) => <span key={i}>{part.name}</span>)}
      </div>
    </>
  );
}

function Background({ les }: { les: OpdrachtLes }) {
  const { t } = useTranslation();
  const { picrat, notes } = les.background;
  const columns = ['replaces', 'amplifies', 'transforms'] as const;
  return (
    <Fold title={t('lessonIdeas.background')}>
      <div className="pt-4 space-y-4 text-text-main">
        <table className="w-full max-w-2xl table-fixed border-separate border-spacing-1 text-xs sm:text-sm">
          <thead>
            <tr>
              <td className="w-20" />
              {columns.map((col) => <th key={col} scope="col" className="text-left font-bold">{t(`lessonIdeas.picrat.${col}`)}</th>)}
            </tr>
          </thead>
          <tbody>
            {(['creative', 'interactive', 'passive'] as const).map((row) => (
              <tr key={row}>
                <th scope="row" className="text-left font-bold">{t(`lessonIdeas.picrat.${row}`)}</th>
                {columns.map((col) => {
                  const value = picrat[row]?.[col];
                  return (
                    <td key={col} className={cn('h-10 rounded-lg p-2 align-top break-words', value ? 'bg-accent-400 text-accent-900 font-bold' : 'bg-bg-app')}>
                      {value}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        {notes.map((note) => <p key={note}>{note}</p>)}
      </div>
    </Fold>
  );
}

export default OpdrachtPage;
