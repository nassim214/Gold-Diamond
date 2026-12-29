-- FIX FOR "DUPLICATE KEY" ERROR
-- Run this in your Supabase SQL Editor

-- 1. Reset the ID counter to the maximum current ID
SELECT setval('products_id_seq', (SELECT MAX(id) FROM products));

-- 2. Verify the new value (optional)
SELECT currval('products_id_seq');
