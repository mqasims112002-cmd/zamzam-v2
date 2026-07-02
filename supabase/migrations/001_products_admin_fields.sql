alter table if exists public.products
  add column if not exists brand text,
  add column if not exists category text,
  add column if not exists price numeric,
  add column if not exists description text,
  add column if not exists colors text[],
  add column if not exists sizes text[],
  add column if not exists stock integer,
  add column if not exists featured boolean default false,
  add column if not exists images text[];

update public.products
set category = coalesce(category, 'shoes'),
    brand = coalesce(brand, 'Zam Zam'),
    price = coalesce(price, 0),
    description = coalesce(description, ''),
    colors = coalesce(colors, array[]::text[]),
    sizes = coalesce(sizes, array[]::text[]),
    stock = coalesce(stock, 0),
    featured = coalesce(featured, false),
    images = coalesce(images, array[]::text[])
where id is not null;
