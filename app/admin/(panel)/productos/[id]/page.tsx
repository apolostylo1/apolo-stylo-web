import { notFound } from "next/navigation";

import ProductoForm from "@/components/admin/ProductoForm";
import { exigirAdmin, type ProductoFila } from "@/lib/admin";

export default async function EditarProductoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { supabase } = await exigirAdmin();
  const { id } = await params;
  const [producto, marcas, categorias] = await Promise.all([
    supabase
      .from("productos")
      .select(
        "id, nombre, slug, marca_id, categoria_id, descripcion, notas, imagenes, destacado, activo, orden, presentaciones(id, tipo, ml, precio, stock, imagen_url)"
      )
      .eq("id", id)
      .maybeSingle()
      .overrideTypes<ProductoFila, { merge: false }>(),
    supabase.from("marcas").select("id, nombre, slug, orden").order("nombre"),
    supabase.from("categorias").select("id, nombre, slug, orden").order("orden"),
  ]);
  // 22P02: la dirección no tiene un id válido.
  if (producto.error?.code === "22P02") notFound();
  const error = producto.error ?? marcas.error ?? categorias.error;
  if (error) throw new Error(error.message);
  if (!producto.data) notFound();

  producto.data.presentaciones.sort(
    (a, b) => b.tipo.localeCompare(a.tipo) || (a.ml ?? 0) - (b.ml ?? 0)
  );

  return (
    <>
      <h1 className="font-display text-4xl text-cream">{producto.data.nombre}</h1>
      <ProductoForm
        key={id}
        producto={producto.data}
        marcas={marcas.data ?? []}
        categorias={categorias.data ?? []}
      />
    </>
  );
}
