-- ============================================================================
-- Migratie 052 — lessen met dezelfde bron in één klas gescheiden houden
--
-- Vóór deze migratie had een klas één opdracht-rij per bron (praatplaat,
-- storyboard, vrij thema, template). Twee lessen met dezelfde bron deelden
-- daardoor hun inzendingen, opdrachtkaart, tijdsduur en albumlink.
--
-- Nu krijgt elke les een eigen rij en onthoudt elke inzending bij welke rij ze
-- hoort:
--   class_assignments.lesson_key       waar de les vandaan komt ('lc:<leskaart>',
--                                      NULL = zelf samengesteld of van vóór 052)
--   submissions.class_assignment_id    de les waar het werk bij hoort
--
-- * Werkt met de vorige versie van de app, en de nieuwe app werkt zonder deze
--   migratie. De volgorde van uploaden en draaien maakt dus niet uit.
-- * submit_or_update_composition_v2 en load_saved_composition blijven bewust
--   ongemoeid (migratie 051): een trigger koppelt de inzending.
-- * Bestaande albumlinks blijven werken. Werk dat al door elkaar stond, kan
--   niet alsnog gesplitst worden.
-- * Herhaalbaar. Terugdraaien: supabase/rollbacks/052_separate_lessons_rollback.sql
-- ============================================================================

BEGIN;

-- --- 1. Kolommen + bestaand werk koppelen -------------------------------------

ALTER TABLE public.class_assignments ADD COLUMN IF NOT EXISTS lesson_key TEXT;

COMMENT ON COLUMN public.class_assignments.lesson_key IS
  'Herkomst van de les (052): lc:<leskaart-id>, of NULL = zelf samengesteld / van voor 052.';

DO $backfill$
DECLARE
  v_exists BOOLEAN;
  v_parked BOOLEAN;
BEGIN
  SELECT COALESCE(bool_or(column_name = 'class_assignment_id'), FALSE),
         COALESCE(bool_or(column_name = 'class_assignment_id_052'), FALSE)
    INTO v_exists, v_parked
    FROM information_schema.columns
   WHERE table_schema = 'public' AND table_name = 'submissions';

  -- Al gedraaid: niets koppelen, anders zou bewust ontkoppeld werk terugkomen
  IF v_exists THEN RETURN; END IF;

  IF v_parked THEN
    -- Eerder teruggedraaid: de bewaarde koppelingen weer in gebruik nemen
    ALTER TABLE public.submissions RENAME COLUMN class_assignment_id_052 TO class_assignment_id;
  ELSE
    ALTER TABLE public.submissions
      ADD COLUMN class_assignment_id UUID REFERENCES public.class_assignments(id) ON DELETE SET NULL;
  END IF;

  -- Tot nu toe was er precies één rij per bron, dus dit is eenduidig. (Na een
  -- eerdere terugdraai kunnen het er meer zijn: dan telt de laatste.)
  UPDATE public.submissions s
     SET class_assignment_id = (
       SELECT ca.id
         FROM public.class_assignments ca
        WHERE ca.class_id = s.class_id
          AND (s.assignment_type IS NULL OR s.assignment_type = ca.assignment_type)
          AND CASE ca.assignment_type
                WHEN 'template'   THEN ca.template_id = s.assignment_id
                WHEN 'praatplaat' THEN ca.praatplaat_id IN (s.praatplaat_id, s.assignment_id)
                WHEN 'storyboard' THEN ca.storyboard_ref = s.assignment_ref
                ELSE ca.free_theme_id = s.assignment_ref
              END
        ORDER BY ca.activated_at DESC
        LIMIT 1)
   WHERE s.class_assignment_id IS NULL
     AND s.class_id IS NOT NULL;
END;
$backfill$;

COMMENT ON COLUMN public.submissions.class_assignment_id IS
  'De les (class_assignments-rij) waar dit werk bij hoort (052). NULL = geen les, of de les is uit de lijst gehaald.';

CREATE INDEX IF NOT EXISTS idx_submissions_class_assignment
  ON public.submissions (class_assignment_id) WHERE class_assignment_id IS NOT NULL;

-- Eén rij per (klas + bron) geldt niet meer. Voor praatplaten blijft de index:
-- daar hoort bij elke les een eigen instance.
DROP INDEX IF EXISTS public.idx_class_assignments_uniq_template;
DROP INDEX IF EXISTS public.idx_class_assignments_uniq_storyboard;
DROP INDEX IF EXISTS public.idx_class_assignments_uniq_free;

-- --- 2. Inzendingen koppelen aan hun les --------------------------------------
-- De app zet het nummer van de les in composition_data.lessonId. De trigger
-- controleert het, legt het vast en haalt het weer uit de soundscape-data.
-- Zonder nummer (oude app): de actieve les met dezelfde bron, anders de laatste.

CREATE OR REPLACE FUNCTION public.link_submission_to_lesson()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_raw TEXT;
BEGIN
  IF jsonb_typeof(NEW.composition_data::jsonb) = 'object' AND NEW.composition_data::jsonb ? 'lessonId' THEN
    v_raw := NEW.composition_data::jsonb ->> 'lessonId';
    NEW.composition_data := NEW.composition_data::jsonb - 'lessonId';
  END IF;

  -- Bijwerken verhuist werk nooit naar een andere les
  IF TG_OP = 'UPDATE' THEN
    RETURN NEW;
  END IF;

  IF NEW.class_id IS NULL OR NEW.assignment_type IS NULL THEN
    RETURN NEW;
  END IF;

  SELECT ca.id INTO NEW.class_assignment_id
    FROM public.class_assignments ca
   WHERE ca.class_id = NEW.class_id
     AND ca.assignment_type = NEW.assignment_type
     AND CASE ca.assignment_type
           WHEN 'template'   THEN ca.template_id = NEW.assignment_id
           WHEN 'praatplaat' THEN ca.praatplaat_id = NEW.assignment_id
           WHEN 'storyboard' THEN ca.storyboard_ref = NEW.assignment_ref
           ELSE ca.free_theme_id = NEW.assignment_ref
         END
     AND (v_raw IS NULL OR ca.id::text = v_raw)
   ORDER BY ca.is_active DESC NULLS LAST, ca.activated_at DESC
   LIMIT 1;

  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.link_submission_to_lesson() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_link_submission_to_lesson ON public.submissions;
CREATE TRIGGER trg_link_submission_to_lesson
  BEFORE INSERT OR UPDATE OF composition_data ON public.submissions
  FOR EACH ROW EXECUTE FUNCTION public.link_submission_to_lesson();

-- --- 3. De vorige rij van een les zoeken (intern) -----------------------------
-- p_source: template-id, afbeelding, storyboard-ref of thema-id.
-- Leskaart: de rij met hetzelfde kenmerk. Een rij van vóór 052 heeft geen
-- kenmerk; die herkennen we aan de opdrachtkaart die de les zelf aanmaakte.

CREATE OR REPLACE FUNCTION public.find_lesson_row(
  p_class_id UUID, p_type TEXT, p_source TEXT, p_lesson_key TEXT, p_card_id UUID
)
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT ca.id
    FROM public.class_assignments ca
    LEFT JOIN public.praatplaten p ON p.id = ca.praatplaat_id
   WHERE ca.class_id = p_class_id
     AND ca.assignment_type = p_type
     AND p_source = CASE p_type
           WHEN 'template'   THEN ca.template_id::text
           WHEN 'praatplaat' THEN p.image_url
           WHEN 'storyboard' THEN ca.storyboard_ref
           ELSE ca.free_theme_id
         END
     AND (ca.lesson_key IS NOT DISTINCT FROM p_lesson_key
          OR (p_lesson_key IS NOT NULL AND ca.lesson_key IS NULL
              AND p_card_id IS NOT NULL AND ca.card_id = p_card_id))
   ORDER BY (ca.lesson_key IS NOT NULL) DESC, ca.activated_at DESC
   LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public.find_lesson_row(UUID, TEXT, TEXT, TEXT, UUID) FROM PUBLIC, anon, authenticated;

-- Tijdstip voor een les die nu klaargezet wordt: altijd later dan elke andere
-- les van de klas. "De laatste les" mag nooit van toeval afhangen. NOW() is
-- daar te zwak voor: dat is het begin van de transactie, dus wie op het slot
-- van de klas wachtte, kreeg een eerder tijdstip dan de les die net voorging.
-- Alleen aanroepen terwijl de klas-rij op slot staat.
CREATE OR REPLACE FUNCTION public.next_lesson_time(p_class_id UUID)
RETURNS TIMESTAMPTZ
LANGUAGE sql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT GREATEST(clock_timestamp(), MAX(ca.activated_at) + INTERVAL '1 microsecond')
    FROM public.class_assignments ca
   WHERE ca.class_id = p_class_id;
$$;
REVOKE ALL ON FUNCTION public.next_lesson_time(UUID) FROM PUBLIC, anon, authenticated;

-- --- 4. Klaarzetten ------------------------------------------------------------
-- Nieuwe parameters met een standaardwaarde: aanroepen van de vorige app
-- blijven werken. DROP is nodig omdat de signatuur verandert.

DROP FUNCTION IF EXISTS public.activate_assignment(UUID, UUID, UUID, TEXT, UUID, TEXT);
CREATE OR REPLACE FUNCTION public.activate_assignment(p_class_id uuid, p_template_id uuid DEFAULT NULL::uuid, p_praatplaat_id uuid DEFAULT NULL::uuid, p_storyboard_ref text DEFAULT NULL::text, p_card_id uuid DEFAULT NULL::uuid, p_free_theme_id text DEFAULT NULL::text, p_new_lesson boolean DEFAULT false, p_lesson_key text DEFAULT NULL::text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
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

  -- Dubbelklik of twee tabbladen: per klas één activatie tegelijk
  PERFORM 1 FROM public.classes WHERE id = p_class_id FOR UPDATE;

  -- Hervatten: de vorige rij van dezelfde les zoeken. Een praatplaat-instance
  -- hoort sinds 052 bij precies één les; de keuze is dan al gemaakt.
  IF v_type = 'praatplaat' THEN
    SELECT id INTO v_assignment_id
    FROM public.class_assignments
    WHERE class_id = p_class_id AND praatplaat_id = p_praatplaat_id
    LIMIT 1;
  ELSIF NOT COALESCE(p_new_lesson, FALSE) THEN
    v_assignment_id := find_lesson_row(
      p_class_id, v_type, COALESCE(p_template_id::text, p_storyboard_ref, p_free_theme_id),
      p_lesson_key, p_card_id
    );
  END IF;

  IF v_assignment_id IS NOT NULL THEN
    UPDATE public.class_assignments
    SET is_active = TRUE, activated_at = next_lesson_time(p_class_id), card_id = p_card_id,
        lesson_key = COALESCE(p_lesson_key, lesson_key)
    WHERE id = v_assignment_id;
  ELSE
    INSERT INTO public.class_assignments (
      class_id, teacher_id, assignment_type, template_id, praatplaat_id, storyboard_ref, free_theme_id, card_id, is_active, lesson_key, activated_at
    )
    VALUES (
      p_class_id, auth.uid(), v_type, p_template_id, p_praatplaat_id, p_storyboard_ref, p_free_theme_id, p_card_id, TRUE, p_lesson_key, next_lesson_time(p_class_id)
    )
    RETURNING id INTO v_assignment_id;
  END IF;

  RETURN v_assignment_id;
END;
$function$;
REVOKE ALL ON FUNCTION public.activate_assignment(UUID, UUID, UUID, TEXT, UUID, TEXT, BOOLEAN, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.activate_assignment(UUID, UUID, UUID, TEXT, UUID, TEXT, BOOLEAN, TEXT) TO authenticated, service_role;

DROP FUNCTION IF EXISTS public.activate_praatplaat_from_catalog(UUID, TEXT, TEXT, TEXT, TEXT, UUID);
CREATE OR REPLACE FUNCTION public.activate_praatplaat_from_catalog(p_class_id uuid, p_name text, p_theme_id text, p_location_id text, p_image_url text, p_card_id uuid DEFAULT NULL::uuid, p_new_lesson boolean DEFAULT false, p_lesson_key text DEFAULT NULL::text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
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

  PERFORM 1 FROM public.classes WHERE id = p_class_id FOR UPDATE;

  -- Find-or-create: één praatplaat-instance per les (was: per klas + afbeelding).
  -- Daardoor scheiden ook het gedeelde bord en de plekken zich vanzelf.
  IF NOT COALESCE(p_new_lesson, FALSE) THEN
    SELECT ca.praatplaat_id INTO v_pp_id
    FROM public.class_assignments ca
    WHERE ca.id = find_lesson_row(p_class_id, 'praatplaat', p_image_url, p_lesson_key, p_card_id);

    -- Losse instance (nog nooit klaargezet, geen werk): gewoon gebruiken
    IF v_pp_id IS NULL THEN
      SELECT p.id INTO v_pp_id
      FROM public.praatplaten p
      WHERE p.class_id = p_class_id AND p.teacher_id = v_teacher AND p.image_url = p_image_url
        AND NOT EXISTS (SELECT 1 FROM public.class_assignments ca WHERE ca.praatplaat_id = p.id)
        AND NOT EXISTS (SELECT 1 FROM public.submissions s WHERE s.praatplaat_id = p.id OR s.assignment_id = p.id)
      LIMIT 1;
    END IF;
  END IF;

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
  RETURN activate_assignment(p_class_id, NULL, v_pp_id, NULL, p_card_id, NULL, p_new_lesson, p_lesson_key);
END;
$function$;
REVOKE ALL ON FUNCTION public.activate_praatplaat_from_catalog(UUID, TEXT, TEXT, TEXT, TEXT, UUID, BOOLEAN, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.activate_praatplaat_from_catalog(UUID, TEXT, TEXT, TEXT, TEXT, UUID, BOOLEAN, TEXT) TO authenticated, service_role;

DROP FUNCTION IF EXISTS public.activate_lesson_card(UUID, UUID);
CREATE OR REPLACE FUNCTION public.activate_lesson_card(
  p_lesson_card_id UUID,
  p_class_id UUID,
  p_new_lesson BOOLEAN DEFAULT FALSE
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_teacher UUID := auth.uid();
  v_lc public.lesson_cards%ROWTYPE;
  v_card_id UUID;
  v_card_title TEXT;
  v_card_bullets JSONB;
  v_assignment_id UUID;
  v_key TEXT;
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

  -- 052: het kenmerk van deze les. Twee leskaarten met dezelfde bron krijgen
  -- zo elk hun eigen rij.
  v_key := 'lc:' || v_lc.id::text;

  -- Type-geleide delegatie naar bestaande activatie-RPC's
  IF v_lc.assignment_type = 'template' THEN
    v_assignment_id := activate_assignment(p_class_id, v_lc.template_id, NULL, NULL, v_card_id, NULL, p_new_lesson, v_key);
  ELSIF v_lc.assignment_type = 'praatplaat' THEN
    v_assignment_id := activate_praatplaat_from_catalog(
      p_class_id, v_lc.title, v_lc.pp_theme_id, v_lc.pp_location_id, v_lc.pp_image_url, v_card_id, p_new_lesson, v_key
    );
  ELSIF v_lc.assignment_type = 'storyboard' THEN
    v_assignment_id := activate_assignment(p_class_id, NULL, NULL, v_lc.storyboard_ref, v_card_id, NULL, p_new_lesson, v_key);
  ELSE
    v_assignment_id := activate_assignment(p_class_id, NULL, NULL, NULL, v_card_id, v_lc.free_theme_id, p_new_lesson, v_key);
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
$$;
REVOKE ALL ON FUNCTION public.activate_lesson_card(UUID, UUID, BOOLEAN) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.activate_lesson_card(UUID, UUID, BOOLEAN) TO authenticated, service_role;

-- --- 5. "Verder met de vorige" of "nieuwe les" ---------------------------------

-- Is deze les hier al eens gedaan, en is er werk ingeleverd?
CREATE OR REPLACE FUNCTION public.get_previous_lesson(
  p_class_id UUID,
  p_lesson_card_id UUID DEFAULT NULL,
  p_template_id UUID DEFAULT NULL,
  p_image_url TEXT DEFAULT NULL,
  p_storyboard_ref TEXT DEFAULT NULL,
  p_free_theme_id TEXT DEFAULT NULL
)
RETURNS TABLE (assignment_id UUID, activated_at TIMESTAMPTZ, submission_count INT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
#variable_conflict use_column
DECLARE
  v_teacher UUID := auth.uid();
  v_lc public.lesson_cards%ROWTYPE;
  v_type TEXT;
  v_source TEXT;
  v_key TEXT;
  v_card UUID;
  v_row UUID;
BEGIN
  IF v_teacher IS NULL THEN
    RAISE EXCEPTION 'Niet ingelogd';
  END IF;
  PERFORM check_rate_limit('get_previous_lesson', v_teacher::text, 60, 60);

  IF NOT EXISTS (SELECT 1 FROM public.classes c WHERE c.id = p_class_id AND c.teacher_id = v_teacher) THEN
    RAISE EXCEPTION 'Klas niet gevonden of geen toegang';
  END IF;

  IF p_lesson_card_id IS NOT NULL THEN
    SELECT * INTO v_lc FROM public.lesson_cards lc
     WHERE lc.id = p_lesson_card_id AND (lc.teacher_id = v_teacher OR lc.teacher_id IS NULL);
    IF v_lc.id IS NULL THEN RETURN; END IF;
    v_type := v_lc.assignment_type;
    v_source := CASE v_type
      WHEN 'template'   THEN v_lc.template_id::text
      WHEN 'praatplaat' THEN v_lc.pp_image_url
      WHEN 'storyboard' THEN v_lc.storyboard_ref
      ELSE v_lc.free_theme_id END;
    v_key := 'lc:' || v_lc.id::text;
    -- Zelfde kaart als activate_lesson_card zou koppelen (zonder hem aan te maken)
    SELECT ac.id INTO v_card FROM public.assignment_cards ac
     WHERE ac.teacher_id = v_teacher
       AND CASE WHEN v_lc.card_id IS NOT NULL THEN ac.id = v_lc.card_id
                ELSE v_lc.card_inline IS NOT NULL
                     AND ac.title = left(COALESCE(v_lc.card_inline->>'title', v_lc.title), 120)
                     AND ac.bullets = COALESCE(v_lc.card_inline->'bullets', '[]'::jsonb) END
     LIMIT 1;
  ELSE
    v_type := CASE WHEN p_template_id IS NOT NULL THEN 'template'
                   WHEN p_image_url IS NOT NULL THEN 'praatplaat'
                   WHEN p_storyboard_ref IS NOT NULL THEN 'storyboard'
                   ELSE 'free' END;
    v_source := COALESCE(p_template_id::text, p_image_url, p_storyboard_ref, p_free_theme_id);
  END IF;

  v_row := find_lesson_row(p_class_id, v_type, v_source, v_key, v_card);
  IF v_row IS NULL THEN RETURN; END IF;

  RETURN QUERY
  SELECT ca.id, ca.activated_at,
         (SELECT count(*)::int FROM public.submissions s
           WHERE s.class_assignment_id = ca.id AND s.submitted_at IS NOT NULL)
    FROM public.class_assignments ca
   WHERE ca.id = v_row;
END;
$$;
REVOKE ALL ON FUNCTION public.get_previous_lesson(UUID, UUID, UUID, TEXT, TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_previous_lesson(UUID, UUID, UUID, TEXT, TEXT, TEXT) TO authenticated, service_role;

-- "Opnieuw gebruiken" bij een eerdere opdracht: precies díé rij hervatten, of
-- er een nieuwe les met dezelfde instellingen van maken.
CREATE OR REPLACE FUNCTION public.reuse_assignment(p_assignment_id UUID, p_new_lesson BOOLEAN DEFAULT FALSE)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_teacher UUID := auth.uid();
  v_ca public.class_assignments%ROWTYPE;
  v_pp UUID;
  v_id UUID;
BEGIN
  IF v_teacher IS NULL THEN
    RAISE EXCEPTION 'Niet ingelogd';
  END IF;
  PERFORM check_rate_limit('reuse_assignment', v_teacher::text, 30, 60);

  SELECT ca.* INTO v_ca
    FROM public.class_assignments ca
    JOIN public.classes c ON c.id = ca.class_id
   WHERE ca.id = p_assignment_id AND c.teacher_id = v_teacher;
  IF v_ca.id IS NULL THEN
    RAISE EXCEPTION 'Opdracht niet gevonden of geen toegang';
  END IF;

  PERFORM 1 FROM public.classes WHERE id = v_ca.class_id FOR UPDATE;

  IF NOT COALESCE(p_new_lesson, FALSE) THEN
    UPDATE public.class_assignments SET is_active = TRUE, activated_at = next_lesson_time(v_ca.class_id) WHERE id = v_ca.id;
    RETURN v_ca.id;
  END IF;

  IF v_ca.praatplaat_id IS NOT NULL THEN
    INSERT INTO public.praatplaten (class_id, teacher_id, name, theme_id, location_id, image_url, is_active)
    SELECT p.class_id, p.teacher_id, p.name, p.theme_id, p.location_id, p.image_url, TRUE
      FROM public.praatplaten p WHERE p.id = v_ca.praatplaat_id
    RETURNING id INTO v_pp;
  END IF;

  INSERT INTO public.class_assignments (
    class_id, teacher_id, assignment_type, template_id, praatplaat_id, storyboard_ref, free_theme_id,
    card_id, duration_label, students_type_title, show_spots, lesson_key, is_active, activated_at
  )
  VALUES (
    v_ca.class_id, v_teacher, v_ca.assignment_type, v_ca.template_id, v_pp, v_ca.storyboard_ref, v_ca.free_theme_id,
    v_ca.card_id, v_ca.duration_label, v_ca.students_type_title, v_ca.show_spots, v_ca.lesson_key, TRUE, next_lesson_time(v_ca.class_id)
  )
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;
REVOKE ALL ON FUNCTION public.reuse_assignment(UUID, BOOLEAN) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.reuse_assignment(UUID, BOOLEAN) TO authenticated, service_role;

-- --- 6. Lezen: opdracht voor de leerling, album, klasgenoten -------------------

CREATE OR REPLACE FUNCTION public.get_active_assignment(p_class_code text)
 RETURNS TABLE(assignment_type text, payload jsonb, card jsonb, class_id uuid, class_name text, peer_review jsonb)
 LANGUAGE plpgsql
 SECURITY DEFINER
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
        'show_spots', ca.show_spots,
        -- 052: het nummer van deze les; de app geeft het bij het inleveren terug
        'lesson_id', ca.id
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

CREATE OR REPLACE FUNCTION public.get_peer_review_batch(p_class_code text, p_own_submission_id uuid, p_batch_size integer DEFAULT 3)
 RETURNS TABLE(submission_id uuid, composition_name text, composition_data jsonb)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_class_id UUID;
  v_lesson_id UUID;
  v_reviewed INT;
  v_remaining INT;
BEGIN
  PERFORM check_rate_limit('peer_batch', 'sub:' || p_own_submission_id::TEXT, 10, 60);

  SELECT s.class_id, s.class_assignment_id INTO v_class_id, v_lesson_id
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
    -- 052: alleen klasgenoten uit dezelfde les
    AND s.class_assignment_id IS NOT DISTINCT FROM v_lesson_id
    AND NOT EXISTS (
      SELECT 1 FROM public.peer_feedback pf
      WHERE pf.submission_id = s.id AND pf.from_submission_id = p_own_submission_id
    )
  ORDER BY random()
  LIMIT LEAST(GREATEST(p_batch_size, 1), v_remaining);
END;
$function$;

NOTIFY pgrst, 'reload schema';

COMMIT;
