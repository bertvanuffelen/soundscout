-- =============================================================================
-- ROLLBACK van 054_album_without_names — zet de functies terug zoals ze na 052 waren.
-- Alleen gebruiken als 054 problemen geeft. De app hoeft niet mee terug.
--
-- LET OP: na het terugdraaien geeft elke gedeelde link weer namen mee. Een link die
-- nu geen namen toont, mag dat nooit alsnog doen. Daarom stoppen hier alle
-- links van klasalbums en praatplaten waarbij de docent de namen niet zelf heeft
-- aangezet, ook links van vóór 054. De docent kan opnieuw delen en krijgt dan een
-- nieuwe link. Links mét namen blijven gewoon werken. Leerlingwerk blijft staan.
--
-- Wil je ook 052 terugdraaien: eerst dit bestand, daarna dat van 052.
-- =============================================================================

BEGIN;

-- Dit bestand zet een oudere versie van get_shared_class_album terug.
DO $guard$
BEGIN
  IF to_regprocedure('public.public_composition_data(jsonb)') IS NOT NULL THEN
    RAISE EXCEPTION 'Draai eerst supabase/rollbacks/055_shared_links_minimal_data_rollback.sql';
  END IF;
END;
$guard$;

DO $links$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
              WHERE table_schema = 'public' AND table_name = 'class_assignments' AND column_name = 'share_show_names') THEN
    UPDATE public.class_assignments
       SET share_code = NULL, share_expires_at = NULL
     WHERE share_code IS NOT NULL AND NOT share_show_names;
    ALTER TABLE public.class_assignments DROP COLUMN share_show_names;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns
              WHERE table_schema = 'public' AND table_name = 'praatplaten' AND column_name = 'share_show_names') THEN
    UPDATE public.praatplaten
       SET share_code = NULL, share_expires_at = NULL
     WHERE share_code IS NOT NULL AND NOT share_show_names;
    ALTER TABLE public.praatplaten DROP COLUMN share_show_names;
  END IF;
END;
$links$;

CREATE OR REPLACE FUNCTION public.share_class_album(p_assignment_id uuid)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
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
    SET share_expires_at = v_expires
    WHERE id = p_assignment_id;
    RETURN v_code;
  ELSE
    v_code := generate_share_code_v2();
    UPDATE public.class_assignments
    SET share_code = v_code,
        share_expires_at = v_expires,
        share_view_count = 0
    WHERE id = p_assignment_id;
    RETURN v_code;
  END IF;
END;
$function$;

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
         ca.storyboard_ref, ca.free_theme_id, ca.share_expires_at, ca.show_spots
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
      'student_name', s.student_name,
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
    'submissions', v_submissions
  );
END;
$$;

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
    SET share_expires_at = v_expires
    WHERE id = p_praatplaat_id;

    RETURN v_code;
  ELSE
    -- Genereer nieuwe code
    v_code := generate_praatplaat_share_code();

    UPDATE public.praatplaten
    SET share_code = v_code,
        share_expires_at = v_expires,
        share_view_count = 0
    WHERE id = p_praatplaat_id;

    RETURN v_code;
  END IF;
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
  SELECT id, name, image_url, theme_id, location_id, share_expires_at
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
      'student_name', s.student_name,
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
    'submissions', v_submissions
  );

  RETURN v_result;
END;
$function$;

NOTIFY pgrst, 'reload schema';

COMMIT;
