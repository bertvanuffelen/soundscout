/**
 * De Luisterspiegel van dit werk: de vraag die bij de opdracht hoort, en hoe
 * ver de leerling is. `opdracht` is null (de stap verschijnt niet) buiten een
 * compositieopdracht en bij een opdracht zonder `mirror`.
 *
 * De voortgang staat in appStore, zodat hij een bezoek aan de studio overleeft.
 * Hij wordt bewust nergens bewaard (niet in `workInProgress`) of verstuurd.
 */

import { useCallback, useMemo } from 'react';
import { useAppStore, type MirrorProgress } from '../stores/appStore';
import { findOpdrachtForSession } from '../opdrachten';

const EMPTY = { choice: null, chosenAt: null, result: null } as const;

/** @param fingerprint vingerafdruk van de muziek zoals die nu is */
export function useLuisterspiegel(fingerprint: string) {
  const session = useAppStore((s) => s.classSession);
  const stored = useAppStore((s) => s.mirrorProgress);
  const opdracht = useMemo(() => findOpdrachtForSession(session), [session]);
  const mirror = opdracht?.mirror ?? null;
  const opdrachtId = opdracht?.id ?? '';
  const progress: MirrorProgress = stored?.opdrachtId === opdrachtId ? stored : { opdrachtId, ...EMPTY };

  const choose = useCallback((choice: number | null) => {
    useAppStore.setState({
      mirrorProgress: { opdrachtId, choice, chosenAt: choice === null ? null : fingerprint, result: null },
    });
  }, [opdrachtId, fingerprint]);

  const finish = (result: MirrorProgress['result']) => {
    useAppStore.setState({ mirrorProgress: { ...progress, result } });
  };

  return {
    mirror,
    choice: progress.choice,
    result: progress.result,
    /** Er is iets veranderd sinds de keuze: versie 2 */
    changed: progress.chosenAt !== null && progress.chosenAt !== fingerprint,
    choose,
    finish,
  };
}
