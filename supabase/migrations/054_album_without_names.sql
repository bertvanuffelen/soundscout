-- ============================================================================
-- Migratie 054 — gedeelde klasalbums en praatplaten zonder namen van leerlingen
--
-- Iedereen met de link van een klasalbum of van een praatplaat (de
-- luisterpagina) hoort het werk. Tot nu toe kreeg de browser daar altijd de
-- naam van elke leerling bij. Vanaf nu geeft geen enkele link nog namen mee,
-- tenzij de docent dat bij het delen zelf aanzet.
--
--   class_assignments.share_show_names   klasalbum:   FALSE = geen namen (standaard)
--   praatplaten.share_show_names         praatplaat:  FALSE = geen namen (standaard)
--
-- * De naam wordt hier weggelaten, in de database. Verbergen op het scherm
--   zou niet genoeg zijn. De titel van een soundscape blijft staan.
-- * Dat geldt ook voor wat al gedeeld is: de link blijft werken, de namen zijn
--   weg. De docent kan ze per link weer aanzetten.
-- * Een verlopen link die opnieuw gedeeld wordt, telt als nieuw.
-- * Presenteren op het digibord in de eigen klas verandert niet.
-- * De docent zet de keuze om via de bestaande UPDATE-policies (005/006/036).
-- * Werkt met de vorige versie van de app (links tonen dan geen naam, en de
--   docent heeft nog geen knop om ze aan te zetten), en de nieuwe app werkt
--   zonder deze migratie.
-- * Heeft 052 nodig. Draai je 052 ooit opnieuw, draai dan daarna ook deze
--   opnieuw: 052 zet een versie van get_shared_class_album terug mét namen.
-- * Herhaalbaar. Terugdraaien: supabase/rollbacks/054_album_without_names_rollback.sql
-- ============================================================================

BEGIN;

DO $setup$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns
                  WHERE table_schema = 'public' AND table_name = 'submissions' AND column_name = 'class_assignment_id') THEN
    RAISE EXCEPTION 'Draai eerst migratie 052_separate_lessons.sql';
  END IF;
END;
$setup$;

ALTER TABLE public.class_assignments ADD COLUMN IF NOT EXISTS share_show_names BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE public.praatplaten ADD COLUMN IF NOT EXISTS share_show_names BOOLEAN NOT NULL DEFAULT FALSE;

COMMENT ON COLUMN public.class_assignments.share_show_names IS
  'Klasalbum (054): TRUE = de publieke link geeft de namen van leerlingen mee. Standaard FALSE.';
COMMENT ON COLUMN public.praatplaten.share_show_names IS
  'Luisterpagina van de praatplaat (054): TRUE = de publieke link geeft de namen van leerlingen mee. Standaard FALSE.';

-- --- Delen (body = 036 + de keuze op FALSE bij een nieuw album) -----------------

CREATE OR REPLACE FUNCTION public.share_class_album(p_assignment_id uuid)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_code VARCHAR(8);
  v_expires TIMESTAMPTZ;
BEGIN
  -- Rate limit: 10 per minuut per docent
  PERFORM check_rate_limit('share_class_album', auth.uid()::text, 10, 60);

  -- Valideer: docent is eigenaar van de opdracht
  SELECT share_code INTO v_code
  FROM public.class_assignments
  WHERE id = p_assignment_id AND teacher_id = auth.uid()
    AND EXISTS (SELECT 1 FROM public.classes c WHERE c.id = class_assignments.class_id AND c.teacher_id = auth.uid());

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Opdracht niet gevonden of geen toegang';
  END IF;

  v_expires := NOW() + INTERVAL '30 days';

  IF v_code IS NOT NULL THEN
    UPDATE public.class_assignments
    SET share_expires_at = v_expires,
        -- 054: een verlopen link opnieuw delen telt als een nieuw album
        share_show_names = share_show_names AND (share_expires_at IS NULL OR share_expires_at >= NOW())
    WHERE id = p_assignment_id;
    RETURN v_code;
  ELSE
    v_code := generate_share_code_v2();
    UPDATE public.class_assignments
    SET share_code = v_code,
        share_expires_at = v_expires,
        share_view_count = 0,
        share_show_names = FALSE -- 054: een nieuw album begint zonder namen
    WHERE id = p_assignment_id;
    RETURN v_code;
  END IF;
END;
$function$;

-- --- Album ophalen (body = 052 + namen weglaten) --------------------------------

CREATE OR REPLACE FUNCTION public.get_shared_class_album(p_code VARCHAR)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_ca RECORD;
  v_class_name TEXT;
  v_assignment_name TEXT;
  v_image_url TEXT;
  v_submissions JSONB;
  v_show BOOLEAN;
BEGIN
  -- Rate limit: 30 per minuut per code
  PERFORM check_rate_limit('get_shared_class_album', 'alb:' || p_code, 30, 60);

  SELECT ca.id, ca.class_id, ca.assignment_type, ca.template_id, ca.praatplaat_id,
         ca.storyboard_ref, ca.free_theme_id, ca.share_expires_at, ca.show_spots,
         ca.share_show_names
  INTO v_ca
  FROM public.class_assignments ca
  WHERE ca.share_code = p_code;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Album niet gevonden';
  END IF;

  IF v_ca.share_expires_at IS NOT NULL AND v_ca.share_expires_at < NOW() THEN
    RAISE EXCEPTION 'Link is verlopen';
  END IF;

  UPDATE public.class_assignments
  SET share_view_count = share_view_count + 1
  WHERE share_code = p_code;

  -- Alleen een praatplaat-opdracht kan plekken verbergen
  v_show := NOT (v_ca.assignment_type = 'praatplaat' AND v_ca.show_spots IS FALSE);

  SELECT c.name INTO v_class_name FROM public.classes c WHERE c.id = v_ca.class_id;

  -- Naam + afbeelding per type (storyboard/free resolvet de client via de ref)
  IF v_ca.assignment_type = 'praatplaat' THEN
    SELECT p.name, p.image_url INTO v_assignment_name, v_image_url
    FROM public.praatplaten p WHERE p.id = v_ca.praatplaat_id;
  ELSIF v_ca.assignment_type = 'template' THEN
    SELECT t.name INTO v_assignment_name FROM public.templates t WHERE t.id = v_ca.template_id;
    v_image_url := NULL;
  ELSE
    v_assignment_name := NULL;
    v_image_url := NULL;
  END IF;

  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'id', s.id,
      -- 054: zonder namen verlaat de naam de database niet. Leeg in plaats van
      -- NULL, zodat ook de vorige versie van de app het album kan tonen.
      'student_name', CASE WHEN v_ca.share_show_names THEN s.student_name ELSE '' END,
      'composition_name', s.composition_name,
      'composition_data', CASE WHEN v_show THEN s.composition_data::jsonb
                               ELSE s.composition_data::jsonb - 'praatplaatPosition' END,
      'position_x', CASE WHEN v_show THEN s.position_x ELSE NULL END,
      'position_y', CASE WHEN v_show THEN s.position_y ELSE NULL END,
      'created_at', s.created_at
    ) ORDER BY s.created_at ASC
  ), '[]'::jsonb)
  INTO v_submissions
  FROM public.submissions s
  WHERE s.class_id = v_ca.class_id
    AND s.submitted_at IS NOT NULL
    -- 052: alleen het werk van déze les, niet alles met dezelfde bron
    AND s.class_assignment_id = v_ca.id;

  RETURN jsonb_build_object(
    'class_name', v_class_name,
    'assignment_type', v_ca.assignment_type,
    'assignment_name', v_assignment_name,
    'image_url', v_image_url,
    'storyboard_ref', v_ca.storyboard_ref,
    'free_theme_id', v_ca.free_theme_id,
    'show_spots', v_show,
    'show_names', v_ca.share_show_names,
    'submissions', v_submissions
  );
END;
$$;

-- --- Praatplaat delen (body = productie + de keuze op FALSE bij een nieuwe link) --

CREATE OR REPLACE FUNCTION public.share_praatplaat(p_praatplaat_id uuid)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
DECLARE
  v_code VARCHAR(8);
  v_expires TIMESTAMPTZ;
BEGIN
  -- Rate limit: 10 per minuut per docent
  PERFORM check_rate_limit('share_praatplaat', auth.uid()::text, 10, 60);

  -- Valideer: docent is eigenaar
  SELECT share_code INTO v_code
  FROM public.praatplaten
  WHERE id = p_praatplaat_id AND teacher_id = auth.uid();

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Praatplaat niet gevonden of geen toegang';
  END IF;

  v_expires := NOW() + INTERVAL '30 days';

  IF v_code IS NOT NULL THEN
    -- Bestaande code: verleng verloopdatum
    UPDATE public.praatplaten
    SET share_expires_at = v_expires,
        -- 054: een verlopen link opnieuw delen telt als een nieuwe link
        share_show_names = share_show_names AND (share_expires_at IS NULL OR share_expires_at >= NOW())
    WHERE id = p_praatplaat_id;

    RETURN v_code;
  ELSE
    -- Genereer nieuwe code
    v_code := generate_praatplaat_share_code();

    UPDATE public.praatplaten
    SET share_code = v_code,
        share_expires_at = v_expires,
        share_view_count = 0,
        share_show_names = FALSE -- 054: een nieuwe link begint zonder namen
    WHERE id = p_praatplaat_id;

    RETURN v_code;
  END IF;
END;
$function$;

-- --- Gedeelde praatplaat ophalen (body = 047 + namen weglaten) ------------------

CREATE OR REPLACE FUNCTION public.get_shared_praatplaat(p_code character varying)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_praatplaat RECORD;
  v_result JSONB;
  v_submissions JSONB;
  v_show BOOLEAN;
BEGIN
  -- Rate limit: 30 per minuut per code
  PERFORM check_rate_limit('get_shared_praatplaat', 'pp:' || p_code, 30, 60);

  -- Haal praatplaat op
  SELECT id, name, image_url, theme_id, location_id, share_expires_at, share_show_names
  INTO v_praatplaat
  FROM public.praatplaten
  WHERE share_code = p_code;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Praatplaat niet gevonden';
  END IF;

  -- Check verloopdatum
  IF v_praatplaat.share_expires_at IS NOT NULL AND v_praatplaat.share_expires_at < NOW() THEN
    RAISE EXCEPTION 'Link is verlopen';
  END IF;

  -- Verhoog view count
  UPDATE public.praatplaten
  SET share_view_count = share_view_count + 1
  WHERE share_code = p_code;

  -- Plekken tonen? De instelling staat op de opdracht-rij van deze praatplaat
  -- (één rij per klas + praatplaat). Geen rij (oude praatplaat) = tonen.
  SELECT ca.show_spots INTO v_show
  FROM public.class_assignments ca
  WHERE ca.praatplaat_id = v_praatplaat.id
  ORDER BY ca.activated_at DESC
  LIMIT 1;
  v_show := COALESCE(v_show, TRUE);

  -- Haal submissions op (bij "uit": zonder posities)
  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'id', s.id,
      'student_name', CASE WHEN v_praatplaat.share_show_names THEN s.student_name ELSE '' END,
      'composition_name', s.composition_name,
      'composition_data', CASE WHEN v_show THEN s.composition_data::jsonb
                               ELSE s.composition_data::jsonb - 'praatplaatPosition' END,
      'position_x', CASE WHEN v_show THEN s.position_x ELSE NULL END,
      'position_y', CASE WHEN v_show THEN s.position_y ELSE NULL END,
      'created_at', s.created_at
    ) ORDER BY s.created_at DESC
  ), '[]'::jsonb)
  INTO v_submissions
  FROM public.submissions s
  WHERE s.praatplaat_id = v_praatplaat.id;

  -- Bouw response
  v_result := jsonb_build_object(
    'praatplaat', jsonb_build_object(
      'id', v_praatplaat.id,
      'name', v_praatplaat.name,
      'image_url', v_praatplaat.image_url,
      'theme_id', v_praatplaat.theme_id,
      'location_id', v_praatplaat.location_id
    ),
    'show_spots', v_show,
    'show_names', v_praatplaat.share_show_names,
    'submissions', v_submissions
  );

  RETURN v_result;
END;
$function$;

NOTIFY pgrst, 'reload schema';

COMMIT;
