import { describe, it, expect, beforeEach } from 'vitest';
import { beatFromTap, placeArmedSound } from '../placeArmedSound';
import { useSelectionStore } from '../../../../stores/selectionStore';
import { useTimelineStore } from '../../../../stores/timelineStore';
import type { Sample } from '../../../../types';

const sample: Sample = {
  id: 's1',
  name: 'Test',
  locationId: 'loc',
  audioUrl: '/a.mp3',
  duration: 2, // 4 tellen @120
  icon: 'Music',
  color: '#000',
};

describe('beatFromTap', () => {
  it('rondt af naar de tel onder de vinger en klemt binnen de tijdlijn', () => {
    const rect = { left: 100, width: 320 };
    expect(beatFromTap(100, rect, 32)).toBe(0);
    expect(beatFromTap(119, rect, 32)).toBe(1);
    expect(beatFromTap(50, rect, 32)).toBe(0);
    expect(beatFromTap(999, rect, 32)).toBe(31);
    expect(beatFromTap(150, { left: 0, width: 0 }, 32)).toBe(0);
  });
});

describe('tik en zet neer', () => {
  beforeEach(() => {
    useTimelineStore.setState({
      tracks: [{ id: 't1', clips: [] }, { id: 't2', clips: [] }],
      bpm: 120,
      totalBeats: 32,
    });
    useSelectionStore.setState({ armedSound: null, placeFeedback: null, selectedClipId: null, selectedTrackIndex: null });
  });

  it('klaarzetten, nog eens tikken zet het weer uit; een clip kiezen ook', () => {
    const s = useSelectionStore.getState();
    s.toggleArmedSound({ key: 's1', sample });
    expect(useSelectionStore.getState().armedSound?.key).toBe('s1');
    useSelectionStore.getState().toggleArmedSound({ key: 's1', sample });
    expect(useSelectionStore.getState().armedSound).toBeNull();

    useSelectionStore.getState().toggleArmedSound({ key: 's1', sample });
    useSelectionStore.getState().selectClip('c1', 0);
    expect(useSelectionStore.getState().armedSound).toBeNull();
  });

  it('plaatst op de getikte tel en blijft klaarstaan', () => {
    useSelectionStore.getState().toggleArmedSound({ key: 's1', sample });
    expect(placeArmedSound(0, 4, [sample])).toBe(true);
    const clips = useTimelineStore.getState().tracks[0].clips;
    expect(clips).toHaveLength(1);
    expect(clips[0].startBeat).toBe(4);
    expect(useSelectionStore.getState().armedSound?.key).toBe('s1');
    expect(useSelectionStore.getState().placeFeedback?.ok).toBe(true);
  });

  it('doet niets zonder klaargezet geluid', () => {
    expect(placeArmedSound(0, 0, [sample])).toBe(false);
    expect(useTimelineStore.getState().tracks[0].clips).toHaveLength(0);
  });
});
