/** Nep-Supabase voor de leerling-/bezoekerflows: alleen RPC's, per functie een antwoord. */
import type { Page } from '@playwright/test';

export type RpcFixtures = Record<string, unknown | ((body: any) => unknown)>;

export async function mockRpc(page: Page, fixtures: RpcFixtures = {}): Promise<{ calls: string[]; set: (f: RpcFixtures) => void }> {
  const calls: string[] = [];
  let current = { ...fixtures };
  await page.route(/\/__e2e-supabase\//, async (route) => {
    const fn = route.request().url().match(/\/rpc\/([a-z_0-9]+)/)?.[1] ?? '';
    calls.push(fn);
    let body: unknown = [];
    if (fn in current) {
      const f = current[fn];
      let post: any = null;
      try { post = route.request().postDataJSON(); } catch { /* geen body */ }
      body = typeof f === 'function' ? (f as (b: any) => unknown)(post) : f;
    }
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  });
  return { calls, set: (f) => { current = { ...current, ...f }; } };
}

/** Een geldige, kleine compositie uit de geluiden van thema 'basis' (in de pagina opgebouwd). */
export async function buildComposition(page: Page, opts: { clips?: number; storyboard?: boolean } = {}): Promise<any> {
  return page.evaluate(async ({ clips }) => {
    const { samples } = await import('/src/data/themes/basis/samples.ts');
    const use = samples.slice(0, clips);
    return {
      bpm: 120, totalBeats: 32, isLooping: false, samples: use,
      tracks: use.map((s: any, i: number) => ({
        id: `track-${i}`,
        clips: [
          { id: `c-${i}-a`, sampleId: s.id, startBeat: i * 3, trimStart: 0, trimEnd: Math.min(2, s.duration ?? 2) },
          { id: `c-${i}-b`, sampleId: s.id, startBeat: 12 + i * 2, trimStart: 0, trimEnd: Math.min(2, s.duration ?? 2) },
        ],
      })),
    };
  }, { clips: opts.clips ?? 4 });
}

export const CLASS_ID = '00000000-0000-0000-0000-000000000001';

export const CARD = {
  title: 'Maak een ochtend op de boerderij',
  bullets: ['Gebruik minstens vier verschillende geluiden', 'Begin zacht en eindig hard', 'Laat één geluid twee keer terugkomen'],
};

export function assignmentRow(type: 'free' | 'storyboard' | 'praatplaat' | 'template', extra: Record<string, unknown> = {}, composition?: unknown) {
  const payloads: Record<string, Record<string, unknown>> = {
    free: { free_theme_id: 'basis', duration_label: '2 lessen' },
    storyboard: { storyboard_ref: 'verspringen', duration_label: '1 les' },
    praatplaat: { praatplaat_id: 'pp-1', name: 'Koningsdag', image_url: '/images/praatplaten/koningsdag.jpg', theme_id: 'basis', location_id: '' },
    template: {
      template_id: 'tpl-1', name: 'Drum beat', description: 'Maak het ritme af', teacher_name: 'Juf Sanne',
      composition_data: composition, instructions: 'Vul het ritme aan met je eigen geluiden.',
      lock_options: { clipsLocked: true, sectionsLocked: true, libraryLocked: false, allowNewClips: true },
    },
  };
  return [{
    assignment_type: type,
    payload: { ...payloads[type], ...extra },
    card: CARD,
    class_id: CLASS_ID,
    class_name: 'Groep 6a',
    peer_review: { enabled: true, card_title: 'Luister goed', chips: ['Het begin trekt de aandacht', 'Je hoort een duidelijk ritme', 'Het einde is verrassend'], closes_at: null },
  }];
}
