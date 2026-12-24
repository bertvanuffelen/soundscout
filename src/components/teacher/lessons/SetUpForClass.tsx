/**
 * SetUpForClass — "Zet klaar voor een klas" op een lespagina: eerst een zachte
 * vraag als het thema buiten het seizoen is, daarna de klas kiezen. Klaarzetten
 * zelf doet de opdracht-wizard.
 */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { TeacherClass } from '../../../hooks/useClasses';
import { getThemeSeasonInfo } from '../../../data/themes';
import { Button } from '../../ui/Button';
import { Modal } from '../../ui/Modal';
import { ActivateLessonCardModal } from '../ActivateLessonCardModal';

export interface ClassTarget {
  classes: TeacherClass[];
  onCreateClass: (name: string) => Promise<TeacherClass>;
}

interface SetUpForClassProps extends ClassTarget {
  title: string;
  themeId: string | null;
  onClose: () => void;
  onContinue: (classData: TeacherClass, fast: boolean) => void;
}

export function SetUpForClass({ title, themeId, classes, onCreateClass, onClose, onContinue }: SetUpForClassProps) {
  const { t } = useTranslation();
  const [seasonOk, setSeasonOk] = useState(() => getThemeSeasonInfo(themeId).inSeason);

  if (!seasonOk) {
    return (
      <Modal isOpen onClose={onClose} title={t('lessonCards.seasonConfirmTitle')} size="sm">
        <p className="text-text-muted text-sm mb-6 leading-relaxed text-center">{t('lessonCards.seasonConfirmBody')}</p>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={onClose} className="flex-1">{t('common.cancel')}</Button>
          <Button variant="primary" onClick={() => setSeasonOk(true)} className="flex-1">{t('lessonCards.seasonConfirmButton')}</Button>
        </div>
      </Modal>
    );
  }
  return (
    <ActivateLessonCardModal
      isOpen
      onClose={onClose}
      title={title}
      classes={classes}
      onCreateClass={onCreateClass}
      onContinue={onContinue}
    />
  );
}

export default SetUpForClass;
