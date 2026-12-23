/**
 * LessonCardsTab — tabblad Lesideeën in het docentendashboard.
 *
 * Eén zoek- en filterbalk over alles heen, met daaronder:
 *  - Compositieopdrachten (src/opdrachten);
 *  - Standaard leskaarten en Mijn leskaarten (tabel lesson_cards).
 * Een kaart opent een eigen pagina (map lessons/); daar zet je de les klaar.
 */

import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, GraduationCap, Loader2, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { useLessonCards } from '../../hooks/useLessonCards';
import { localizeLessonCard, getLessonCardThemeId, normalizeLevelToBuckets, formatLevel, LEVEL_BUCKETS, type LessonCard } from '../../lib/lessonCards';
import { getTeacherThemes, getThemeSeasonInfo, getThemeSummary } from '../../data/themes';
import { OPDRACHT_ANGLES, getOpdrachtTheme, opdrachtTitle, opdrachten, pickLang, type Opdracht } from '../../opdrachten';
import { Button } from '../ui/Button';
import { SectionTitle, GuideLink } from './common';
import { TYPE_META } from './assignmentTypeMeta';
import { ThemeSeasonBadge } from './ThemeSeasonBadge';
import { LessonCardEditorModal } from './LessonCardEditorModal';
import { Tag, TypeBadge } from './lessons/LessonBits';
import { NO_FILTERS, startTheme, type LessonFilters, type OpenLesson } from './lessons/lessonsState';
import { cn } from '../../utils/cn';

interface LessonCardsTabProps {
  filters: LessonFilters;
  onFilters: (filters: LessonFilters) => void;
  onOpen: (lesson: OpenLesson) => void;
}

export function LessonCardsTab({ filters, onFilters, onOpen }: LessonCardsTabProps) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { cards, loading, error, create, refetch } = useLessonCards();
  const [showEditor, setShowEditor] = useState(false);
  // Telefoon: de filters staan achter een knop
  const [filtersOpen, setFiltersOpen] = useState(false);

  const set = (patch: Partial<LessonFilters>) => onFilters({ ...filters, ...patch });
  const { group, angle, themeId } = filters;
  const query = filters.query.trim().toLowerCase();
  const matches = (...texts: Array<string | null | undefined>) =>
    !query || texts.some((text) => text?.toLowerCase().includes(query));

  // Alleen keuzes tonen waar iets voor is; één keuze is geen keuze
  const groups = LEVEL_BUCKETS.filter((b) => b !== 'all'
    && (opdrachten.some((o) => (o.groups as string[]).includes(b)) || cards.some((c) => normalizeLevelToBuckets(c.level).includes(b))));
  const angles = OPDRACHT_ANGLES.filter((a) => opdrachten.some((o) => o.angle === a));
  const themes = getTeacherThemes().filter((th) =>
    opdrachten.some((o) => getOpdrachtTheme(o, th.id)) || cards.some((c) => getLessonCardThemeId(c) === th.id));

  const shownOpdrachten = opdrachten.filter((o) =>
    (!group || (o.groups as string[]).includes(group))
    && (!angle || o.angle === angle)
    && (!themeId || !!getOpdrachtTheme(o, themeId))
    && matches(
      pickLang(o.idea, lang),
      t(`lessonIdeas.angles.${o.angle}`),
      ...o.themes.flatMap((th) => [opdrachtTitle(o, th, o.advice, lang), t(getThemeSummary(th.themeId)?.name ?? '')]),
    ));

  const shownCards = cards.filter((c) => {
    const buckets = normalizeLevelToBuckets(c.level);
    const text = localizeLessonCard(t, c);
    return !angle
      && (!group || buckets.includes('all') || buckets.includes(group))
      && (!themeId || getLessonCardThemeId(c) === themeId)
      && matches(text.title, text.lessonGoal, t(getThemeSummary(getLessonCardThemeId(c))?.name ?? ''));
  });
  const cardGroups = [
    { titleKey: 'lessonCards.groupBuiltin', items: shownCards.filter((c) => c.isBuiltin) },
    { titleKey: 'lessonCards.groupOwn', items: shownCards.filter((c) => !c.isBuiltin) },
  ].filter((g) => g.items.length > 0);

  const active = [group, angle, themeId].filter(Boolean).length;
  const nothing = !loading && !error && shownOpdrachten.length === 0 && cardGroups.length === 0;

  return (
    <>
      <div className="flex items-center justify-between gap-3 mb-1">
        <div className="flex items-center gap-1 min-w-0">
          <SectionTitle as="h3" size="md" className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-accent-600" aria-hidden="true" />
            {t('lessonCards.tabTitle')}
          </SectionTitle>
          <GuideLink sectionId="lesson-cards" />
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowEditor(true)}
          className="inline-flex items-center gap-1 rounded-full flex-shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          {t('lessonCards.newButton')}
        </Button>
      </div>
      <p className="text-text-muted text-sm mb-4">{t('lessonCards.sectionSubtitle')}</p>

      {/* Zoeken en filteren */}
      <div className="rounded-2xl border border-border-subtle bg-bg-surface p-3 sm:p-4 mb-6">
        <div className="flex gap-2">
          <label className="relative flex-1">
            <Search className="w-5 h-5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={filters.query}
              onChange={(e) => set({ query: e.target.value })}
              placeholder={t('lessonIdeas.searchPlaceholder')}
              aria-label={t('lessonIdeas.search')}
              className="w-full h-11 pl-10 pr-3 rounded-xl border border-border-subtle bg-bg-surface text-base text-text-main placeholder:text-text-muted focus:outline-none focus:border-accent-400"
            />
          </label>
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
            className="sm:hidden inline-flex items-center gap-1.5 rounded-xl border border-border-subtle px-3 h-11 font-bold text-sm"
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            {t('lessonIdeas.filter')}{active > 0 && ` (${active})`}
          </button>
        </div>
        <div className={cn('mt-3 space-y-2.5 sm:block', !filtersOpen && 'hidden')}>
          <FilterRow label={t('lessonIdeas.filterGroup')} count={groups.length}>
            {groups.map((b) => (
              <FilterChip key={b} active={group === b} onClick={() => set({ group: group === b ? null : b })}>
                {t(`lessonCards.levels.${b}`)}
              </FilterChip>
            ))}
          </FilterRow>
          <FilterRow label={t('lessonIdeas.filterAngle')} count={angles.length}>
            {angles.map((a) => (
              <FilterChip key={a} active={angle === a} onClick={() => set({ angle: angle === a ? null : a })}>
                {t(`lessonIdeas.angles.${a}`)}
              </FilterChip>
            ))}
          </FilterRow>
          <FilterRow label={t('lessonIdeas.filterTheme')} count={themes.length}>
            {themes.map((th) => (
              <FilterChip
                key={th.id}
                active={themeId === th.id}
                onClick={() => set({ themeId: themeId === th.id ? null : th.id })}
                outOfSeason={!getThemeSeasonInfo(th.id).inSeason}
              >
                {t(th.name)}
              </FilterChip>
            ))}
          </FilterRow>
        </div>
        {active > 0 && (
          <button
            type="button"
            onClick={() => onFilters({ ...NO_FILTERS, query: filters.query })}
            className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-accent-700 hover:underline min-h-[36px]"
          >
            <X className="w-4 h-4" aria-hidden="true" />{t('lessonIdeas.clearFilters')}
          </button>
        )}
      </div>

      {shownOpdrachten.length > 0 && (
        <section className="mb-8">
          <GroupTitle title={t('lessonIdeas.groupOpdrachten')} count={shownOpdrachten.length} />
          <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {shownOpdrachten.map((o) => {
              const start = startTheme(o, themeId);
              return (
                <li key={o.id} className="flex">
                  <OpdrachtTile
                    opdracht={o}
                    themeId={start}
                    onOpen={() => onOpen({ kind: 'opdracht', choice: { opdrachtId: o.id, themeId: start, way: o.advice } })}
                  />
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {error && (
        <div className="bg-error-50 border border-error-200 text-error-700 px-4 py-3 rounded-xl mb-4">
          {error}
          <button onClick={() => refetch()} className="ml-2 underline">{t('common.retry')}</button>
        </div>
      )}
      {loading && (
        <div className="text-center py-12">
          <Loader2 className="w-8 h-8 text-accent-500 animate-spin mx-auto" />
        </div>
      )}
      {!loading && cardGroups.map((g) => (
        <section key={g.titleKey} className="mb-8">
          <GroupTitle title={t(g.titleKey)} count={g.items.length} />
          <ul className="grid gap-2 sm:grid-cols-2">
            {g.items.map((c) => <li key={c.id}><CardRow card={c} onOpen={() => onOpen({ kind: 'card', id: c.id })} /></li>)}
          </ul>
        </section>
      ))}
      {nothing && <p className="text-text-muted text-center py-10">{t('lessonIdeas.nothingFound')}</p>}

      <LessonCardEditorModal
        isOpen={showEditor}
        onClose={() => setShowEditor(false)}
        card={null}
        onSave={async (input) => {
          const created = await create(input);
          onOpen({ kind: 'card', id: created.id });
        }}
      />
    </>
  );
}

// --- Onderdelen ---

function GroupTitle({ title, count }: { title: string; count: number }) {
  return (
    <h4 className="font-extrabold text-text-main text-lg mb-3">
      {title} <span className="text-text-muted font-bold">{count}</span>
    </h4>
  );
}

function OpdrachtTile({ opdracht, themeId, onOpen }: { opdracht: Opdracht; themeId: string; onOpen: () => void }) {
  const { t, i18n } = useTranslation();
  const theme = getOpdrachtTheme(opdracht, themeId) ?? opdracht.themes[0];
  const image = theme.images?.[0].url ?? getThemeSummary(theme.themeId)?.locations.find((l) => l.id === theme.locationId)?.backgroundImage;
  return (
    <button
      type="button"
      onClick={onOpen}
      className="w-full text-left rounded-2xl border-2 border-border-subtle bg-bg-surface overflow-hidden flex flex-row sm:flex-col transition-all hover:border-accent-300 hover:shadow-md"
    >
      <span className="block w-28 sm:w-full shrink-0 sm:aspect-video bg-neutral-100 overflow-hidden">
        {image && <img src={image} alt="" className="w-full h-full object-cover" />}
      </span>
      <span className="p-3 sm:p-4 flex flex-col flex-1 min-w-0">
        <span className="font-extrabold text-text-main leading-tight sm:text-lg">{opdrachtTitle(opdracht, theme, opdracht.advice, i18n.language)}</span>
        <span className="text-sm text-text-muted mt-1 leading-snug">{pickLang(opdracht.idea, i18n.language)}</span>
        <span className="flex flex-wrap gap-1.5 mt-auto pt-3">
          {opdracht.groups.map((g) => <Tag key={g}>{t(`lessonCards.levels.${g}`)}</Tag>)}
          <Tag>{t(`lessonIdeas.angles.${opdracht.angle}`)}</Tag>
          <TypeBadge type={opdracht.advice} />
        </span>
      </span>
    </button>
  );
}

function CardRow({ card, onOpen }: { card: LessonCard; onOpen: () => void }) {
  const { t } = useTranslation();
  const meta = TYPE_META[card.assignmentType];
  return (
    <button
      type="button"
      onClick={onOpen}
      className="w-full h-full text-left p-3 rounded-2xl border-2 border-border-subtle bg-bg-surface hover:border-accent-300 transition-all flex items-center gap-3"
    >
      <span className="w-14 h-14 rounded-xl overflow-hidden bg-neutral-100 shrink-0 flex items-center justify-center">
        {card.coverImage
          ? <img src={card.coverImage} alt="" className="w-full h-full object-cover" />
          : <meta.Icon className="w-5 h-5 text-text-muted" aria-hidden="true" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-text-main text-sm">{localizeLessonCard(t, card).title}</span>
        <span className="flex items-center gap-1.5 mt-1 flex-wrap">
          <TypeBadge type={card.assignmentType} />
          {card.level && <span className="text-xs text-text-muted">{formatLevel(t, card.level)}</span>}
          <ThemeSeasonBadge themeId={getLessonCardThemeId(card)} />
        </span>
      </span>
    </button>
  );
}

function FilterRow({ label, count, children }: { label: string; count: number; children: ReactNode }) {
  if (count < 2) return null;
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-1.5">
      <span className="basis-full sm:basis-28 text-sm font-bold text-text-main" aria-hidden="true">{label}</span>
      {children}
    </div>
  );
}

function FilterChip({ active, onClick, outOfSeason = false, children }: {
  active: boolean;
  onClick: () => void;
  outOfSeason?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-3 min-h-[36px] text-sm font-semibold border transition-colors',
        active
          ? 'bg-accent-100 border-accent-300 text-accent-800'
          : 'bg-bg-surface border-border-subtle text-text-muted hover:text-text-main hover:border-accent-300',
      )}
    >
      {children}
      {outOfSeason && <Clock className="w-3 h-3 text-warning-500" aria-hidden="true" />}
    </button>
  );
}

export default LessonCardsTab;
