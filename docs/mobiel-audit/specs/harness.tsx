/**
 * Audit-opstelling: zet het échte PresentationSurface in de pagina met een
 * verzonnen playlist, in elke modus. Alleen voor de mobiele audit (dev-server),
 * niet in de productie-build.
 */
import { createRoot } from 'react-dom/client';
import { PresentationSurface, type PresentationMode } from '../../../src/components/presentation/PresentationSurface';
import { samples as basisSamples } from '../../../src/data/themes/basis/samples';
import type { Submission } from '../../../src/hooks/useSubmissions';
import type { CompositionData } from '../../../src/types';

function composition(n: number, extra: Partial<CompositionData> = {}): CompositionData {
  const samples = basisSamples.slice(0, n);
  return {
    bpm: 120, totalBeats: 32, isLooping: false, samples,
    tracks: samples.map((sample, i) => ({
      id: `track-${i}`,
      clips: [
        { id: `a-${i}`, sampleId: sample.id, startBeat: i * 3, trimStart: 0, trimEnd: 2 },
        { id: `b-${i}`, sampleId: sample.id, startBeat: 14 + i * 2, trimStart: 0, trimEnd: 2 },
      ],
    })),
    ...extra,
  } as CompositionData;
}

export interface MountOptions {
  mode: PresentationMode;
  kind: 'free' | 'storyboard' | 'praatplaat';
  count: number;
  peer?: boolean;
}

export function mountAudit(opts: MountOptions): void {
  const names = ['Robin', 'Sam', 'Noor', 'Daan', 'Lotte', 'Mees'];
  const titles = ['Ochtend op de boerderij', 'Storm in de stad', 'Dierenfeest', 'Stille nacht', 'De markt', 'Op de fiets'];
  const extra = (i: number): Partial<CompositionData> =>
    opts.kind === 'storyboard' ? { storyboardId: 'verspringen' }
      : opts.kind === 'praatplaat' ? {
        praatplaat: { id: 'pp-1', name: 'Koningsdag', imageUrl: '/images/praatplaten/koningsdag.jpg', themeId: 'basis', locationId: '' } as never,
        praatplaatPosition: { x: 0.2 + i * 0.12, y: 0.3 + (i % 3) * 0.15 },
      } : {};
  const playlist: Submission[] = Array.from({ length: opts.count }, (_, i) => ({
    id: `s${i}`,
    student_name: names[i],
    composition_name: titles[i],
    composition_data: composition(3 + (i % 3), extra(i)),
    created_at: `2026-12-0${1 + i}T10:00:00Z`,
    submitted_at: `2026-12-0${1 + i}T10:05:00Z`,
    feedback_sticker: i === 0 ? 'star' : null,
    feedback_level: i === 0 ? 2 : null,
    feedback_text: i === 0 ? 'Mooi opgebouwd, het einde verrast.' : null,
    feedback_at: i === 0 ? '2026-12-03T12:00:00Z' : null,
    teacher_seen_at: i < 2 ? '2026-12-03T12:00:00Z' : null,
  }));

  document.body.innerHTML = '';
  const host = document.createElement('div');
  host.id = 'audit-harness';
  document.body.appendChild(host);
  const ratingSlot = opts.peer ? (
    <div style={{ padding: 12 }}>
      <p style={{ fontWeight: 700, marginBottom: 8 }}>Geef sterren per onderdeel:</p>
      {['Het begin trekt de aandacht', 'Je hoort een duidelijk ritme', 'Het einde is verrassend'].map((c) => (
        <div key={c} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0' }}>
          <span>{c}</span><span>1 · 2 · 3</span>
        </div>
      ))}
    </div>
  ) : undefined;
  createRoot(host).render(
    <PresentationSurface
      playlist={playlist}
      mode={opts.mode}
      onClose={() => undefined}
      onSetFeedback={opts.mode.startsWith('teacher') ? async () => undefined : undefined}
      peerStars={opts.mode === 'teacher-present' ? new Map([['s0', 7], ['s1', 4]]) : undefined}
      ratingSlot={ratingSlot}
      interactiveBoard={opts.kind === 'praatplaat' && opts.mode === 'teacher-present' ? { imageUrl: '/images/praatplaten/koningsdag.jpg', name: 'Koningsdag' } : undefined}
      onRefresh={opts.mode === 'teacher-present' ? () => undefined : undefined}
    />,
  );
}
