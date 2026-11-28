import type { Metadata } from "next";
import Navbar from "@/components/navbar/Navbar";
import Promotions from "@/components/promotions/promotions";
import WhatsappButton from "@/components/whatsapp/WhatsappButton";
import Footer from "@/components/footer/Footer";
import { obtenerPromociones } from "@/lib/datos";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Promociones",
  description:
    "Promociones vigentes en perfumes y cuidado personal. Consultá disponibilidad por WhatsApp.",
};

export default async function PromocionesPage() {
  const ofertas = await obtenerPromociones();
  return (
    <div id="top" className="flex-1">
      <Navbar />
      <main>
        <Promotions ofertas={ofertas} />
      </main>
      <Footer />
      <WhatsappButton />
    </div>
  );
}
