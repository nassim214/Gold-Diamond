-- Drop existing policies if they exist (to clean up)
drop policy if exists "Public Read Products" on storage.objects;
drop policy if exists "Authenticated Upload Products" on storage.objects;
drop policy if exists "Authenticated Delete Products" on storage.objects;

-- Allow Public READ access to any file in 'products' bucket
create policy "Public Read Products"
on storage.objects for select
using ( bucket_id = 'products' );

-- Allow Authenticated Users to UPLOAD files to 'products' bucket
create policy "Authenticated Upload Products"
on storage.objects for insert
with check ( bucket_id = 'products' and auth.role() = 'authenticated' );

-- Allow Authenticated Users to DELETE files (optional, for cleanup)
create policy "Authenticated Delete Products"
on storage.objects for delete
using ( bucket_id = 'products' and auth.role() = 'authenticated' );
