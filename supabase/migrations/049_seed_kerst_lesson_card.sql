-- =============================================================================
-- 049 — Ingebouwde leskaart "Kerst: hoe klinkt het huis van de kerstman?"
--       (kant-en-klare les, thema kerst, december 2026). Draai NA 048.
-- =============================================================================
--
-- Eén klik op "Activeer" zet voor een klas de hele opdracht klaar:
--   type praatplaat · geluiden uit thema `kerst` · plekken VERBORGEN
--   (de klas raadt de kamer) · de leerlingkaart · tijdsduur "1 les".
--
-- LET OP — zichtbaarheid: zodra deze migratie gedraaid is, zien ALLE docenten
-- de leskaart. Draai haar pas als het thema `kerst` live staat. Bestaat het
-- thema nog niet, dan breekt er niets (de leerling krijgt het basisthema).
--
-- DE PLAAT WISSELEN: pas alléén `v_image` aan en draai opnieuw (idempotent).
-- Zet dezelfde waarde in scripts/les-pages-data.json (key "kerst"); de test
-- src/lib/__tests__/kerstLessonCard.test.ts bewaakt dat.
--
-- Tekst is letterlijk Nederlands; de app toont lessonCards.builtin.kerst (NL + EN).
-- =============================================================================

DO $$
DECLARE
  -- Het huis van de kerstman, goedgekeurd door Bert op 12-12-2026. Zelfde beeld
  -- als catalogus-entry `pp-kersthuis` in src/data/praatplaatImages.ts.
  v_image CONSTANT TEXT := '/images/praatplaten/kersthuis.jpg';
BEGIN
  INSERT INTO public.lesson_cards (
    builtin_key, assignment_type,
    praatplaat_ref, pp_theme_id, pp_location_id, pp_image_url,
    card_inline, title, level, lesson_goal, phases, cover_image,
    show_spots, duration_label
  )
  VALUES (
    'kerst', 'praatplaat',
    'pp-kersthuis', 'kerst', 'pp-kersthuis', v_image,
    jsonb_build_object(
      'title', 'Zo werkt deze opdracht',
      'bullets', jsonb_build_array(
        'Kies één kamer op de plaat.',
        'Verzamel zes geluiden.',
        'Begin rustig en bouw op.',
        'Lever in. De klas raadt jouw kamer.'
      )
    ),
    'Kerst: hoe klinkt het huis van de kerstman?', 'Groep 3–8',
    'Leerlingen maken een soundscape van één kamer in het huis van de kerstman en ervaren hoe volgorde en lagen een verhaal vertellen.',
    jsonb_build_array(
      jsonb_build_object('name', 'Oriënteren', 'text', 'Bekijk samen de plaat. Wat hoor je in elke kamer?'),
      jsonb_build_object('name', 'Onderzoeken', 'text', 'Kies één kamer. Verzamel zes geluiden die jij erbij vindt passen.'),
      jsonb_build_object('name', 'Uitvoeren', 'text', 'Begin rustig, bouw op in lagen en lever in.'),
      jsonb_build_object('name', 'Evalueren', 'text', 'De klas raadt de kamer. Waar hoorde je dat aan?')
    ),
    v_image,
    FALSE, '1 les'
  )
  ON CONFLICT (builtin_key) WHERE builtin_key IS NOT NULL DO UPDATE SET
    assignment_type = EXCLUDED.assignment_type,
    praatplaat_ref = EXCLUDED.praatplaat_ref,
    pp_theme_id = EXCLUDED.pp_theme_id,
    pp_location_id = EXCLUDED.pp_location_id,
    pp_image_url = EXCLUDED.pp_image_url,
    card_inline = EXCLUDED.card_inline,
    title = EXCLUDED.title,
    level = EXCLUDED.level,
    lesson_goal = EXCLUDED.lesson_goal,
    phases = EXCLUDED.phases,
    cover_image = EXCLUDED.cover_image,
    show_spots = EXCLUDED.show_spots,
    duration_label = EXCLUDED.duration_label,
    updated_at = NOW();
END $$;
