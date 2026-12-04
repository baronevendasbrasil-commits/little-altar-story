CREATE TABLE public.campaign_orders (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 request_id uuid NOT NULL UNIQUE,
 access_hash text NOT NULL UNIQUE,
 webhook_hash text NOT NULL UNIQUE,
 amount_cents integer NOT NULL CHECK (amount_cents > 0 AND amount_cents <= 5000000),
 customer_name text NOT NULL,
 customer_email text NOT NULL,
 customer_phone text NOT NULL,
 delivery jsonb,
 public_support boolean NOT NULL DEFAULT false,
 provider_id text UNIQUE,
 pix_code text,
 expires_at timestamptz,
 status text NOT NULL DEFAULT 'CREATING',
 confirmed boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.campaign_orders TO service_role;
ALTER TABLE public.campaign_orders ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.campaign_payment_summary() RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 SELECT jsonb_build_object(
  'raisedCents', COALESCE((SELECT sum(amount_cents) FROM public.campaign_orders WHERE confirmed AND status = 'PAID'), 0),
  'donors', (SELECT count(*) FROM public.campaign_orders WHERE confirmed AND status = 'PAID'),
  'supporters', COALESCE((SELECT jsonb_agg(jsonb_build_object('name', customer_name, 'amount', amount_cents / 100.0, 'message', null)) FROM (SELECT customer_name, amount_cents FROM public.campaign_orders WHERE confirmed AND status = 'PAID' AND public_support ORDER BY updated_at DESC LIMIT 20) recent), '[]'::jsonb)
 );
$$;
REVOKE ALL ON FUNCTION public.campaign_payment_summary() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.campaign_payment_summary() TO anon, authenticated, service_role;