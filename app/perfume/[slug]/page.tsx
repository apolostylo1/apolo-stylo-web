import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";

import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";
import FichaProducto from "@/components/products/FichaProducto";
import ProductCard from "@/components/products/ProductCard";
import {
  clavePresentacion,
  formatoPrecio,
  nombreVisible,
  presentacionInicial,
  relacionados,
} from "@/lib/catalogo";
import { obtenerProductos } from "@/lib/datos";

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 300;

export async function generateStaticParams() {
  const productos = await obtenerProductos();
  return productos.map((p) => ({ slug: p.slug }));
}

async function buscar({ params }: Props) {
  const { slug } = await params;
  const productos = await obtenerProductos();
  return { slug, productos, producto: productos.find((p) => p.slug === slug) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { producto } = await buscar(props);
  if (!producto) return {};

  const nombre = nombreVisible(producto.nombre);
  const foto = producto.imagenes[0];
  return {
    title: `${nombre} de ${producto.marca}`,
    description: `${nombre} de ${producto.marca}, ${formatoPrecio(presentacionInicial(producto).precio)}. ${producto.descripcion} Producto original, consultá por WhatsApp.`,
    openGraph: {
      title: `${nombre} | Apolo Stylo`,
      images: foto ? [foto] : [],
    },
  };
}

export default async function ProductoPage(props: Props) {
  const { slug, productos, producto } = await buscar(props);

  if (!producto) {
    // Direcciones anteriores, con el tamaño en el nombre: /perfume/9pm-30ml
    const vieja = slug.match(/^(.+)-(\d+)ml$/);
    const destino = vieja && productos.find((p) => p.slug === vieja[1]);
    if (!destino) notFound();
    const presentacion = destino.presentaciones.find((p) => p.ml === Number(vieja[2]));
    permanentRedirect(
      `/perfume/${destino.slug}${presentacion ? `#${clavePresentacion(presentacion)}` : ""}`
    );
  }

  const sugeridos = relacionados(producto, productos);

  return (
    <div id="top" className="flex-1 pb-24 lg:pb-0">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 md:pt-32 lg:px-8">
        <Link
          href="/#catalogo"
          className="mt-4 inline-flex items-center gap-2 text-sm text-cream-faint transition-colors hover:text-cream"
        >
          <LuArrowLeft aria-hidden="true" className="size-4" />
          Volver al catálogo
        </Link>

        <FichaProducto key={producto.slug} producto={producto} />

        {sugeridos.length > 0 && (
          <section aria-labelledby="sugeridos" className="mt-24 md:mt-32">
            <div className="flex items-end justify-between gap-4">
              <h2 id="sugeridos" className="font-display text-4xl text-cream sm:text-5xl">
                También te puede gustar
              </h2>
              <Link
                href="/#catalogo"
                className="hidden items-center gap-1.5 text-sm text-cream-muted transition-colors hover:text-cream sm:inline-flex"
              >
                Ver catálogo
                <LuArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {sugeridos.map((a) => (
                <ProductCard key={a.slug} articulo={a} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
