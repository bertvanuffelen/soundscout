/**
 * Luisterspiegel op het podium: eerst luisteren, één vraag bij de les, één ding
 * veranderen, en na de studio de tweede vraag. En: niets wordt bewaard.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, renderHook, screen, act } from '@testing-library/react';
import i18n from '../../../i18n';
import { LuisterspiegelStep, type LuisterspiegelStepProps } from '../LuisterspiegelStep';
import { useLuisterspiegel } from '../../../hooks/useLuisterspiegel';
import { getOpdracht } from '../../../opdrachten';
import { useAppStore } from '../../../stores/appStore';
import { useTimelineStore } from '../../../stores/timelineStore';
import { useLibraryStore } from '../../../stores/libraryStore';
import { readWorkInProgress, snapshotWorkInProgress } from '../../../services/workInProgress';
import type { ClassSession, Sample } from '../../../types';

const SAMPLE: Sample = { id: 'a', name: 'a', locationId: 'x', audioUrl: '/a.mp3', duration: 2, icon: 'Bird', color: '#3B82F6' };
const TRACKS = [{ id: 't', clips: [{ id: 'c', sampleId: 'a', startBeat: 0 }] }];
const mirror = getOpdracht('stilte')!.mirror!;
const session: ClassSession = {
  classCode: '4827', classId: 'k1', className: 'Groep 6', assignmentType: 'storyboard',
  assignmentId: 'opdracht-stilte-winterspelen', assignmentName: 'De stilte voor de sprong',
};

function show(extra: Partial<LuisterspiegelStepProps> = {}) {
  const props: LuisterspiegelStepProps = {
    mirror, tracks: TRACKS, samples: [SAMPLE], heard: false, choice: null, changed: false,
    onListen: vi.fn(), onChoose: vi.fn(), onBackToStudio: vi.fn(), onContinue: vi.fn(), ...extra,
  };
  render(<LuisterspiegelStep {...props} />);
  return props;
}
const button = (name: string) => screen.getByRole('button', { name });

beforeEach(() => i18n.changeLanguage('nl'));
afterEach(() => {
  cleanup();
  useAppStore.getState().resetCompositionContext();
});

describe('LuisterspiegelStep', () => {
  it('vraagt eerst om te luisteren, zonder vraag of kaart', () => {
    const props = show();
    expect(screen.queryByText(mirror.question.nl)).toBeNull();
    expect(screen.queryByRole('img')).toBeNull();
    fireEvent.click(button('Luister'));
    expect(props.onListen).toHaveBeenCalledOnce();
  });

  it('na het luisteren: de vraag; pas na een keuze de knop naar de studio', () => {
    const props = show({ heard: true });
    expect(screen.getByText(mirror.question.nl)).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Terug naar de studio' })).toBeNull();
    fireEvent.click(button(mirror.choices[1].nl));
    expect(props.onChoose).toHaveBeenCalledWith(1);
  });

  it('terug zonder verandering: vraag en keuze staan er nog', () => {
    show({ choice: 1 });
    expect(button(mirror.choices[1].nl).getAttribute('aria-pressed')).toBe('true');
    expect(button('Terug naar de studio')).toBeTruthy();
  });

  it('versie 2: opnieuw luisteren, dan de tweede vraag', () => {
    show({ choice: 1, changed: true });
    expect(screen.getByText(mirror.choices[1].nl)).toBeTruthy();
    expect(screen.queryByText(mirror.after.nl)).toBeNull();
    cleanup();
    const props = show({ choice: 1, changed: true, heard: true });
    expect(screen.getByText(mirror.after.nl)).toBeTruthy();
    fireEvent.click(button('Klaar'));
    expect(props.onContinue).toHaveBeenCalledWith('done');
    fireEvent.click(button('Nog iets veranderen'));
    expect(props.onChoose).toHaveBeenCalledWith(null);
  });

  it.each<Partial<LuisterspiegelStepProps>>([
    {}, { heard: true }, { choice: 0 }, { choice: 0, changed: true }, { tracks: [] },
  ])('overslaan kan bij %o', (extra) => {
    const props = show(extra);
    fireEvent.click(button('Sla over'));
    expect(props.onContinue).toHaveBeenCalledWith('skipped');
  });

  it('Engels', async () => {
    await i18n.changeLanguage('en');
    show({ heard: true });
    expect(screen.getByText(mirror.question.en)).toBeTruthy();
    expect(button(mirror.choices[0].en)).toBeTruthy();
  });
});

describe('useLuisterspiegel', () => {
  beforeEach(() => useAppStore.setState({ classSession: session }));

  it('alleen bij een opdracht met een luistervraag', () => {
    expect(renderHook(() => useLuisterspiegel('v1')).result.current.mirror).toEqual(mirror);
    for (const other of [null, { ...session, assignmentId: 'verspringen' }, { ...session, assignmentType: 'free' as const, assignmentId: 'basis' }]) {
      act(() => useAppStore.setState({ classSession: other }));
      expect(renderHook(() => useLuisterspiegel('v1')).result.current.mirror).toBeNull();
    }
  });

  it('de keuze overleeft een bezoek aan de studio; andere muziek is versie 2', () => {
    const first = renderHook(() => useLuisterspiegel('v1'));
    act(() => first.result.current.choose(2));
    first.unmount();
    expect(renderHook(() => useLuisterspiegel('v1')).result.current).toMatchObject({ choice: 2, changed: false });
    const back = renderHook(() => useLuisterspiegel('v2'));
    expect(back.result.current).toMatchObject({ choice: 2, changed: true, result: null });
    act(() => back.result.current.finish('done'));
    expect(back.result.current.result).toBe('done');
    act(() => back.result.current.choose(null));
    expect(back.result.current).toMatchObject({ choice: null, changed: false, result: null });
  });

  it('nieuw werk begint leeg', () => {
    const { result } = renderHook(() => useLuisterspiegel('v1'));
    act(() => result.current.choose(1));
    act(() => { useAppStore.getState().resetCompositionContext(); useAppStore.setState({ classSession: session }); });
    expect(result.current.choice).toBeNull();
  });

  it('de keuze komt niet in de opslag van het apparaat', () => {
    useTimelineStore.setState({ tracks: TRACKS });
    useLibraryStore.setState({ librarySamples: [SAMPLE] });
    const { result } = renderHook(() => useLuisterspiegel('v1'));
    act(() => result.current.choose(1));
    snapshotWorkInProgress();
    expect(readWorkInProgress()?.context.classSession).toBeTruthy();
    expect(JSON.stringify({ ...localStorage })).not.toContain('mirrorProgress');
    useTimelineStore.getState().resetTimeline();
    useLibraryStore.getState().clearLibrary();
    localStorage.clear();
  });
});
