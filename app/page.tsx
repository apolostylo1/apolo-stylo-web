import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Beneficios from "@/components/hero/Beneficios";
import Catalog from "@/components/products/Catalog";
import SpecialOrder from "@/components/SpecialOrder";
import WhatsappButton from "@/components/whatsapp/WhatsappButton";
import Footer from "@/components/footer/Footer";
import { articuloPrincipal, comoArticulos } from "@/lib/catalogo";
import { obtenerCategorias, obtenerProductos } from "@/lib/datos";

export const revalidate = 300;

export default async function Home() {
  const [productos, categorias] = await Promise.all([obtenerProductos(), obtenerCategorias()]);
  const destacados = productos
    .filter((p) => p.destacado)
    .flatMap((p) => articuloPrincipal(p) ?? [])
    .filter((a) => a.stock);

  return (
    <div id="top" className="flex-1">
      <Navbar />
      <main>
        <Hero destacados={destacados} />
        <Beneficios />
        <Catalog
          perfumes={comoArticulos(productos, "frasco")}
          decants={comoArticulos(productos, "decant")}
          categorias={categorias}
        />
        <SpecialOrder />
      </main>
      <Footer />
      <WhatsappButton />
    </div>
  );
}
