import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";

import ProductImage from "@/components/ui/ProductImage";
import { promociones } from "@/data/promociones";
import { formatoPrecio, linkWhatsApp } from "@/lib/catalogo";

export default function Promotions() {
  const ofertas = promociones.filter(
    (promo) =>
      promo.disponible &&
      promo.precio > 0 &&
      promo.precioPromo > 0 &&
      promo.precioPromo < promo.precio
  );

  return (
    <section id="promociones" className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 md:pt-24 lg:px-8">
      <div className="grid gap-6 pt-6 lg:grid-cols-[1fr_auto] lg:items-end lg:pt-10">
        <div>
          <h1 className="font-display text-5xl leading-[0.98] tracking-[-0.02em] text-cream text-balance sm:text-6xl lg:text-7xl">
            Promociones
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-cream-muted sm:text-lg">
            Ofertas vigentes en perfumes, fragancias y productos seleccionados.
            Consultá disponibilidad por WhatsApp.
          </p>
        </div>
        {ofertas.length > 0 && (
          <p className="text-sm text-cream-faint">
            {ofertas.length} {ofertas.length === 1 ? "promoción vigente" : "promociones vigentes"}
          </p>
        )}
      </div>

      {ofertas.length === 0 ? (
        <div className="mt-12 flex flex-col items-center rounded-[20px] border border-line px-6 py-16 text-center">
          <p className="font-display text-2xl text-cream">
            Estamos preparando nuevas promociones.
          </p>
          <p className="mt-3 text-sm text-cream-muted">
            Mientras tanto, mirá el catálogo completo.
          </p>
          <Link
            href="/#catalogo"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-ink transition-colors hover:bg-gold-bright"
          >
            Ver catálogo
            <LuArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {ofertas.map((producto) => {
            const ahorro = producto.precio - producto.precioPromo;
            const descuento = Math.round((ahorro / producto.precio) * 100);
            const mensaje = `Hola, quiero consultar por la promoción de ${producto.nombre} a ${formatoPrecio(producto.precioPromo)}.`;

            return (
              <article
                key={producto.nombre}
                className="group grid gap-2 rounded-[20px] border border-line bg-ink-raised p-2 transition duration-500 ease-out-expo hover:border-gold/50 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]"
              >
                <div className="stage relative aspect-square overflow-hidden rounded-[14px]">
                  <div className="absolute inset-[10%]">
                    <ProductImage
                      src={producto.imagen}
                      alt={`${producto.nombre} de ${producto.marca}`}
                      sizes="(min-width: 768px) 22vw, 90vw"
                      className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                    />
                  </div>
                  <span className="tabular absolute left-3 top-3 rounded-full bg-gold px-3 py-1.5 text-xs font-bold text-ink">
                    −{descuento}%
                  </span>
                </div>

                <div className="flex flex-col p-4 sm:p-5">
                  <h2 className="font-display text-2xl leading-tight text-cream text-balance">
                    {producto.nombre}
                  </h2>
                  <p className="mt-1 text-sm text-cream-faint">{producto.marca}</p>
                  <p className="mt-3 text-sm leading-6 text-cream-muted">
                    {producto.descripcion}
                  </p>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <p className="tabular text-3xl font-semibold text-gold">
                        {formatoPrecio(producto.precioPromo)}
                      </p>
                      <p className="tabular text-sm text-cream-faint line-through">
                        {formatoPrecio(producto.precio)}
                      </p>
                    </div>
                    <p className="tabular mt-1 text-sm text-stock">
                      Ahorrás {formatoPrecio(ahorro)}
                    </p>

                    <a
                      href={linkWhatsApp(mensaje, producto.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex h-12 items-center justify-center gap-2.5 rounded-full bg-gold px-5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-gold-bright"
                    >
                      <SiWhatsapp aria-hidden="true" className="size-4" />
                      Consultar por WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-14 flex justify-center">
        <Link
          href="/#catalogo"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-sm font-medium text-cream transition-colors duration-300 hover:border-gold/60"
        >
          Explorar catálogo completo
          <LuArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
