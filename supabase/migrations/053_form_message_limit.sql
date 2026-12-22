-- 053: rem op het hulp- en foutformulier
--
-- Het formulier werkt zonder inlog. De Edge Function `formulier` vraagt hier
-- eerst of er nog een bericht verstuurd mag worden. Alleen de function kan dit
-- aanroepen (service_role); bezoekers niet.
--
-- Grenzen: 10 per 10 minuten per netwerk (een school deelt één adres),
-- 30 per uur en 100 per dag voor iedereen samen.
-- p_network is een onleesbaar gemaakt adres (HMAC), nooit het echte IP-adres.
-- Het bericht zelf komt niet in de database.
--
-- Additief en herhaalbaar; de huidige app merkt er niets van.
-- Oude tellingen (> 1 dag) ruimt cleanup_expired_data() op (036).

CREATE OR REPLACE FUNCTION public.take_form_message_slot(p_network TEXT)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_action CONSTANT TEXT := 'form_message';
  v_network TEXT := 'net:' || left(COALESCE(NULLIF(trim(p_network), ''), 'unknown'), 64);
BEGIN
  -- Eén tegelijk, anders glippen gelijktijdige berichten langs de grens
  PERFORM pg_advisory_xact_lock(hashtext(v_action));

  IF (SELECT count(*) FROM public.rate_limits
       WHERE action = v_action AND identifier = v_network
         AND created_at > NOW() - INTERVAL '10 minutes') >= 10
     OR (SELECT count(*) FROM public.rate_limits
       WHERE action = v_action AND created_at > NOW() - INTERVAL '1 hour') >= 30
     OR (SELECT count(*) FROM public.rate_limits
       WHERE action = v_action AND created_at > NOW() - INTERVAL '1 day') >= 100
  THEN
    RETURN FALSE;
  END IF;

  INSERT INTO public.rate_limits (action, identifier) VALUES (v_action, v_network);
  RETURN TRUE;
END;
$$;

REVOKE ALL ON FUNCTION public.take_form_message_slot(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.take_form_message_slot(TEXT) TO service_role;
