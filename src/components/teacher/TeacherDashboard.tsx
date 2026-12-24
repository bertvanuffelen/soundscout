/**
 * TeacherDashboard - Hoofdscherm voor docenten
 *
 * Drie tabs (opdrachten-model 17-7):
 * - Mijn klassen — de doe-wereld (klas-gebonden)
 * - Leskaarten — dé kiesplek (kant-en-klare pakketten)
 * - Mijn materiaal — alleen eigen bouwstenen (opdrachtkaarten + templates);
 *   praatplaat-instanties zijn klas-data en leven in het klaslokaal,
 *   app-inhoud (storyboards/catalogus) zie je in de activeer-kiezers
 */

import { useState, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2, BookOpen, Plus, LogOut, FileText, ClipboardList, GraduationCap, HelpCircle, BarChart3, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { useAuth } from '../../contexts/useAuth';
import { useClasses } from '../../hooks/useClasses';
import { useTemplates } from '../../hooks/useTemplates';
import { useAssignmentCards } from '../../hooks/useAssignmentCards';
import type { TeacherClass } from '../../hooks/useClasses';
import type { CreateCardParams } from '../../lib/assignmentCards';
import type { Opdrachtkaart } from '../../types';
import { signOut } from '../../lib/auth';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { CreateClassModal } from './CreateClassModal';
import { ClassesToday } from './dashboard/ClassesToday';
import { TemplateCard } from './TemplateCard';
import { AssignmentCardEditorModal } from './AssignmentCardEditorModal';
import { LessonCardEditorModal } from './LessonCardEditorModal';
import { LessonCardsTab } from './LessonCardsTab';
import { LessonCardPage } from './lessons/LessonCardPage';
import { OpdrachtPage } from './lessons/OpdrachtPage';
import type { LessonsState, WizardLesson } from './lessons/lessonsState';
import { getOpdracht } from '../../opdrachten';
import { createLessonCard, type LessonCardInput } from '../../lib/lessonCards';
import { useIsAdmin } from '../../hooks/useIsAdmin';
import { UsageStatsPanel } from './UsageStatsPanel';
import type { TeacherTemplate } from '../../lib/templates';
import { SectionTitle, HowItWorksSteps, TeacherPageHeader, SegmentedTabs, GuideLink } from './common';

interface TeacherDashboardProps {
  /** Klas openen, optioneel op een tabblad en/of meteen presenteren */
  onSelectClass: (classData: TeacherClass, tab?: 'klaar' | 'bezig' | 'terug', opts?: { present?: boolean }) => void;
  /** Opdracht-wizard openen voor een klas (optioneel met een les al gekozen) */
  onOpenWizard: (classData: TeacherClass, lesson?: WizardLesson, fast?: boolean) => void;
  /** Lesideeën: open les en filters (blijft staan als de docent uit de wizard terugkomt) */
  lessons: LessonsState;
  onLessons: (next: LessonsState) => void;
  /** Openen op het tabblad Lesideeën */
  startOnLessons?: boolean;
  onLogout: () => void;
  onBack?: () => void;
}

export function TeacherDashboard({ onSelectClass, onOpenWizard, lessons, onLessons, startOnLessons = false, onLogout, onBack }: TeacherDashboardProps) {
  const { t } = useTranslation();
  const { user } = useAuth();
  // Beheerder? Database (admins, migratie 043), terugval VITE_ADMIN_EMAILS — alleen voor de knoppen
  const { isAdmin } = useIsAdmin();
  const goToTeacherGuide = useAppStore((s) => s.goToTeacherGuide);
  const { classes, loading, error, createClass, refetch, maxClasses, canCreateClass } = useClasses();
  const {
    templates, loading: templatesLoading, error: templatesError,
    remove: removeTemplate, refetch: refetchTemplates,
  } = useTemplates();
  const {
    cards, loading: cardsLoading, error: cardsError,
    create: createCard, update: updateCard, remove: removeCard, refetch: refetchCards,
  } = useAssignmentCards();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showTemplateInfo, setShowTemplateInfo] = useState(false);
  // Statistieken-dashboardje — alleen voor beheerders (useIsAdmin). Staat ook in /beheer.
  const [showStats, setShowStats] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [deleteTemplateId, setDeleteTemplateId] = useState<string | null>(null);
  // Opdrachtkaart-editor: showCardEditor stuurt de modal; editCard = te bewerken kaart (null = nieuw)
  const [showCardEditor, setShowCardEditor] = useState(false);
  const [editCard, setEditCard] = useState<Opdrachtkaart | null>(null);
  const [deleteCardId, setDeleteCardId] = useState<string | null>(null);
  // "Bewaar als leskaart" (M4): leskaart-editor voorgevuld met een template
  const [lessonFromTemplate, setLessonFromTemplate] = useState<TeacherTemplate | null>(null);
  // Deeplinks vanaf de landingspagina (na de login-hop): ?lesson=<builtin_key>
  // opent de pagina van die leskaart; ?tab=lessons opent alleen de tab.
  // Eenmalig lezen bij mount, daarna wissen.
  const [initialLessonKey] = useState<string | null>(() => useAppStore.getState().pendingLessonCardKey);
  const [initialTeacherTab] = useState<string | null>(() => useAppStore.getState().pendingTeacherTab);
  useEffect(() => {
    if (initialLessonKey) {
      useAppStore.getState().setPendingLessonCardKey(null);
      onLessons({ ...lessons, open: { kind: 'builtin', builtinKey: initialLessonKey } });
    }
    if (initialTeacherTab) useAppStore.getState().setPendingTeacherTab(null);
    // Eenmalig bij binnenkomst
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialLessonKey, initialTeacherTab]);

  // Tabs: Mijn klassen / Leskaarten / Mijn materiaal. Deeplink → leskaarten.
  const [activeTab, setActiveTab] = useState<'classes' | 'assignments' | 'lessons'>(
    startOnLessons || initialLessonKey || initialTeacherTab === 'lessons' ? 'lessons' : 'classes',
  );

  // Haal display name op uit user metadata
  const displayName = user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'Docent';
  const hour = new Date().getHours();
  const greetingKey = hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
  const todayLabel = new Date().toLocaleDateString(t('common.dateLocale'), { weekday: 'long', day: 'numeric', month: 'long' });

  const handleLogout = async () => {
    try {
      await signOut();
      onLogout();
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  // Fout doorgooien naar de modal: die toont de melding zelf en zet zijn
  // laadstand terug. Voorheen werd de fout hier opgevangen, bleef de modal
  // op "Aanmaken..." hangen (Annuleren uitgeschakeld) en stond de melding
  // onzichtbaar áchter de overlay (BUG-MAXCLASSES-MODAL).
  const handleCreateClass = async (name: string) => {
    setActionError(null);
    try {
      const newClass = await createClass(name);
      setShowCreateModal(false);
      // Nieuwe klas → meteen de opdracht-wizard (ontwerp ronde 3b)
      onOpenWizard(newClass);
    } catch (err) {
      throw err instanceof Error ? err : new Error(t('teacher.dashboard.createClassError'));
    }
  };

  const handleDeleteTemplateConfirm = async () => {
    if (!deleteTemplateId) return;
    try {
      setActionError(null);
      await removeTemplate(deleteTemplateId);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : t('templates.deleteError'));
    }
    setDeleteTemplateId(null);
  };

  const handleSaveCard = useCallback(async (params: CreateCardParams) => {
    if (editCard) {
      await updateCard(editCard.id, params);
    } else {
      await createCard(params);
    }
  }, [editCard, updateCard, createCard]);

  const handleDeleteCardConfirm = async () => {
    if (!deleteCardId) return;
    try {
      setActionError(null);
      await removeCard(deleteCardId);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : t('assignmentCards.deleteError'));
    }
    setDeleteCardId(null);
  };

  // Een les uit Lesideeën heeft een eigen pagina
  const openLesson = activeTab === 'lessons' ? lessons.open : null;
  const closeLesson = () => onLessons({ ...lessons, open: null });
  if (openLesson?.kind === 'opdracht') {
    const { choice } = openLesson;
    const opdracht = getOpdracht(choice.opdrachtId);
    if (opdracht) {
      return (
        <OpdrachtPage
          opdracht={opdracht}
          choice={choice}
          onChoice={(next) => onLessons({ ...lessons, open: { kind: 'opdracht', choice: next } })}
          classes={classes}
          onCreateClass={createClass}
          onBack={closeLesson}
          onContinue={(cls, fast) => onOpenWizard(cls, { kind: 'opdracht', choice }, fast)}
        />
      );
    }
  } else if (openLesson) {
    return (
      <LessonCardPage
        lesson={openLesson}
        classes={classes}
        onCreateClass={createClass}
        onBack={closeLesson}
        onContinue={(cls, id, fast) => onOpenWizard(cls, { kind: 'card', id }, fast)}
      />
    );
  }

  return (
    <div className="min-h-dvh bg-bg-app">
      {/* Header - gedeelde brand-900 shell */}
      <TeacherPageHeader
        title={t(`teacher.today.greeting.${greetingKey}`, { name: displayName })}
        subtitle={todayLabel}
        onBack={onBack}
        backLabel={t('teacher.common.backToSoundScout')}
        actions={
          <>
            {isAdmin && (
              <>
                <a
                  href="/beheer"
                  className="text-brand-300 hover:text-white text-sm inline-flex items-center gap-1 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  {t('teacher.dashboard.adminLink')}
                </a>
                <button
                  onClick={() => setShowStats(true)}
                  className="text-brand-300 hover:text-white text-sm inline-flex items-center gap-1 transition-colors"
                >
                  <BarChart3 className="w-4 h-4" />
                  {t('teacher.stats.title')}
                </button>
              </>
            )}
            <button
              onClick={() => goToTeacherGuide()}
              className="text-brand-300 hover:text-white text-sm inline-flex items-center gap-1 transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
              {t('teacher.dashboard.guide')}
            </button>
            <button
              onClick={handleLogout}
              className="text-brand-300 hover:text-white text-sm inline-flex items-center gap-1 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              {t('teacher.dashboard.logout')}
            </button>
          </>
        }
      />

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
        {/* Grote tabs bovenaan — Mijn klassen vs. Mijn opdrachten */}
        <SegmentedTabs
          variant="large"
          className="mb-6"
          value={activeTab}
          onChange={setActiveTab}
          tabs={[
            {
              id: 'classes',
              label: t('teacher.dashboard.tabClasses'),
              count: classes.length,
              icon: BookOpen,
            },
            {
              id: 'lessons',
              label: t('teacher.dashboard.tabLessons'),
              icon: GraduationCap,
            },
            {
              id: 'assignments',
              label: t('teacher.dashboard.tabAssignments'),
              count: templates.length + cards.length,
              icon: ClipboardList,
            },
          ]}
        />

        {/* "Zo werkt het" — inklapbaar, per tab een eigen uitleg
            (testronde 3-wens: materiaal en leskaarten kregen eerst de
            klas-uitleg te zien) */}
        {activeTab !== 'classes' && (() => {
          const setupKey = activeTab === 'assignments'
            ? 'setupMaterials'
            : activeTab === 'lessons'
              ? 'setupLessons'
              : 'setup';
          return (
            <HowItWorksSteps
              key={setupKey}
              className="mb-8"
              title={t(`teacher.dashboard.${setupKey}.title`)}
              storageKey={`ss-teacher-dashboard-${setupKey}`}
              steps={[1, 2, 3].map((n) => ({
                title: t(`teacher.dashboard.${setupKey}.step${n}.title`),
                description: t(`teacher.dashboard.${setupKey}.step${n}.description`),
              }))}
              action={
                <GuideLink
                  sectionId="getting-started"
                  variant="inline"
                  label={t('teacher.guide.openFullGuide')}
                />
              }
            />
          );
        })()}

        {/* ===== Tab: Mijn klassen → Vandaag (ontwerp ronde 3b) ===== */}
        {activeTab === 'classes' && (
          <>
            {(error || actionError) && (
              <div className="bg-error-50 border border-error-200 text-error-700 px-4 py-3 rounded-xl mb-4">
                {error || actionError}
                <button onClick={() => { setActionError(null); refetch(); }} className="ml-2 underline">
                  {t('common.retry')}
                </button>
              </div>
            )}
            <ClassesToday
              classes={classes}
              loading={loading}
              maxClasses={maxClasses}
              canCreateClass={canCreateClass}
              onOpenClass={(c, opts) => onSelectClass(c, opts?.present ? 'bezig' : undefined, opts)}
              onWizard={(c) => onOpenWizard(c)}
              onNewClass={() => setShowCreateModal(true)}
              onLessons={() => setActiveTab('lessons')}
            />
          </>
        )}

        {/* ===== Tab: Mijn materiaal (eigen bouwstenen) ===== */}
        {activeTab === 'assignments' && (
          <>
            {(templatesError || cardsError) && (
              <div className="bg-error-50 border border-error-200 text-error-700 px-4 py-3 rounded-xl mb-4">
                {templatesError || cardsError}
                <button onClick={() => { refetchTemplates(); refetchCards(); }} className="ml-2 underline">
                  {t('common.retry')}
                </button>
              </div>
            )}

            {(templatesLoading || cardsLoading) && (
              <div className="text-center py-8">
                <Loader2 className="w-8 h-8 text-accent-500 animate-spin mx-auto mb-2" />
              </div>
            )}

            {!templatesLoading && !cardsLoading && (
              <>
                {/* 1. Opdrachtkaarten */}
                <div className="mb-8">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-1 min-w-0">
                      <SectionTitle as="h3" size="md" className="flex items-center gap-2">
                        <ClipboardList className="w-5 h-5 text-accent-600" />
                        {t('assignmentCards.sectionTitle')}
                      </SectionTitle>
                      <GuideLink sectionId="assignment-cards" />
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => { setEditCard(null); setShowCardEditor(true); }}
                      className="inline-flex items-center gap-1 rounded-full flex-shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      {t('assignmentCards.newButton')}
                    </Button>
                  </div>
                  <p className="text-text-muted text-sm mb-4">
                    {t('assignmentCards.sectionDescription')}
                  </p>

                  {cards.length === 0 && (
                    <div className="bg-bg-surface rounded-2xl p-6 text-center border border-border-subtle">
                      <ClipboardList className="w-10 h-10 text-neutral-300 mx-auto mb-2" />
                      <p className="text-text-muted text-sm">
                        {t('assignmentCards.empty')}
                      </p>
                    </div>
                  )}

                  {cards.length > 0 && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {cards.map((card) => (
                        <div
                          key={card.id}
                          className="bg-bg-surface rounded-2xl p-4 border border-border-subtle flex flex-col"
                        >
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h4 className="font-semibold text-text-main text-sm min-w-0 truncate">{card.title}</h4>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                onClick={() => { setEditCard(card); setShowCardEditor(true); }}
                                className="text-xs text-accent-600 hover:text-accent-700 font-medium px-1"
                              >
                                {t('common.edit')}
                              </button>
                              <button
                                onClick={() => setDeleteCardId(card.id)}
                                className="text-text-muted hover:text-error-500 p-1 transition-colors"
                                title={t('common.delete')}
                              >
                                <Plus className="w-4 h-4 rotate-45" />
                              </button>
                            </div>
                          </div>
                          {card.bullets.length > 0 ? (
                            <ul className="text-text-muted text-xs space-y-1 list-disc pl-4">
                              {card.bullets.slice(0, 4).map((b, i) => (
                                <li key={i} className="truncate">{b}</li>
                              ))}
                              {card.bullets.length > 4 && (
                                <li className="list-none text-text-muted/70">
                                  {t('assignmentCards.moreBullets', { count: card.bullets.length - 4 })}
                                </li>
                              )}
                            </ul>
                          ) : (
                            <p className="text-text-muted/70 text-xs italic">{t('assignmentCards.noBullets')}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 2. Templates */}
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-1 min-w-0">
                      <SectionTitle as="h3" size="md" className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-accent-600" />
                        {t('templates.templatesTitle')}
                      </SectionTitle>
                      <GuideLink sectionId="templates" />
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setShowTemplateInfo(true)}
                      className="inline-flex items-center gap-1 rounded-full flex-shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      {t('templates.newTemplate')}
                    </Button>
                  </div>
                  <p className="text-text-muted text-sm mb-4">
                    {t('templates.templatesDescription')}
                  </p>

                  {templates.length === 0 && (
                    <div className="bg-bg-surface rounded-2xl p-6 text-center border border-border-subtle">
                      <FileText className="w-10 h-10 text-neutral-300 mx-auto mb-2" />
                      <p className="text-text-muted text-sm">
                        {t('templates.templatesEmpty')}
                      </p>
                    </div>
                  )}

                  {templates.length > 0 && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {templates.map((tmpl) => (
                        <TemplateCard
                          key={tmpl.id}
                          template={tmpl}
                          onDelete={() => setDeleteTemplateId(tmpl.id)}
                          onMakeLessonCard={() => setLessonFromTemplate(tmpl)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </>
        )}

        {/* ===== Tab: Leskaarten ===== */}
        {activeTab === 'lessons' && (
          <LessonCardsTab
            filters={lessons.filters}
            onFilters={(filters) => onLessons({ ...lessons, filters })}
            onOpen={(open) => onLessons({ ...lessons, open })}
          />
        )}
      </main>

      {/* Create class modal */}
      {showCreateModal && (
        <CreateClassModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateClass}
        />
      )}

      {/* Template info modal */}
      <Modal
        isOpen={showTemplateInfo}
        onClose={() => setShowTemplateInfo(false)}
        title={t('templates.newTemplateModalTitle')}
        size="sm"
      >
        <div className="space-y-3 text-text-main text-sm">
          <p>{t('templates.newTemplateModalStep1')}</p>
          <p>{t('templates.newTemplateModalStep2')}</p>
          <p>{t('templates.newTemplateModalStep3')}</p>
          <GuideLink sectionId="templates" variant="inline" className="mt-1" />
        </div>
        <div className="mt-6 flex gap-3">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setShowTemplateInfo(false)}
            className="flex-1"
          >
            {t('common.close')}
          </Button>
          {onBack && (
            <Button
              variant="primary"
              size="md"
              onClick={() => { setShowTemplateInfo(false); onBack(); }}
              className="flex-1"
            >
              {t('templates.newTemplateModalButton')}
            </Button>
          )}
        </div>
      </Modal>

      {/* Verwijder template bevestiging (UX-DEST-2) */}
      <Modal
        isOpen={!!deleteTemplateId}
        onClose={() => setDeleteTemplateId(null)}
        title={t('templates.deleteTitle')}
        size="sm"
      >
        <p className="text-text-muted text-sm mb-6 leading-relaxed">
          {t('templates.deleteConfirm')}
        </p>
        <div className="flex gap-3">
          <Button
            variant="secondary"
            onClick={() => setDeleteTemplateId(null)}
            className="flex-1"
          >
            {t('common.cancel')}
          </Button>
          <Button
            variant="primary"
            onClick={handleDeleteTemplateConfirm}
            className="flex-1 !bg-error-600 hover:!bg-error-700 !text-white"
          >
            {t('common.delete')}
          </Button>
        </div>
      </Modal>

      {/* "Bewaar als leskaart" (M4): editor voorgevuld met het template */}
      <LessonCardEditorModal
        isOpen={!!lessonFromTemplate}
        onClose={() => setLessonFromTemplate(null)}
        card={null}
        prefill={lessonFromTemplate ? {
          assignmentType: 'template',
          templateId: lessonFromTemplate.id,
          title: lessonFromTemplate.name,
        } : null}
        onSave={async (input: LessonCardInput) => {
          await createLessonCard(input);
          setLessonFromTemplate(null);
          setActiveTab('lessons');
        }}
      />

      {/* Opdrachtkaart editor */}
      <AssignmentCardEditorModal
        isOpen={showCardEditor}
        card={editCard}
        onClose={() => setShowCardEditor(false)}
        onSave={handleSaveCard}
      />

      {/* Verwijder opdrachtkaart bevestiging (UX-DEST-2) */}
      <Modal
        isOpen={!!deleteCardId}
        onClose={() => setDeleteCardId(null)}
        title={t('assignmentCards.deleteTitle')}
        size="sm"
      >
        <p className="text-text-muted text-sm mb-6 leading-relaxed whitespace-pre-line">
          {t('assignmentCards.deleteConfirm')}
        </p>
        <div className="flex gap-3">
          <Button
            variant="secondary"
            onClick={() => setDeleteCardId(null)}
            className="flex-1"
          >
            {t('common.cancel')}
          </Button>
          <Button
            variant="primary"
            onClick={handleDeleteCardConfirm}
            className="flex-1 !bg-error-600 hover:!bg-error-700 !text-white"
          >
            {t('common.delete')}
          </Button>
        </div>
      </Modal>

      {/* Statistieken-dashboardje (beheerder) */}
      <UsageStatsPanel isOpen={showStats} onClose={() => setShowStats(false)} />
    </div>
  );
}

export default TeacherDashboard;
