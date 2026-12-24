-- =============================================================================
-- ROLLBACK van 052_separate_lessons — zet de functies terug zoals ze na 049 waren.
-- Alleen gebruiken als 052 problemen geeft. De app hoeft niet mee terug: de
-- nieuwe app werkt ook zonder 052 (dan delen lessen met dezelfde bron hun werk
-- weer, net als vroeger).
--
-- Leerlingwerk blijft staan. De koppeling werk → les wordt geparkeerd in
-- submissions.class_assignment_id_052; draai je 052 later opnieuw, dan pakt die
-- haar weer op. De oude unieke indexen komen niet terug: er kunnen intussen
-- meer lessen per bron zijn, en de oude functies hebben ze niet nodig.
-- =============================================================================

BEGIN;

-- Dit bestand zet een versie van get_shared_class_album terug die altijd namen
-- meegeeft. Albums die zonder namen gedeeld zijn (054) mogen dat nooit doen.
DO $guard$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
              WHERE table_schema = 'public' AND table_name = 'class_assignments' AND column_name = 'share_show_names') THEN
    RAISE EXCEPTION 'Draai eerst supabase/rollbacks/054_album_without_names_rollback.sql';
  END IF;
END;
$guard$;

DROP TRIGGER IF EXISTS trg_link_submission_to_lesson ON public.submissions;
DROP FUNCTION IF EXISTS public.link_submission_to_lesson();
DROP FUNCTION IF EXISTS public.get_previous_lesson(UUID, UUID, UUID, TEXT, TEXT, TEXT);
DROP FUNCTION IF EXISTS public.reuse_assignment(UUID, BOOLEAN);
DROP FUNCTION IF EXISTS public.activate_assignment(UUID, UUID, UUID, TEXT, UUID, TEXT, BOOLEAN, TEXT);
DROP FUNCTION IF EXISTS public.activate_praatplaat_from_catalog(UUID, TEXT, TEXT, TEXT, TEXT, UUID, BOOLEAN, TEXT);
DROP FUNCTION IF EXISTS public.activate_lesson_card(UUID, UUID, BOOLEAN);
DROP FUNCTION IF EXISTS public.find_lesson_row(UUID, TEXT, TEXT, TEXT, UUID);
DROP FUNCTION IF EXISTS public.next_lesson_time(UUID);

DO $park$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
              WHERE table_schema = 'public' AND table_name = 'submissions' AND column_name = 'class_assignment_id') THEN
    ALTER TABLE public.submissions RENAME COLUMN class_assignment_id TO class_assignment_id_052;
  END IF;
END;
$park$;

CREATE OR REPLACE FUNCTION public.activate_assignment(p_class_id uuid, p_template_id uuid DEFAULT NULL::uuid, p_praatplaat_id uuid DEFAULT NULL::uuid, p_storyboard_ref text DEFAULT NULL::text, p_card_id uuid DEFAULT NULL::uuid, p_free_theme_id text DEFAULT NULL::text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
DECLARE
  v_assignment_id UUID;
  v_type TEXT;
  v_count INT;
BEGIN
  -- Valideer ownership van klas
  IF NOT EXISTS (
    SELECT 1 FROM public.classes WHERE id = p_class_id AND teacher_id = auth.uid()
  ) THEN
    RAISE EXCEPTION 'Klas niet gevonden of geen toegang';
  END IF;

  -- Valideer: precies één opdracht-type
  v_count := (CASE WHEN p_template_id IS NOT NULL THEN 1 ELSE 0 END)
           + (CASE WHEN p_praatplaat_id IS NOT NULL THEN 1 ELSE 0 END)
           + (CASE WHEN p_storyboard_ref IS NOT NULL THEN 1 ELSE 0 END)
           + (CASE WHEN p_free_theme_id IS NOT NULL THEN 1 ELSE 0 END);
  IF v_count <> 1 THEN
    RAISE EXCEPTION 'Precies één opdracht-type vereist';
  END IF;

  -- Bepaal type + valideer ownership van DB-resources
  IF p_template_id IS NOT NULL THEN
    v_type := 'template';
    -- Eigen template OF een systeem-template (teacher_id NULL, gedeeld)
    IF NOT EXISTS (
      SELECT 1 FROM public.templates
      WHERE id = p_template_id AND (teacher_id = auth.uid() OR teacher_id IS NULL)
    ) THEN
      RAISE EXCEPTION 'Template niet gevonden of geen toegang';
    END IF;
  ELSIF p_praatplaat_id IS NOT NULL THEN
    v_type := 'praatplaat';
    IF NOT EXISTS (
      SELECT 1 FROM public.praatplaten WHERE id = p_praatplaat_id AND teacher_id = auth.uid()
    ) THEN
      RAISE EXCEPTION 'Praatplaat niet gevonden of geen toegang';
    END IF;
  ELSIF p_storyboard_ref IS NOT NULL THEN
    v_type := 'storyboard';
    IF length(trim(p_storyboard_ref)) = 0 THEN
      RAISE EXCEPTION 'Ongeldige storyboard-referentie';
    END IF;
  ELSE
    v_type := 'free';
    IF length(trim(p_free_theme_id)) = 0 THEN
      RAISE EXCEPTION 'Ongeldige thema-referentie';
    END IF;
  END IF;

  -- Valideer ownership van de (optionele) opdrachtkaart
  IF p_card_id IS NOT NULL THEN
    IF NOT EXISTS (
      SELECT 1 FROM public.assignment_cards WHERE id = p_card_id AND teacher_id = auth.uid()
    ) THEN
      RAISE EXCEPTION 'Opdrachtkaart niet gevonden of geen toegang';
    END IF;
  END IF;

  -- Hervatten: bestaande rij voor (klas + bron) zoeken
  SELECT id INTO v_assignment_id
  FROM public.class_assignments
  WHERE class_id = p_class_id
    AND (
      (v_type = 'template'   AND template_id   = p_template_id) OR
      (v_type = 'praatplaat' AND praatplaat_id = p_praatplaat_id) OR
      (v_type = 'storyboard' AND storyboard_ref = p_storyboard_ref) OR
      (v_type = 'free'       AND free_theme_id  = p_free_theme_id)
    )
  LIMIT 1;

  IF v_assignment_id IS NOT NULL THEN
    UPDATE public.class_assignments
    SET is_active = TRUE, activated_at = NOW(), card_id = p_card_id
    WHERE id = v_assignment_id;
  ELSE
    INSERT INTO public.class_assignments (
      class_id, teacher_id, assignment_type, template_id, praatplaat_id, storyboard_ref, free_theme_id, card_id, is_active
    )
    VALUES (
      p_class_id, auth.uid(), v_type, p_template_id, p_praatplaat_id, p_storyboard_ref, p_free_theme_id, p_card_id, TRUE
    )
    RETURNING id INTO v_assignment_id;
  END IF;

  RETURN v_assignment_id;
END;
$function$;

CREATE OR REPLACE FUNCTION public.activate_praatplaat_from_catalog(p_class_id uuid, p_name text, p_theme_id text, p_location_id text, p_image_url text, p_card_id uuid DEFAULT NULL::uuid)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
DECLARE
  v_teacher UUID := auth.uid();
  v_pp_id UUID;
BEGIN
  PERFORM check_rate_limit('activate_pp_catalog', v_teacher::text, 30, 60);

  -- Valideer ownership van klas
  IF NOT EXISTS (
    SELECT 1 FROM public.classes WHERE id = p_class_id AND teacher_id = v_teacher
  ) THEN
    RAISE EXCEPTION 'Klas niet gevonden of geen toegang';
  END IF;

  -- Find-or-create: één praatplaat-instance per (klas + afbeelding)
  SELECT id INTO v_pp_id
  FROM public.praatplaten
  WHERE class_id = p_class_id AND teacher_id = v_teacher AND image_url = p_image_url
  LIMIT 1;

  IF v_pp_id IS NULL THEN
    INSERT INTO public.praatplaten (class_id, teacher_id, name, theme_id, location_id, image_url, is_active)
    VALUES (p_class_id, v_teacher, p_name, p_theme_id, p_location_id, p_image_url, TRUE)
    RETURNING id INTO v_pp_id;
  ELSE
    -- Bestaande instance: neem de (mogelijk gewijzigde) thema-keuze over.
    UPDATE public.praatplaten
    SET theme_id = p_theme_id,
        location_id = p_location_id,
        name = p_name
    WHERE id = v_pp_id;
  END IF;

  -- Activeer via de idempotente assignment-upsert
  RETURN activate_assignment(p_class_id, NULL, v_pp_id, NULL, p_card_id);
END;
$function$;

CREATE OR REPLACE FUNCTION public.activate_lesson_card(p_lesson_card_id uuid, p_class_id uuid)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_teacher UUID := auth.uid();
  v_lc public.lesson_cards%ROWTYPE;
  v_card_id UUID;
  v_card_title TEXT;
  v_card_bullets JSONB;
  v_assignment_id UUID;
BEGIN
  IF v_teacher IS NULL THEN
    RAISE EXCEPTION 'Niet ingelogd';
  END IF;

  PERFORM check_rate_limit('activate_lesson_card', v_teacher::text, 60, 60);

  -- Klas-ownership
  IF NOT EXISTS (
    SELECT 1 FROM public.classes WHERE id = p_class_id AND teacher_id = v_teacher
  ) THEN
    RAISE EXCEPTION 'Klas niet gevonden of geen toegang';
  END IF;

  -- Leskaart: eigen of ingebouwd
  SELECT * INTO v_lc
  FROM public.lesson_cards
  WHERE id = p_lesson_card_id
    AND (teacher_id = v_teacher OR teacher_id IS NULL)
  LIMIT 1;

  IF v_lc.id IS NULL THEN
    RAISE EXCEPTION 'Leskaart niet gevonden of geen toegang';
  END IF;

  -- Opdrachtkaart oplossen
  IF v_lc.card_id IS NOT NULL THEN
    -- Directe verwijzing (moet een docent-eigen kaart zijn)
    IF EXISTS (
      SELECT 1 FROM public.assignment_cards WHERE id = v_lc.card_id AND teacher_id = v_teacher
    ) THEN
      v_card_id := v_lc.card_id;
    ELSE
      v_card_id := NULL;
    END IF;
  ELSIF v_lc.card_inline IS NOT NULL THEN
    -- Inline kaart → find-or-create een docent-eigen assignment_cards-rij.
    -- Match op titel ÉN bullets (QA-7). Nieuwe rijen zijn AFGELEID.
    v_card_title := left(COALESCE(v_lc.card_inline->>'title', v_lc.title), 120);
    v_card_bullets := COALESCE(v_lc.card_inline->'bullets', '[]'::jsonb);

    SELECT id INTO v_card_id
    FROM public.assignment_cards
    WHERE teacher_id = v_teacher
      AND title = v_card_title
      AND bullets = v_card_bullets
    LIMIT 1;

    IF v_card_id IS NULL THEN
      INSERT INTO public.assignment_cards (teacher_id, title, bullets, is_derived)
      VALUES (v_teacher, v_card_title, v_card_bullets, TRUE)
      RETURNING id INTO v_card_id;
    END IF;
  ELSE
    v_card_id := NULL;
  END IF;

  -- Type-geleide delegatie naar bestaande activatie-RPC's
  IF v_lc.assignment_type = 'template' THEN
    v_assignment_id := activate_assignment(p_class_id, v_lc.template_id, NULL, NULL, v_card_id, NULL);
  ELSIF v_lc.assignment_type = 'praatplaat' THEN
    v_assignment_id := activate_praatplaat_from_catalog(
      p_class_id, v_lc.title, v_lc.pp_theme_id, v_lc.pp_location_id, v_lc.pp_image_url, v_card_id
    );
  ELSIF v_lc.assignment_type = 'storyboard' THEN
    v_assignment_id := activate_assignment(p_class_id, NULL, NULL, v_lc.storyboard_ref, v_card_id, NULL);
  ELSE
    v_assignment_id := activate_assignment(p_class_id, NULL, NULL, NULL, v_card_id, v_lc.free_theme_id);
  END IF;

  -- Preset toepassen (047): tijdsduur + plekken tonen. De teacher_id-klem is
  -- dubbel slot naast de ownership-checks hierboven.
  UPDATE public.class_assignments
  SET duration_label = COALESCE(v_lc.duration_label, duration_label),
      show_spots = CASE
        WHEN v_lc.assignment_type = 'praatplaat' THEN COALESCE(v_lc.show_spots, TRUE)
        ELSE show_spots
      END
  WHERE id = v_assignment_id
    AND teacher_id = v_teacher;

  RETURN v_assignment_id;
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_active_assignment(p_class_code text)
 RETURNS TABLE(assignment_type text, payload jsonb, card jsonb, class_id uuid, class_name text, peer_review jsonb)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  PERFORM check_rate_limit('get_assignment', 'code:' || p_class_code, 200, 60);

  RETURN QUERY
  SELECT
    ca.assignment_type,
    (CASE ca.assignment_type
      WHEN 'template' THEN jsonb_build_object(
        'template_id', t.id,
        'name', t.name,
        'description', t.description,
        'teacher_name', te.display_name,
        'composition_data', t.composition_data,
        'instructions', t.instructions,
        'lock_options', t.lock_options
      )
      WHEN 'praatplaat' THEN jsonb_build_object(
        'praatplaat_id', p.id,
        'name', p.name,
        'image_url', p.image_url,
        'theme_id', p.theme_id,
        'location_id', p.location_id
      )
      WHEN 'storyboard' THEN jsonb_build_object(
        'storyboard_ref', ca.storyboard_ref
      )
      WHEN 'free' THEN jsonb_build_object(
        'free_theme_id', ca.free_theme_id
      )
    END
      || jsonb_build_object(
        'duration_label', ca.duration_label,
        'students_type_title', ca.students_type_title,
        'show_spots', ca.show_spots
      )
    ) AS payload,
    CASE
      WHEN ca.card_id IS NOT NULL THEN jsonb_build_object(
        'title', ac.title,
        'bullets', ac.bullets
      )
      ELSE NULL
    END AS card,
    c.id AS class_id,
    c.name AS class_name,
    CASE
      WHEN ca.peer_review_enabled AND fc.id IS NOT NULL THEN jsonb_build_object(
        'enabled', TRUE,
        'card_title', fc.title,
        'chips', to_jsonb(fc.chips),
        'closes_at', ca.peer_review_closes_at
      )
      ELSE NULL
    END AS peer_review
  FROM public.class_assignments ca
  JOIN public.classes c ON c.id = ca.class_id
  LEFT JOIN public.templates t ON t.id = ca.template_id
  LEFT JOIN public.teachers te ON te.id = t.teacher_id
  LEFT JOIN public.praatplaten p ON p.id = ca.praatplaat_id
  LEFT JOIN public.assignment_cards ac ON ac.id = ca.card_id
  LEFT JOIN public.feedback_cards fc ON fc.id = ca.feedback_card_id
  WHERE c.code = p_class_code
    AND ca.is_active = TRUE;
END;
$function$;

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
    AND (
      (v_ca.assignment_type = 'praatplaat'
        AND (s.praatplaat_id = v_ca.praatplaat_id OR s.assignment_id = v_ca.praatplaat_id))
      OR (v_ca.assignment_type = 'template' AND s.assignment_id = v_ca.template_id)
      OR (v_ca.assignment_type = 'storyboard' AND s.assignment_ref = v_ca.storyboard_ref)
      OR (v_ca.assignment_type = 'free' AND s.assignment_ref = v_ca.free_theme_id)
    );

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
$function$;

CREATE OR REPLACE FUNCTION public.get_peer_review_batch(p_class_code text, p_own_submission_id uuid, p_batch_size integer DEFAULT 3)
 RETURNS TABLE(submission_id uuid, composition_name text, composition_data jsonb)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_class_id UUID;
  v_reviewed INT;
  v_remaining INT;
BEGIN
  PERFORM check_rate_limit('peer_batch', 'sub:' || p_own_submission_id::TEXT, 10, 60);

  SELECT s.class_id INTO v_class_id
  FROM public.submissions s
  JOIN public.classes c ON c.id = s.class_id
  WHERE s.id = p_own_submission_id AND c.code = TRIM(p_class_code);

  IF v_class_id IS NULL THEN
    RAISE EXCEPTION 'Inzending niet gevonden bij deze klas';
  END IF;

  -- Venster: toggle uit of timer verlopen → lege set (client toont nette melding)
  IF NOT peer_review_is_open(v_class_id) THEN
    RETURN;
  END IF;

  -- Quotum: maximaal 3 beoordeelde klasgenoten per leerling
  SELECT COUNT(DISTINCT pf.submission_id) INTO v_reviewed
  FROM public.peer_feedback pf
  WHERE pf.from_submission_id = p_own_submission_id;

  v_remaining := 3 - v_reviewed;
  IF v_remaining <= 0 THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT s.id, s.composition_name, s.composition_data
  FROM public.submissions s
  WHERE s.class_id = v_class_id
    AND s.id <> p_own_submission_id
    AND s.submitted_at IS NOT NULL
    AND NOT EXISTS (
      SELECT 1 FROM public.peer_feedback pf
      WHERE pf.submission_id = s.id AND pf.from_submission_id = p_own_submission_id
    )
  ORDER BY random()
  LIMIT LEAST(GREATEST(p_batch_size, 1), v_remaining);
END;
$function$;

GRANT EXECUTE ON FUNCTION public.activate_assignment(UUID, UUID, UUID, TEXT, UUID, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.activate_praatplaat_from_catalog(UUID, TEXT, TEXT, TEXT, TEXT, UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.activate_lesson_card(UUID, UUID) TO authenticated;

NOTIFY pgrst, 'reload schema';

COMMIT;
