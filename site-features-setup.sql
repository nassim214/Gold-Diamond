-- moncefpro — optional Supabase columns/tables for new features
-- Run in Supabase SQL Editor if you want DB-backed promos/reviews

-- 1) Stock on products
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS stock integer DEFAULT 50;

-- 2) Promo fields on orders
ALTER TABLE public.customer_orders ADD COLUMN IF NOT EXISTS coupon_code text;
ALTER TABLE public.customer_orders ADD COLUMN IF NOT EXISTS discount_amount numeric DEFAULT 0;

-- 3) Promo codes table (optional — app also works with localStorage)
CREATE TABLE IF NOT EXISTS public.promo_codes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code text UNIQUE NOT NULL,
    type text NOT NULL DEFAULT 'percent',
    value numeric NOT NULL DEFAULT 10,
    min_order numeric DEFAULT 0,
    active boolean DEFAULT true,
    created_at timestamptz DEFAULT now()
);

-- 4) Product reviews table (optional — app also works with localStorage)
CREATE TABLE IF NOT EXISTS public.product_reviews (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id integer NOT NULL,
    author text NOT NULL,
    rating numeric NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment text,
    approved boolean DEFAULT false,
    created_at timestamptz DEFAULT now()
);

-- 5) Store settings (notifications, etc.)
CREATE TABLE IF NOT EXISTS public.store_settings (
    key text PRIMARY KEY,
    value jsonb NOT NULL DEFAULT '{}'::jsonb,
    updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "store_settings_public_read" ON public.store_settings;
CREATE POLICY "store_settings_public_read" ON public.store_settings
    FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "store_settings_public_write" ON public.store_settings;
CREATE POLICY "store_settings_public_write" ON public.store_settings
    FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

GRANT ALL ON public.store_settings TO anon, authenticated, service_role;

-- 6) Ozon Express tracking on orders
ALTER TABLE public.customer_orders ADD COLUMN IF NOT EXISTS ozon_tracking text;
ALTER TABLE public.customer_orders ADD COLUMN IF NOT EXISTS ozon_city_id integer;
ALTER TABLE public.customer_orders ADD COLUMN IF NOT EXISTS ozon_sent_at timestamptz;

GRANT ALL ON public.promo_codes TO anon, authenticated, service_role;
GRANT ALL ON public.product_reviews TO anon, authenticated, service_role;
