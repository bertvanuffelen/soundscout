-- ============================================================================
-- Migratie 055 — gedeelde links sturen alleen mee wat nodig is om te luisteren
--
-- De openbare links (klasalbum, praatplaat, luisterlink) geven geen interne
-- klasgegevens en geen interne nummers meer mee. Elke soundscape krijgt een
-- nummer dat alleen bij die link hoort. Het beeld, de muziek, de titels en de
-- volgorde blijven gelijk.
--
-- * De opgeslagen soundscapes veranderen niet; alleen het antwoord van de drie
--   openbare functies.
-- * Het nummer is per link vast: opnieuw openen geeft dezelfde nummers.
--   Bestaande links en sterrenrondes blijven werken.
-- * De klasvelden blijven bestaan maar zijn leeg. De app (ook de vorige versie)
--   keurt een soundscape zonder die velden af en zou hem dan weglaten.
-- * Werkt met elke versie van de app; er hoort geen upload bij.
-- * Heeft 052 en 054 nodig. Draai je een van die twee ooit opnieuw, draai dan
--   daarna ook deze opnieuw.
-- * Herhaalbaar. Terugdraaien: supabase/rollbacks/055_shared_links_minimal_data_rollback.sql
-- ============================================================================

BEGIN;

DO $guard$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns
                  WHERE table_schema = 'public' AND table_name = 'class_assignments' AND column_name = 'share_show_names') THEN
    RAISE EXCEPTION 'Draai eerst migratie 054_album_without_names.sql';
  END IF;
END;
$guard$;

-- --- Eén plek die bepaalt wat een openbare link meekrijgt (intern) --------------

CREATE OR REPLACE FUNCTION public.public_composition_data(p_data JSONB)
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
  SELECT CASE
    WHEN jsonb_typeof(p_data -> 'praatplaat') = 'object'
      THEN jsonb_set(p_data, '{praatplaat}', (p_data -> 'praatplaat') || '{"classId": "", "classCode": ""}'::jsonb)
    ELSE p_data
  END;
$$;
REVOKE ALL ON FUNCTION public.public_composition_data(JSONB) FROM PUBLIC, anon, authenticated;

-- --- Het nummer van een soundscape binnen één link (intern) ---------------------

CREATE OR REPLACE FUNCTION public.public_link_id(p_id UUID, p_code TEXT)
RETURNS UUID
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
  SELECT md5(p_id::text || ':' || p_code)::uuid;
$$;
REVOKE ALL ON FUNCTION public.public_link_id(UUID, TEXT) FROM PUBLIC, anon, authenticated;

-- --- De drie openbare functies (bodies = 054, 054 en 036 + de twee regels hierboven)

CREATE OR REPLACE FUNCTION public.get_shared_class_album(p_code character varying)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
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
      'id', public_link_id(s.id, p_code),
      -- 054: zonder namen verlaat de naam de database niet. Leeg in plaats van
      -- NULL, zodat ook de vorige versie van de app het album kan tonen.
      'student_name', CASE WHEN v_ca.share_show_names THEN s.student_name ELSE '' END,
      'composition_name', s.composition_name,
      'composition_data', CASE WHEN v_show THEN public_composition_data(s.composition_data::jsonb)
                               ELSE public_composition_data(s.composition_data::jsonb) - 'praatplaatPosition' END,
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
$function$;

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
      'id', public_link_id(s.id, p_code),
      'student_name', CASE WHEN v_praatplaat.share_show_names THEN s.student_name ELSE '' END,
      'composition_name', s.composition_name,
      'composition_data', CASE WHEN v_show THEN public_composition_data(s.composition_data::jsonb)
                               ELSE public_composition_data(s.composition_data::jsonb) - 'praatplaatPosition' END,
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

CREATE OR REPLACE FUNCTION public.get_shared_composition(p_code character varying)
 RETURNS TABLE(id uuid, student_name text, composition_name text, composition_data jsonb, created_at timestamp with time zone, expires_at timestamp with time zone, view_count integer)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_normalized_code VARCHAR;
BEGIN
  v_normalized_code := UPPER(TRIM(p_code));
  PERFORM check_rate_limit('get_shared', 'code:' || v_normalized_code, 30, 60);

  UPDATE public.submissions
  SET view_count = submissions.view_count + 1
  WHERE share_code = v_normalized_code
    AND (submissions.expires_at IS NULL OR submissions.expires_at > NOW());

  RETURN QUERY
  SELECT
    public_link_id(s.id, v_normalized_code), s.student_name, s.composition_name,
    public_composition_data(s.composition_data::jsonb), s.created_at, s.expires_at, s.view_count
  FROM public.submissions s
  WHERE s.share_code = v_normalized_code
    AND (s.expires_at IS NULL OR s.expires_at > NOW());
END;
$function$;

NOTIFY pgrst, 'reload schema';

COMMIT;
