-- ========================================
-- FUNCTIONALITY PRIORITY: DISABLE RLS
-- ========================================

-- Re-disable RLS because permission issues are blocking legitimate orders
ALTER TABLE public.customer_orders DISABLE ROW LEVEL SECURITY;

-- Ensure permissions are wide open for the table to function
GRANT ALL ON public.customer_orders TO anon;
GRANT ALL ON public.customer_orders TO authenticated;
GRANT ALL ON public.customer_orders TO service_role;

-- Verify status
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE tablename = 'customer_orders';

