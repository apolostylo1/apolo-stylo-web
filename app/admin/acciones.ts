"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { exigirAdmin } from "@/lib/admin";
import { crearSlug } from "@/lib/catalogo";
import { createClient } from "@/lib/supabase/server";

export type Estado = { error?: string; ok?: string };
export type TablaGrupo = "marcas" | "categorias";

function explicar(error: { code?: string; message: string }, duplicado = "Ya existe.") {
  if (error.code === "23505") return duplicado;
  if (error.code === "23503") return "No se puede borrar: todavía hay productos que la usan.";
  if (error.code === "42501") return "Tu usuario no tiene permiso para hacer este cambio.";
  if (error.code === "P0001") return error.message;
  console.error("Panel:", error);
  return "No se pudo guardar. Probá de nuevo en un momento.";
}

// Cada cambio actualiza la tienda y el panel enteros.
function actualizarTodo() {
  revalidatePath("/", "layout");
}

function texto(valor: unknown, max = 200) {
  return typeof valor === "string" ? valor.trim().slice(0, max) : "";
}

function entero(valor: unknown, min = 0) {
  if (valor === "" || valor === null || valor === undefined) return null;
  const n = Number(valor);
  return Number.isInteger(n) && n >= min && n <= 2_000_000_000 ? n : null;
}

function importe(valor: unknown) {
  if (valor === "" || valor === null || valor === undefined) return null;
  const n = Number(valor);
  return Number.isFinite(n) && n > 0 && n < 1e10 ? n : null;
}

// Solo fotos propias: del bucket de productos o de public/.
function fotoValida(valor: unknown): valor is string {
  if (typeof valor !== "string") return false;
  const bucket = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/productos/`;
  return valor.startsWith(bucket) || /^\/(?!\/)/.test(valor);
}

const ES_UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
function uuid(valor: unknown) {
  return typeof valor === "string" && ES_UUID.test(valor) ? valor : null;
}

function esTabla(tabla: string): tabla is TablaGrupo {
  return tabla === "marcas" || tabla === "categorias";
}

// ---------------------------------------------------------------- Sesión

export async function ingresar(_: Estado, form: FormData): Promise<Estado> {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: texto(form.get("email")),
    password: String(form.get("password") ?? ""),
  });
  if (error) {
    if (error.status === 400) return { error: "El email o la contraseña no son correctos." };
    if (error.status === 429)
      return { error: "Demasiados intentos. Esperá unos minutos y probá de nuevo." };
    return { error: "No pudimos conectarnos. Probá de nuevo en un momento." };
  }

  const { data: fila } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();
  if (!fila) {
    await supabase.auth.signOut();
    return { error: "Este usuario no tiene permiso para entrar al panel." };
  }
  redirect("/admin");
}

export async function salir() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// -------------------------------------------------------------- Productos

export async function guardarProducto(_: Estado, form: FormData): Promise<Estado> {
  const { supabase } = await exigirAdmin();

  let d: Record<string, unknown>;
  try {
    d = JSON.parse(String(form.get("datos")));
  } catch {
    return { error: "No se pudieron leer los datos del formulario." };
  }

  const nombre = texto(d.nombre);
  const slug = crearSlug(texto(d.slug) || nombre);
  const orden = entero(d.orden);
  if (!nombre) return { error: "Escribí el nombre del producto." };
  if (!slug) return { error: "La dirección web necesita al menos una letra o un número." };
  if (!uuid(d.marca_id)) return { error: "Elegí una marca." };
  if (!uuid(d.categoria_id)) return { error: "Elegí una categoría." };
  if (orden === null) return { error: "El orden tiene que ser un número entero, 0 o mayor." };

  const filas: Record<string, unknown>[] = Array.isArray(d.presentaciones)
    ? d.presentaciones
    : [];
  if (!filas.length) return { error: "Agregá al menos una presentación." };

  const presentaciones = [];
  const vistas = new Set<string>();
  for (const [i, f] of filas.entries()) {
    const cual = `Presentación ${i + 1}`;
    const tipo = f.tipo === "decant" ? "decant" : "frasco";
    const sinMl = f.ml === "" || f.ml === null || f.ml === undefined;
    const ml = entero(f.ml, 1);
    const precio = importe(f.precio);
    const stock = entero(f.stock);
    if (!sinMl && ml === null)
      return { error: `${cual}: los ml tienen que ser un número entero mayor que 0.` };
    if (tipo === "decant" && ml === null)
      return { error: `${cual}: un decant necesita los ml.` };
    if (precio === null) return { error: `${cual}: escribí un precio mayor que 0.` };
    if (stock === null)
      return { error: `${cual}: el stock tiene que ser un número entero, 0 o mayor.` };
    const clave = `${tipo}-${ml}`;
    if (vistas.has(clave)) return { error: `${cual}: ya hay otra igual (mismo tipo y ml).` };
    vistas.add(clave);
    presentaciones.push({
      id: uuid(f.id) ?? "",
      tipo,
      ml: ml === null ? "" : String(ml),
      precio,
      stock,
      imagen_url: fotoValida(f.imagen_url) ? f.imagen_url : "",
    });
  }

  const notas: unknown[] = Array.isArray(d.notas) ? d.notas : [];
  const imagenes: unknown[] = Array.isArray(d.imagenes) ? d.imagenes : [];
  const { error } = await supabase.rpc("guardar_producto", {
    datos: {
      id: uuid(d.id) ?? "",
      nombre,
      slug,
      marca_id: d.marca_id,
      categoria_id: d.categoria_id,
      descripcion: texto(d.descripcion, 2000),
      notas: notas.map((n) => texto(n, 60)).filter(Boolean),
      imagenes: imagenes.filter(fotoValida),
      destacado: d.destacado === true,
      activo: d.activo === true,
      orden,
      presentaciones,
    },
  });
  if (error) {
    return { error: explicar(error, "Ya existe un producto con esa dirección web. Cambiala.") };
  }

  actualizarTodo();
  redirect(`/admin?guardado=${encodeURIComponent(nombre)}`);
}

export async function borrarProducto(id: string): Promise<Estado> {
  const { supabase } = await exigirAdmin();
  const { data, error } = await supabase.from("productos").delete().eq("id", id).select("id");
  if (error) return { error: explicar(error) };
  if (!data.length) return { error: "El producto ya no existe." };
  actualizarTodo();
  redirect("/admin");
}

// ----------------------------------------------------- Marcas y categorías

export async function guardarGrupo(
  tabla: TablaGrupo,
  id: string | null,
  _: Estado,
  form: FormData
): Promise<Estado> {
  const { supabase } = await exigirAdmin();
  if (!esTabla(tabla)) return { error: "Sección desconocida." };

  const nombre = texto(form.get("nombre"), 80);
  const slug = crearSlug(nombre);
  const orden = entero(form.get("orden"));
  if (!slug) return { error: "Escribí un nombre." };
  if (orden === null) return { error: "El orden tiene que ser un número entero, 0 o mayor." };

  const { data, error } = id
    ? await supabase.from(tabla).update({ nombre, slug, orden }).eq("id", id).select("id")
    : await supabase.from(tabla).insert({ nombre, slug, orden }).select("id");
  if (error) return { error: explicar(error, "Ya existe una con ese nombre.") };
  if (!data.length) return { error: "Ya no existe. Recargá la página." };
  actualizarTodo();
  return { ok: id ? "Guardado." : "Agregada." };
}

export async function borrarGrupo(tabla: TablaGrupo, id: string): Promise<Estado> {
  const { supabase } = await exigirAdmin();
  if (!esTabla(tabla)) return { error: "Sección desconocida." };

  // Al borrar una categoría la base la suelta de sus productos: se frena acá
  // para que ninguno quede sin categoría.
  const { count, error: errorUso } = await supabase
    .from("productos")
    .select("id", { count: "exact", head: true })
    .eq(tabla === "marcas" ? "marca_id" : "categoria_id", id);
  if (errorUso) return { error: explicar(errorUso) };
  if (count) return { error: `No se puede borrar: la usan ${count} productos.` };

  const { error } = await supabase.from(tabla).delete().eq("id", id);
  if (error) return { error: explicar(error) };
  actualizarTodo();
  return { ok: "Borrada." };
}

// ------------------------------------------------------------ Promociones

export async function guardarPromocion(
  id: string | null,
  _: Estado,
  form: FormData
): Promise<Estado> {
  const { supabase } = await exigirAdmin();
  const nombre = texto(form.get("nombre"));
  const precio = importe(form.get("precio"));
  const precio_promo = importe(form.get("precio_promo"));
  const orden = entero(form.get("orden"));
  const imagen = form.get("imagen_url");
  if (!nombre) return { error: "Escribí el nombre de la promoción." };
  if (precio === null || precio_promo === null) return { error: "Completá los dos precios." };
  if (precio_promo >= precio)
    return { error: "El precio de promoción tiene que ser menor que el precio normal." };
  if (orden === null) return { error: "El orden tiene que ser un número entero, 0 o mayor." };

  const valores = {
    nombre,
    marca: texto(form.get("marca"), 80),
    descripcion: texto(form.get("descripcion"), 500),
    precio,
    precio_promo,
    orden,
    activo: form.get("activo") === "on",
    imagen_url: fotoValida(imagen) ? imagen : null,
  };
  const { data, error } = id
    ? await supabase.from("promociones").update(valores).eq("id", id).select("id")
    : await supabase.from("promociones").insert(valores).select("id");
  if (error) return { error: explicar(error, "Ya existe una promoción con ese nombre.") };
  if (!data.length) return { error: "La promoción ya no existe." };
  actualizarTodo();
  redirect("/admin/promociones");
}

export async function borrarPromocion(id: string): Promise<Estado> {
  const { supabase } = await exigirAdmin();
  const { error } = await supabase.from("promociones").delete().eq("id", id);
  if (error) return { error: explicar(error) };
  actualizarTodo();
  redirect("/admin/promociones");
}
