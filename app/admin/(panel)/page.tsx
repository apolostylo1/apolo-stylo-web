import Link from "next/link";

import ListaProductos, { type ItemProducto } from "@/components/admin/ListaProductos";
import { exigirAdmin, type PresentacionFila } from "@/lib/admin";

type Fila = {
  id: string;
  nombre: string;
  imagenes: string[];
  activo: boolean;
  destacado: boolean;
  marcas: { nombre: string } | null;
  presentaciones: PresentacionFila[];
};

export default async function ProductosPage({
  searchParams,
}: {
  searchParams: Promise<{ guardado?: string }>;
}) {
  const { supabase } = await exigirAdmin();
  const { guardado } = await searchParams;
  const { data, error } = await supabase
    .from("productos")
    .select(
      "id, nombre, imagenes, activo, destacado, marcas(nombre), presentaciones(id, tipo, ml, precio, stock)"
    )
    .order("orden")
    .order("nombre")
    .overrideTypes<Fila[], { merge: false }>();
  if (error) throw new Error(error.message);

  const productos: ItemProducto[] = data.map((p) => ({
    id: p.id,
    nombre: p.nombre,
    marca: p.marcas?.nombre ?? "Sin marca",
    imagen: p.imagenes[0] ?? null,
    activo: p.activo,
    destacado: p.destacado,
    presentaciones: [...p.presentaciones].sort(
      (a, b) => b.tipo.localeCompare(a.tipo) || (a.ml ?? 0) - (b.ml ?? 0)
    ),
  }));

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl text-cream">Productos</h1>
        <Link
          href="/admin/productos/nuevo"
          className="inline-flex h-11 items-center rounded-full bg-gold px-6 text-sm font-semibold text-ink transition-colors hover:bg-gold-bright"
        >
          Agregar producto
        </Link>
      </div>
      {guardado && (
        <p role="status" className="mt-4 text-sm text-stock">
          Se guardó {guardado}.
        </p>
      )}
      <ListaProductos productos={productos} />
    </>
  );
}
