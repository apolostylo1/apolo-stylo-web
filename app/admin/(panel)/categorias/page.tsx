import GrupoEditor from "@/components/admin/GrupoEditor";
import { exigirAdmin } from "@/lib/admin";

export default async function CategoriasPage() {
  const { supabase } = await exigirAdmin();
  const { data, error } = await supabase
    .from("categorias")
    .select("id, nombre, slug, orden")
    .order("orden")
    .order("nombre");
  if (error) throw new Error(error.message);
  return (
    <>
      <h1 className="font-display text-4xl text-cream">Categorías</h1>
      <GrupoEditor tabla="categorias" grupos={data} />
    </>
  );
}
