CREATE FUNCTION public.confirm_campaign_payment(p_order_id uuid, p_provider_id text, p_amount_cents integer, p_status text) RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE current_order public.campaign_orders;
BEGIN
 SELECT * INTO current_order FROM public.campaign_orders WHERE id = p_order_id FOR UPDATE;
 IF NOT FOUND OR current_order.provider_id IS DISTINCT FROM p_provider_id OR current_order.amount_cents IS DISTINCT FROM p_amount_cents THEN RAISE EXCEPTION 'Payment mismatch'; END IF;
 IF p_status NOT IN ('PENDING','PAID','REFUNDED','REFUSED','CHARGEBACK','PRECHARGEBACK','EXPIRED','ERROR','FAILED') THEN RAISE EXCEPTION 'Invalid status'; END IF;
 IF p_status = 'PENDING' AND current_order.status NOT IN ('CREATING','PENDING') THEN RETURN current_order.status; END IF;
 IF current_order.status IS DISTINCT FROM p_status OR current_order.confirmed IS DISTINCT FROM (p_status = 'PAID') THEN
  UPDATE public.campaign_orders SET status = p_status, confirmed = (p_status = 'PAID'), updated_at = now() WHERE id = p_order_id;
 END IF;
 RETURN p_status;
END;
$$;
REVOKE ALL ON FUNCTION public.confirm_campaign_payment(uuid,text,integer,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.confirm_campaign_payment(uuid,text,integer,text) TO service_role;