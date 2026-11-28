import { createClient } from "@supabase/supabase-js";
import { cache } from "react";

import type { Producto, Promocion, TipoPresentacion } from "@/lib/catalogo";

/*
  Lectura pública del catálogo. Sin sesión ni cookies, para que las páginas
  se puedan guardar en caché: se renuevan al guardar en el panel y, por las
  dudas, cada pocos minutos (ver "revalidate" en cada página).
*/
function cliente() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const clave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !clave) {
    throw new Error("Faltan NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_ANON_KEY.");
  }
  return createClient(url, clave, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

type FilaProducto = {
  slug: string;
  nombre: string;
  descripcion: string | null;
  notas: string[];
  imagenes: string[];
  destacado: boolean;
  marcas: { nombre: string } | null;
  categorias: { nombre: string } | null;
  presentaciones: {
    id: string;
    tipo: TipoPresentacion;
    ml: number | null;
    precio: number;
    stock: number;
    imagen_url: string | null;
  }[];
};

export const obtenerProductos = cache(async (): Promise<Producto[]> => {
  const { data, error } = await cliente()
    .from("productos")
    .select(
      "slug, nombre, descripcion, notas, imagenes, destacado, marcas(nombre), categorias(nombre), presentaciones(id, tipo, ml, precio, stock, imagen_url)"
    )
    // Explícito además de RLS.
    .eq("activo", true)
    .order("orden")
    .order("nombre")
    .overrideTypes<FilaProducto[], { merge: false }>();
  if (error) throw new Error(`No se pudo leer el catálogo: ${error.message}`);

  return data
    .filter((p) => p.presentaciones.length > 0)
    .map((p) => ({
      slug: p.slug,
      nombre: p.nombre,
      marca: p.marcas?.nombre ?? "",
      categoria: p.categorias?.nombre ?? "",
      descripcion: p.descripcion ?? "",
      notas: p.notas,
      imagenes: p.imagenes,
      destacado: p.destacado,
      presentaciones: p.presentaciones
        // Frascos primero y, dentro de cada tipo, de menor a mayor.
        .sort((a, b) => b.tipo.localeCompare(a.tipo) || (a.ml ?? 0) - (b.ml ?? 0))
        .map((x) => ({
          id: x.id,
          tipo: x.tipo,
          ml: x.ml,
          precio: x.precio,
          stock: x.stock > 0,
          imagen: x.imagen_url ?? p.imagenes[0] ?? "",
        })),
    }));
});

export const obtenerCategorias = cache(async (): Promise<string[]> => {
  const { data, error } = await cliente()
    .from("categorias")
    .select("nombre")
    .order("orden")
    .order("nombre");
  if (error) throw new Error(`No se pudieron leer las categorías: ${error.message}`);
  return data.map((c) => c.nombre);
});

export const obtenerPromociones = cache(async (): Promise<Promocion[]> => {
  const { data, error } = await cliente()
    .from("promociones")
    .select("id, nombre, marca, descripcion, precio, precio_promo, imagen_url")
    .eq("activo", true)
    .order("orden")
    .order("nombre");
  if (error) throw new Error(`No se pudieron leer las promociones: ${error.message}`);
  return data.map((p) => ({
    id: p.id,
    nombre: p.nombre,
    marca: p.marca,
    descripcion: p.descripcion,
    precio: p.precio,
    precioPromo: p.precio_promo,
    imagen: p.imagen_url ?? "",
  }));
});
