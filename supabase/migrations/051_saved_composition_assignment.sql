-- 051 — Bewaarcode: bij welke opdracht hoort dit werk?
--
-- Opent een leerling oud werk met de bewaarcode, dan wist de app niet bij
-- welke opdracht het was ingeleverd en nam ze de opdracht van nu. Het werk
-- bleef dan wel bij de oude opdracht staan, maar de leerling zag dat niet.
-- `load_saved_composition` geeft daarom vier velden extra terug:
--   assignment_type, assignment_id (template/praatplaat),
--   assignment_ref (storyboard/thema), assignment_name (template/praatplaat).
--
-- Additief: de bestaande kolommen, de limiet (30 per minuut per code), de
-- termijn van 60 dagen en de rechten blijven gelijk. Een oudere app negeert de
-- nieuwe velden; een nieuwe app werkt ook zonder deze migratie.
-- Een ander resultaattype kan alleen met DROP + CREATE; dat gebeurt in één
-- transactie, dus de functie is nooit weg. Herhaald draaien mag.

BEGIN;

DROP FUNCTION IF EXISTS public.load_saved_composition(character varying);

CREATE FUNCTION public.load_saved_composition(p_save_code character varying)
 RETURNS TABLE(
   id uuid, student_name text, composition_name text, composition_data jsonb,
   last_updated_at timestamp with time zone, student_email text,
   feedback_sticker text, feedback_level smallint, feedback_text text,
   feedback_at timestamp with time zone, class_code text,
   assignment_type text, assignment_id uuid, assignment_ref text, assignment_name text
 )
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path = public
AS $function$
DECLARE
  v_normalized_code VARCHAR;
BEGIN
  v_normalized_code := UPPER(TRIM(p_save_code));

  -- Rate limit: max 30 lookups per minuut per code
  PERFORM check_rate_limit('load_save', 'code:' || v_normalized_code, 30, 60);

  RETURN QUERY
  SELECT
    s.id, s.student_name, s.composition_name,
    s.composition_data, s.last_updated_at, NULL::text AS student_email,
    s.feedback_sticker, s.feedback_level, s.feedback_text, s.feedback_at,
    c.code::TEXT AS class_code,
    -- Praatplaat-werk van vóór assignment_type heeft alleen praatplaat_id
    COALESCE(s.assignment_type::TEXT, CASE WHEN s.praatplaat_id IS NOT NULL THEN 'praatplaat' END),
    COALESCE(s.assignment_id, s.praatplaat_id),
    s.assignment_ref::TEXT,
    COALESCE(t.name::TEXT, p.name::TEXT)
  FROM public.submissions s
  LEFT JOIN public.classes c ON c.id = s.class_id
  LEFT JOIN public.templates t
    ON s.assignment_type = 'template' AND t.id = s.assignment_id
  LEFT JOIN public.praatplaten p
    ON p.id = COALESCE(s.praatplaat_id, CASE WHEN s.assignment_type = 'praatplaat' THEN s.assignment_id END)
  WHERE s.save_code = v_normalized_code
    AND (s.last_updated_at IS NULL OR s.last_updated_at > NOW() - INTERVAL '60 days');
END;
$function$;

REVOKE ALL ON FUNCTION public.load_saved_composition(character varying) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.load_saved_composition(character varying) TO anon, authenticated, service_role;

COMMIT;

NOTIFY pgrst, 'reload schema';
