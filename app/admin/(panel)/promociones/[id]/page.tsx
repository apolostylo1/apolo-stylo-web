import { notFound } from "next/navigation";

import PromocionForm from "@/components/admin/PromocionForm";
import { exigirAdmin } from "@/lib/admin";

export default async function EditarPromocionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { supabase } = await exigirAdmin();
  const { id } = await params;
  const { data, error } = await supabase
    .from("promociones")
    .select("id, nombre, marca, descripcion, precio, precio_promo, imagen_url, activo, orden")
    .eq("id", id)
    .maybeSingle();
  if (error?.code === "22P02") notFound();
  if (error) throw new Error(error.message);
  if (!data) notFound();
  return (
    <>
      <h1 className="font-display text-4xl text-cream">{data.nombre}</h1>
      <PromocionForm key={id} promocion={data} />
    </>
  );
}
