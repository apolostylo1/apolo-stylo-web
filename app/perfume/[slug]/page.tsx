import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  LuArrowLeft,
  LuArrowRight,
  LuMessageCircle,
  LuShieldCheck,
  LuTruck,
} from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";

import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";
import ProductCard from "@/components/products/ProductCard";
import ProductImage from "@/components/ui/ProductImage";
import StockBadge from "@/components/ui/StockBadge";
import {
  buscarProducto,
  etiquetaDecant,
  formatoPrecio,
  linkWhatsApp,
  mensajeProducto,
  nombreVisible,
  relacionados,
  todosLosProductos,
  versionAlternativa,
} from "@/lib/catalogo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return todosLosProductos.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const producto = buscarProducto(slug);
  if (!producto) return {};

  const nombre = nombreVisible(producto.nombre);
  return {
    title: `${nombre} de ${producto.marca}`,
    description: `${nombre} de ${producto.marca}, ${formatoPrecio(producto.precio)}. ${producto.descripcion} Producto original, consultá por WhatsApp.`,
    openGraph: {
      title: `${nombre} | Apolo Stylo`,
      images: [producto.imagen],
    },
  };
}

const GARANTIAS = [
  { icono: LuShieldCheck, texto: "Producto original" },
  { icono: LuTruck, texto: "Envíos a todo el país" },
  { icono: LuMessageCircle, texto: "Te asesoramos por WhatsApp" },
];

export default async function ProductoPage({ params }: Props) {
  const { slug } = await params;
  const producto = buscarProducto(slug);
  if (!producto) notFound();

  const nombre = nombreVisible(producto.nombre);
  const whatsapp = linkWhatsApp(
    producto.stock
      ? mensajeProducto(producto)
      : `Buenas, quería saber cuándo vuelve a haber stock de ${nombre} (${producto.marca}).`
  );
  const ctaTexto = producto.stock ? "Consultar por WhatsApp" : "Consultar disponibilidad";
  const alternativa = versionAlternativa(producto);
  const sugeridos = relacionados(producto);
  const esDecant = producto.tipo === "Decant";

  return (
    <div id="top" className="flex-1 pb-24 lg:pb-0">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 md:pt-24 lg:px-8">
        <Link
          href="/#catalogo"
          className="mt-4 inline-flex items-center gap-2 text-sm text-cream-faint transition-colors hover:text-cream"
        >
          <LuArrowLeft aria-hidden="true" className="size-4" />
          Volver al catálogo
        </Link>

        <article className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          {/* Escenario */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="stage relative aspect-square animate-swap overflow-hidden rounded-[24px] sm:aspect-[4/3] lg:aspect-[5/6]">
              <div className="absolute inset-x-[18%] bottom-[8%] top-[8%] sm:top-[14%]">
                <ProductImage
                  src={producto.imagen}
                  alt={`${nombre} de ${producto.marca}`}
                  sizes="(min-width: 1024px) 45vw, 90vw"
                  priority
                />
              </div>
              {producto.notas && producto.notas.length > 0 && (
                <div className="absolute right-4 top-4 hidden w-56 rounded-[14px] border border-black/[0.06] bg-white p-4 sm:block lg:right-5 lg:top-5 lg:w-60">
                  <p className="text-[11px] font-semibold text-[#6b5f4f]">Notas olfativas</p>
                  <p className="mt-1.5 font-display text-base italic leading-snug text-[#1f1a14]">
                    {producto.notas.join(" · ")}
                  </p>
                </div>
              )}
              {esDecant && (
                <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-semibold text-cream">
                  {etiquetaDecant(producto)}
                </span>
              )}
            </div>
          </div>

          {/* Información */}
          <div className="animate-rise lg:pt-6">
            <h1 className="font-display text-5xl leading-[0.98] tracking-[-0.02em] text-cream text-balance sm:text-6xl xl:text-7xl">
              {nombre}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-cream-muted">
              <span>{producto.marca}</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-line-strong" />
              <span>{producto.categoria}</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-line-strong" />
              <span>{esDecant ? etiquetaDecant(producto) : "Perfume"}</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-line-strong" />
              <StockBadge stock={producto.stock} />
            </div>

            <p className="mt-6 max-w-[60ch] text-base leading-7 text-cream-muted sm:text-lg sm:leading-8">
              {producto.descripcion}
            </p>

            {producto.notas && producto.notas.length > 0 && (
              <section aria-labelledby="notas" className="mt-8 sm:hidden">
                <h2 id="notas" className="text-sm font-semibold text-cream-faint">
                  Notas olfativas
                </h2>
                <p className="mt-2 font-display text-xl italic leading-snug text-cream">
                  {producto.notas.join(" · ")}
                </p>
              </section>
            )}

            {/* Precio y acción */}
            <div className="mt-9 rounded-[20px] border border-line bg-ink-raised p-5 sm:p-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-cream-faint">Precio</p>
                  <p className="tabular mt-1 text-4xl font-semibold text-gold">
                    {formatoPrecio(producto.precio)}
                  </p>
                </div>
                {alternativa && (
                  <Link
                    href={`/perfume/${alternativa.slug}`}
                    className="group text-right text-sm text-cream-muted transition-colors hover:text-cream"
                  >
                    {alternativa.tipo === "Decant" ? `Probalo en ${etiquetaDecant(alternativa).toLowerCase()}` : "Ver frasco completo"}
                    <span className="tabular mt-0.5 flex items-center justify-end gap-1.5 text-cream">
                      {formatoPrecio(alternativa.precio)}
                      <LuArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                )}
              </div>

              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 hidden h-14 items-center justify-center gap-2.5 rounded-full bg-gold px-7 text-base font-semibold text-ink transition-colors duration-300 hover:bg-gold-bright lg:flex"
              >
                <SiWhatsapp aria-hidden="true" className="size-5" />
                {ctaTexto}
              </a>

              <ul className="mt-5 grid gap-2.5 border-t border-line pt-5 text-sm text-cream-muted sm:grid-cols-3 sm:gap-3">
                {GARANTIAS.map(({ icono: Icono, texto }) => (
                  <li key={texto} className="flex items-center gap-2">
                    <Icono aria-hidden="true" className="size-4 shrink-0 text-gold" />
                    {texto}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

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
              {sugeridos.map((p) => (
                <ProductCard key={p.slug} producto={p} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />

      {/* Barra de compra fija en celular */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl lg:hidden">
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-between rounded-full bg-gold pl-6 pr-2 text-base font-semibold text-ink transition-colors hover:bg-gold-bright"
        >
          <span className="inline-flex items-center gap-2.5">
            <SiWhatsapp aria-hidden="true" className="size-5" />
            {producto.stock ? "Consultar" : "Consultar stock"}
          </span>
          <span className="tabular rounded-full bg-ink/10 px-4 py-2.5">
            {formatoPrecio(producto.precio)}
          </span>
        </a>
      </div>
    </div>
  );
}
