-- =====================================================================
-- Apolo Stylo: cambios para el panel de administración
-- Correr después de schema.sql y de la migración. Se puede repetir.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Presentaciones: frasco o decant, y foto propia
-- ---------------------------------------------------------------------
do $$
begin
  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'presentaciones' and column_name = 'tipo'
  ) then
    alter table public.presentaciones
      add column tipo text not null default 'frasco' check (tipo in ('frasco', 'decant')),
      add column imagen_url text;

    -- Lo migrado: los de 5 y 30 ml son decants.
    update public.presentaciones set tipo = 'decant' where ml in (5, 30);

    -- Las fotos se cargaron en orden: frasco (si hay), 5 ml, 30 ml.
    with numeradas as (
      select pr.id,
             p.imagenes,
             row_number() over (
               partition by pr.producto_id
               order by (pr.tipo = 'decant'), pr.ml nulls first
             ) as n
      from public.presentaciones pr
      join public.productos p on p.id = pr.producto_id
    )
    update public.presentaciones pr
    set imagen_url = numeradas.imagenes[numeradas.n]
    from numeradas
    where numeradas.id = pr.id;
  end if;
end $$;

-- Un mismo producto puede tener frasco y decant de igual tamaño. La regla se
-- controla al final de la transacción, para poder intercambiar tamaños.
alter table public.presentaciones
  drop constraint if exists presentaciones_producto_id_ml_key,
  drop constraint if exists presentaciones_unica;
alter table public.presentaciones
  add constraint presentaciones_unica
  unique nulls not distinct (producto_id, tipo, ml)
  deferrable initially deferred;

-- ---------------------------------------------------------------------
-- 2. Promociones
-- ---------------------------------------------------------------------
create table if not exists public.promociones (
  id           uuid primary key default gen_random_uuid(),
  nombre       text not null unique,
  marca        text not null default '',
  descripcion  text not null default '',
  precio       numeric(12, 2) not null check (precio > 0),
  precio_promo numeric(12, 2) not null check (precio_promo > 0),
  imagen_url   text,
  activo       boolean not null default true,
  orden        integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  check (precio_promo < precio)
);

drop trigger if exists promociones_updated_at on public.promociones;
create trigger promociones_updated_at
  before update on public.promociones
  for each row execute function public.tocar_updated_at();

alter table public.promociones enable row level security;

revoke all on public.promociones from anon, authenticated;
grant select on public.promociones to anon, authenticated;
grant insert, update, delete on public.promociones to authenticated;
grant select, insert, update, delete on public.promociones to service_role;

drop policy if exists "promociones: lectura de activas" on public.promociones;
create policy "promociones: lectura de activas" on public.promociones
  for select to anon, authenticated
  using (activo or (select privado.es_admin()));

drop policy if exists "promociones: alta admin" on public.promociones;
create policy "promociones: alta admin" on public.promociones
  for insert to authenticated with check ((select privado.es_admin()));

drop policy if exists "promociones: edición admin" on public.promociones;
create policy "promociones: edición admin" on public.promociones
  for update to authenticated
  using ((select privado.es_admin())) with check ((select privado.es_admin()));

drop policy if exists "promociones: baja admin" on public.promociones;
create policy "promociones: baja admin" on public.promociones
  for delete to authenticated using ((select privado.es_admin()));

-- Las dos promociones actuales (solo si la tabla está vacía).
insert into public.promociones (nombre, marca, descripcion, precio, precio_promo, imagen_url, orden)
select * from (values
  ('X2 BODY SPLASH', 'Victoria''s Secret', 'Consultar por cuales hay disponible.',
   64000::numeric, 60000::numeric, '/perfumes/2-body-splash.jpg', 1),
  ('Combo mascarilla + Oleo capilar', 'Karsell', 'Tambien se vende por separado.',
   46000::numeric, 40000::numeric, '/perfumes/combo-mascarilla-oleo.jpg', 2)
) as iniciales
where not exists (select 1 from public.promociones);

-- ---------------------------------------------------------------------
-- 3. Guardar producto y presentaciones en una sola operación
-- ---------------------------------------------------------------------
-- "security invoker": corre con los permisos de quien la llama, así que
-- valen las mismas reglas RLS que en el resto.
create or replace function public.guardar_producto(datos jsonb)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_id uuid := nullif(datos ->> 'id', '')::uuid;
begin
  if jsonb_array_length(coalesce(datos -> 'presentaciones', '[]'::jsonb)) = 0 then
    raise exception 'El producto necesita al menos una presentación';
  end if;

  if v_id is null then
    insert into public.productos
      (nombre, slug, marca_id, categoria_id, descripcion, notas, imagenes, destacado, activo, orden)
    values (
      datos ->> 'nombre', datos ->> 'slug',
      nullif(datos ->> 'marca_id', '')::uuid, nullif(datos ->> 'categoria_id', '')::uuid,
      datos ->> 'descripcion',
      array(select jsonb_array_elements_text(datos -> 'notas')),
      array(select jsonb_array_elements_text(datos -> 'imagenes')),
      (datos ->> 'destacado')::boolean, (datos ->> 'activo')::boolean, (datos ->> 'orden')::integer
    )
    returning id into v_id;
  else
    update public.productos set
      nombre       = datos ->> 'nombre',
      slug         = datos ->> 'slug',
      marca_id     = nullif(datos ->> 'marca_id', '')::uuid,
      categoria_id = nullif(datos ->> 'categoria_id', '')::uuid,
      descripcion  = datos ->> 'descripcion',
      notas        = array(select jsonb_array_elements_text(datos -> 'notas')),
      imagenes     = array(select jsonb_array_elements_text(datos -> 'imagenes')),
      destacado    = (datos ->> 'destacado')::boolean,
      activo       = (datos ->> 'activo')::boolean,
      orden        = (datos ->> 'orden')::integer
    where id = v_id;
    if not found then
      raise exception 'No se encontró el producto o no tenés permiso';
    end if;
  end if;

  delete from public.presentaciones
  where producto_id = v_id
    and id not in (
      select nullif(x ->> 'id', '')::uuid
      from jsonb_array_elements(datos -> 'presentaciones') x
      where nullif(x ->> 'id', '') is not null
    );

  update public.presentaciones pr set
    tipo       = x ->> 'tipo',
    ml         = nullif(x ->> 'ml', '')::integer,
    precio     = (x ->> 'precio')::numeric,
    stock      = (x ->> 'stock')::integer,
    imagen_url = nullif(x ->> 'imagen_url', '')
  from jsonb_array_elements(datos -> 'presentaciones') x
  where pr.producto_id = v_id and pr.id = nullif(x ->> 'id', '')::uuid;

  insert into public.presentaciones (producto_id, tipo, ml, precio, stock, imagen_url)
  select v_id, x ->> 'tipo', nullif(x ->> 'ml', '')::integer,
         (x ->> 'precio')::numeric, (x ->> 'stock')::integer, nullif(x ->> 'imagen_url', '')
  from jsonb_array_elements(datos -> 'presentaciones') x
  where nullif(x ->> 'id', '') is null;

  return v_id;
end;
$$;

revoke all on function public.guardar_producto(jsonb) from public, anon;
grant execute on function public.guardar_producto(jsonb) to authenticated;

-- Que la API vea los cambios enseguida.
notify pgrst, 'reload schema';
