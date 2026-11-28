import ProductoForm from "@/components/admin/ProductoForm";
import { exigirAdmin } from "@/lib/admin";

export default async function NuevoProductoPage() {
  const { supabase } = await exigirAdmin();
  const [marcas, categorias, ultimo] = await Promise.all([
    supabase.from("marcas").select("id, nombre, slug, orden").order("nombre"),
    supabase.from("categorias").select("id, nombre, slug, orden").order("orden"),
    supabase.from("productos").select("orden").order("orden", { ascending: false }).limit(1),
  ]);
  const error = marcas.error ?? categorias.error ?? ultimo.error;
  if (error) throw new Error(error.message);

  return (
    <>
      <h1 className="font-display text-4xl text-cream">Agregar producto</h1>
      <ProductoForm
        marcas={marcas.data ?? []}
        categorias={categorias.data ?? []}
        ordenSugerido={(ultimo.data?.[0]?.orden ?? 0) + 1}
      />
    </>
  );
}
