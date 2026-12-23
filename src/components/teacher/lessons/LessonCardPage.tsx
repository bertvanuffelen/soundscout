/**
 * LessonCardPage — pagina van één leskaart (ingebouwd of zelfgemaakt), vanuit
 * Lesideeën. Eigen kaarten kun je hier bewerken en verwijderen.
 */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, Loader2, Pencil, Play, Trash2 } from 'lucide-react';
import type { TeacherClass } from '../../../hooks/useClasses';
import { useLessonCards } from '../../../hooks/useLessonCards';
import { formatLevel, getLessonCardThemeId, localizeLessonCard } from '../../../lib/lessonCards';
import { Button } from '../../ui/Button';
import { Modal } from '../../ui/Modal';
import { TeacherPageHeader } from '../common';
import { TYPE_META } from '../assignmentTypeMeta';
import { ThemeSeasonBadge } from '../ThemeSeasonBadge';
import { LessonCardEditorModal } from '../LessonCardEditorModal';
import { cn } from '../../../utils/cn';
import type { OpenLesson } from './lessonsState';
import { SetUpForClass, type ClassTarget } from './SetUpForClass';
import { Dots, Tag, TypeBadge } from './LessonBits';

interface LessonCardPageProps extends ClassTarget {
  lesson: Exclude<OpenLesson, { kind: 'opdracht' }>;
  onBack: () => void;
  onContinue: (classData: TeacherClass, lessonCardId: string, fast: boolean) => void;
}

export function LessonCardPage({ lesson, classes, onCreateClass, onBack, onContinue }: LessonCardPageProps) {
  const { t } = useTranslation();
  const { cards, loading, error, update, remove, refetch } = useLessonCards();
  const [settingUp, setSettingUp] = useState(false);
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const card = cards.find((c) => (lesson.kind === 'builtin' ? c.builtinKey === lesson.builtinKey : c.id === lesson.id)) ?? null;

  if (!card) {
    return (
      <div className="min-h-dvh bg-bg-app">
        <TeacherPageHeader title={t('lessonCards.tabTitle')} onBack={onBack} backLabel={t('lessonCards.tabTitle')} />
        <main className="max-w-4xl mx-auto px-4 py-12 text-center text-text-muted">
          {loading
            ? <Loader2 className="w-8 h-8 text-accent-500 animate-spin mx-auto" aria-label={t('common.loading')} />
            : <>
                <p className="mb-4">{error ?? t('lessonIdeas.notFound')}</p>
                {error && <Button variant="secondary" onClick={() => void refetch()}>{t('common.retry')}</Button>}
              </>}
        </main>
      </div>
    );
  }

  const meta = TYPE_META[card.assignmentType];
  const text = localizeLessonCard(t, card);
  const themeId = getLessonCardThemeId(card);

  const handleDelete = async () => {
    await remove(card.id);
    onBack();
  };

  return (
    <div className="min-h-dvh bg-bg-app pb-10">
      <TeacherPageHeader title={text.title} onBack={onBack} backLabel={t('lessonCards.tabTitle')} />
      <main className="max-w-4xl mx-auto px-4 py-6">
        <section className="rounded-2xl bg-bg-surface border border-border-subtle overflow-hidden grid sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {card.coverImage ? (
            <img src={card.coverImage} alt="" className="w-full h-44 sm:h-full object-cover" />
          ) : (
            <span className={cn('min-h-44 flex items-center justify-center', meta.tone.tile)}>
              <meta.Icon className="w-10 h-10" aria-hidden="true" />
            </span>
          )}
          <div className="p-4 sm:p-6">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <TypeBadge type={card.assignmentType} />
              {card.level && <Tag>{formatLevel(t, card.level)}</Tag>}
              <ThemeSeasonBadge themeId={themeId} />
            </div>
            {text.lessonGoal && (
              <p className="text-text-main leading-relaxed">
                <span className="font-bold">{t('lessonCards.goalLabel')} </span>{text.lessonGoal}
              </p>
            )}
            {text.phases.length > 0 && (
              <div className="mt-4 text-sm">
                <h2 className="font-bold text-text-main mb-2">{t('lessonCards.phasesTitle')}</h2>
                <Dots items={text.phases.map((p) => (
                  <span className="text-text-muted">
                    {p.name && <b className="text-text-main">{p.name}{p.text && ': '}</b>}{p.text}
                  </span>
                ))} />
              </div>
            )}
            <div className="flex flex-wrap gap-3 mt-5">
              <Button variant="primary" onClick={() => setSettingUp(true)} className="inline-flex items-center gap-1.5 rounded-full">
                <Play className="w-4 h-4" aria-hidden="true" />{t('lessonCards.activate')}
              </Button>
              {card.pdfUrl && (
                <a
                  href={card.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold border border-border-subtle text-text-main hover:bg-neutral-50 transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />{t('lessonCards.download')}
                </a>
              )}
              {!card.isBuiltin && (
                <>
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-text-muted hover:text-text-main transition-colors"
                  >
                    <Pencil className="w-4 h-4" aria-hidden="true" />{t('common.edit')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleting(true)}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-text-muted hover:text-error-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />{t('common.delete')}
                  </button>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      {settingUp && (
        <SetUpForClass
          title={text.title}
          themeId={themeId}
          classes={classes}
          onCreateClass={onCreateClass}
          onClose={() => setSettingUp(false)}
          onContinue={(cls, fast) => onContinue(cls, card.id, fast)}
        />
      )}

      <LessonCardEditorModal
        isOpen={editing}
        onClose={() => setEditing(false)}
        card={card}
        onSave={async (input) => { await update(card.id, input); }}
      />

      <Modal isOpen={deleting} onClose={() => setDeleting(false)} title={t('lessonCards.deleteTitle')} size="sm">
        <p className="text-text-muted text-sm mb-6 leading-relaxed whitespace-pre-line text-center">{t('lessonCards.deleteConfirm')}</p>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setDeleting(false)} className="flex-1">{t('common.cancel')}</Button>
          <Button variant="primary" onClick={() => void handleDelete()} className="flex-1 !bg-error-600 hover:!bg-error-700 !text-white">
            {t('common.delete')}
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default LessonCardPage;
