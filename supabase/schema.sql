-- =====================================================================
-- Apolo Stylo: esquema del catálogo para Supabase
-- Ejecutar completo en Supabase > SQL Editor. Se puede volver a correr:
-- usa "if not exists" y recrea las políticas.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. Administradores
-- ---------------------------------------------------------------------
-- Un usuario de Supabase Auth es admin si su id está en esta tabla.
-- Se cargan a mano desde el SQL Editor (ver instrucciones al final).

create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Devuelve true si el usuario que hace la consulta es admin.
-- "security definer" permite leer admins sin abrirle esa tabla a nadie.
-- Vive en un esquema privado para que no se pueda llamar desde la API.
create schema if not exists privado;
revoke all on schema privado from public;
grant usage on schema privado to anon, authenticated, service_role;

create or replace function privado.es_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = (select auth.uid())
  );
$$;

revoke all on function privado.es_admin() from public;
grant execute on function privado.es_admin() to anon, authenticated, service_role;


-- ---------------------------------------------------------------------
-- 2. Tablas del catálogo
-- ---------------------------------------------------------------------

create table if not exists public.marcas (
  id         uuid primary key default gen_random_uuid(),
  nombre     text not null,
  slug       text not null unique,
  logo_url   text,
  orden      integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.categorias (
  id         uuid primary key default gen_random_uuid(),
  nombre     text not null,
  slug       text not null unique,
  orden      integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.productos (
  id           uuid primary key default gen_random_uuid(),
  nombre       text not null,
  slug         text not null unique,
  marca_id     uuid references public.marcas (id) on delete restrict,
  categoria_id uuid references public.categorias (id) on delete set null,
  descripcion  text,
  -- Extra respecto del pedido original: la web ya muestra notas olfativas.
  notas        text[] not null default '{}',
  imagenes     text[] not null default '{}',
  destacado    boolean not null default false,
  activo       boolean not null default true,
  orden        integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.presentaciones (
  id          uuid primary key default gen_random_uuid(),
  producto_id uuid not null references public.productos (id) on delete cascade,
  -- null = frasco completo con mililitros todavía sin cargar.
  ml          integer check (ml is null or ml > 0),
  precio      numeric(12, 2) not null check (precio >= 0),
  stock       integer not null default 0 check (stock >= 0),
  unique nulls not distinct (producto_id, ml)
);

-- Si la tabla ya existía con la regla anterior, la reemplaza: una sola
-- presentación sin ml por producto.
alter table public.presentaciones
  drop constraint if exists presentaciones_producto_id_ml_key;
alter table public.presentaciones
  add constraint presentaciones_producto_id_ml_key
  unique nulls not distinct (producto_id, ml);

create index if not exists productos_marca_idx      on public.productos (marca_id);
create index if not exists productos_categoria_idx  on public.productos (categoria_id);
create index if not exists productos_activo_idx     on public.productos (activo, orden);
create index if not exists presentaciones_prod_idx  on public.presentaciones (producto_id);

-- updated_at automático en productos
create or replace function public.tocar_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists productos_updated_at on public.productos;
create trigger productos_updated_at
  before update on public.productos
  for each row execute function public.tocar_updated_at();


-- ---------------------------------------------------------------------
-- 3. Row Level Security
-- ---------------------------------------------------------------------
-- Lectura pública: marcas, categorías, productos activos y las
-- presentaciones de productos activos. Los admins ven todo.
-- Escritura: solo usuarios autenticados que estén en admins.

alter table public.admins         enable row level security;
alter table public.marcas         enable row level security;
alter table public.categorias     enable row level security;
alter table public.productos      enable row level security;
alter table public.presentaciones enable row level security;

-- Permisos de tabla. Definen qué operaciones puede intentar cada rol; RLS
-- define después sobre qué filas. Se sacan los que vienen por defecto
-- (incluye TRUNCATE, que RLS no controla).
revoke all on
  public.admins, public.marcas, public.categorias,
  public.productos, public.presentaciones
  from anon, authenticated;

grant select on
  public.marcas, public.categorias, public.productos, public.presentaciones
  to anon, authenticated;

grant insert, update, delete on
  public.marcas, public.categorias, public.productos, public.presentaciones
  to authenticated;

grant select on public.admins to authenticated;

-- service_role: solo lo usa el script de migración.
grant select, insert, update, delete on
  public.admins, public.marcas, public.categorias,
  public.productos, public.presentaciones
  to service_role;

-- admins: cada usuario puede ver solo su propia fila (para saber si es admin).
-- No hay políticas de escritura: se administra desde el SQL Editor.
drop policy if exists "admins: ver la propia fila" on public.admins;
create policy "admins: ver la propia fila" on public.admins
  for select to authenticated
  using (user_id = (select auth.uid()));

-- marcas
drop policy if exists "marcas: lectura pública" on public.marcas;
create policy "marcas: lectura pública" on public.marcas
  for select to anon, authenticated using (true);

drop policy if exists "marcas: alta admin" on public.marcas;
create policy "marcas: alta admin" on public.marcas
  for insert to authenticated with check ((select privado.es_admin()));

drop policy if exists "marcas: edición admin" on public.marcas;
create policy "marcas: edición admin" on public.marcas
  for update to authenticated
  using ((select privado.es_admin())) with check ((select privado.es_admin()));

drop policy if exists "marcas: baja admin" on public.marcas;
create policy "marcas: baja admin" on public.marcas
  for delete to authenticated using ((select privado.es_admin()));

-- categorias
drop policy if exists "categorias: lectura pública" on public.categorias;
create policy "categorias: lectura pública" on public.categorias
  for select to anon, authenticated using (true);

drop policy if exists "categorias: alta admin" on public.categorias;
create policy "categorias: alta admin" on public.categorias
  for insert to authenticated with check ((select privado.es_admin()));

drop policy if exists "categorias: edición admin" on public.categorias;
create policy "categorias: edición admin" on public.categorias
  for update to authenticated
  using ((select privado.es_admin())) with check ((select privado.es_admin()));

drop policy if exists "categorias: baja admin" on public.categorias;
create policy "categorias: baja admin" on public.categorias
  for delete to authenticated using ((select privado.es_admin()));

-- productos
drop policy if exists "productos: lectura de activos" on public.productos;
create policy "productos: lectura de activos" on public.productos
  for select to anon, authenticated
  using (activo or (select privado.es_admin()));

drop policy if exists "productos: alta admin" on public.productos;
create policy "productos: alta admin" on public.productos
  for insert to authenticated with check ((select privado.es_admin()));

drop policy if exists "productos: edición admin" on public.productos;
create policy "productos: edición admin" on public.productos
  for update to authenticated
  using ((select privado.es_admin())) with check ((select privado.es_admin()));

drop policy if exists "productos: baja admin" on public.productos;
create policy "productos: baja admin" on public.productos
  for delete to authenticated using ((select privado.es_admin()));

-- presentaciones: visibles si su producto está activo
drop policy if exists "presentaciones: lectura de activos" on public.presentaciones;
create policy "presentaciones: lectura de activos" on public.presentaciones
  for select to anon, authenticated
  using (
    exists (
      select 1 from public.productos p
      where p.id = producto_id and p.activo
    )
    or (select privado.es_admin())
  );

drop policy if exists "presentaciones: alta admin" on public.presentaciones;
create policy "presentaciones: alta admin" on public.presentaciones
  for insert to authenticated with check ((select privado.es_admin()));

drop policy if exists "presentaciones: edición admin" on public.presentaciones;
create policy "presentaciones: edición admin" on public.presentaciones
  for update to authenticated
  using ((select privado.es_admin())) with check ((select privado.es_admin()));

drop policy if exists "presentaciones: baja admin" on public.presentaciones;
create policy "presentaciones: baja admin" on public.presentaciones
  for delete to authenticated using ((select privado.es_admin()));


-- ---------------------------------------------------------------------
-- 4. Storage: bucket "productos"
-- ---------------------------------------------------------------------
-- Público para lectura (las fotos se ven por URL), escritura solo admins.
-- Como el bucket es público, las URLs funcionan sin política de lectura;
-- listar los archivos queda solo para admins.
-- Límite de 5 MB por archivo y solo imágenes.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'productos',
  'productos',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
  set public             = excluded.public,
      file_size_limit    = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "productos storage: lectura pública" on storage.objects;
drop policy if exists "productos storage: listado admin" on storage.objects;
create policy "productos storage: listado admin" on storage.objects
  for select to authenticated
  using (bucket_id = 'productos' and (select privado.es_admin()));

drop policy if exists "productos storage: subida admin" on storage.objects;
create policy "productos storage: subida admin" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'productos' and (select privado.es_admin()));

drop policy if exists "productos storage: edición admin" on storage.objects;
create policy "productos storage: edición admin" on storage.objects
  for update to authenticated
  using (bucket_id = 'productos' and (select privado.es_admin()))
  with check (bucket_id = 'productos' and (select privado.es_admin()));

drop policy if exists "productos storage: baja admin" on storage.objects;
create policy "productos storage: baja admin" on storage.objects
  for delete to authenticated
  using (bucket_id = 'productos' and (select privado.es_admin()));


-- ---------------------------------------------------------------------
-- 5. Limpieza de la primera versión de este archivo
-- ---------------------------------------------------------------------
-- Las políticas ya usan privado.es_admin(); la versión pública sobra.
drop function if exists public.es_admin();


-- ---------------------------------------------------------------------
-- 6. Dar de alta un admin (correr aparte, después de crear el usuario)
-- ---------------------------------------------------------------------
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'TU-EMAIL@ejemplo.com';
