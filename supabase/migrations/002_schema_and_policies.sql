-- Create products table if it doesn't exist
create table if not exists public.products (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  brand text not null default 'Zam Zam',
  category text not null default 'shoes',
  price numeric not null default 0,
  description text not null default '',
  colors text[] not null default array[]::text[],
  sizes text[] not null default array[]::text[],
  stock integer not null default 0,
  featured boolean not null default false,
  images text[] not null default array[]::text[]
);

-- Enable RLS on products table
alter table public.products enable row level security;

-- Drop existing policies to prevent duplicate policy creation errors
drop policy if exists "Allow public read access" on public.products;
drop policy if exists "Allow authenticated CRUD access" on public.products;

-- Create policies for public.products
create policy "Allow public read access" on public.products
  for select using (true);

create policy "Allow authenticated CRUD access" on public.products
  for all using (auth.role() = 'authenticated');

-- Policies for Supabase Storage (assuming bucket 'products' exists)
-- Drop existing policies on storage.objects to prevent duplicate policy creation errors
drop policy if exists "Allow public image download" on storage.objects;
drop policy if exists "Allow authenticated image upload" on storage.objects;
drop policy if exists "Allow authenticated image update" on storage.objects;
drop policy if exists "Allow authenticated image delete" on storage.objects;

-- Create policies for storage.objects
create policy "Allow public image download" on storage.objects
  for select using (bucket_id = 'products');

create policy "Allow authenticated image upload" on storage.objects
  for insert with check (bucket_id = 'products' and auth.role() = 'authenticated');

create policy "Allow authenticated image update" on storage.objects
  for update using (bucket_id = 'products' and auth.role() = 'authenticated');

create policy "Allow authenticated image delete" on storage.objects
  for delete using (bucket_id = 'products' and auth.role() = 'authenticated');
