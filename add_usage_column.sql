-- Add usage column for "How to Use" instructions
ALTER TABLE products ADD COLUMN IF NOT EXISTS usage TEXT;

-- Update existing rows to have default usage text (optional)
UPDATE products SET usage = 'Step 1: Clean the area.\nStep 2: Apply product.\nStep 3: Wait for results.' WHERE usage IS NULL;
