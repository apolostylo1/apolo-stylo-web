import PromocionForm from "@/components/admin/PromocionForm";
import { exigirAdmin } from "@/lib/admin";

export default async function NuevaPromocionPage() {
  await exigirAdmin();
  return (
    <>
      <h1 className="font-display text-4xl text-cream">Agregar promoción</h1>
      <PromocionForm />
    </>
  );
}
