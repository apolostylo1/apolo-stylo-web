"use client";

import Link from "next/link";
import { useState } from "react";
import { LuArrowRight, LuMessageCircle, LuShieldCheck, LuTruck } from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";

import ProductImage from "@/components/ui/ProductImage";
import StockBadge from "@/components/ui/StockBadge";
import {
  formatoPrecio,
  linkWhatsApp,
  mensajeConsulta,
  nombreVisible,
  type Articulo,
} from "@/lib/catalogo";

const GARANTIAS = [
  { icono: LuShieldCheck, texto: "Productos 100% originales" },
  { icono: LuTruck, texto: "Envíos a todo el país" },
  { icono: LuMessageCircle, texto: "Atención personal por WhatsApp" },
];

export default function Hero({ destacados }: { destacados: Articulo[] }) {
  const [indice, setIndice] = useState(0);
  // Si se quita un destacado, el índice puede quedar fuera de la lista.
  const producto: Articulo | undefined = destacados[indice] ?? destacados[0];

  return (
    <section id="inicio" className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 md:pt-24 lg:px-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 pt-4 sm:gap-8 sm:pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16 lg:gap-y-0 lg:pt-10">
        {/* Texto */}
        <div className="order-1 animate-rise lg:row-start-2">
          <h1 className="font-display text-[2.75rem] leading-[0.98] tracking-[-0.02em] text-cream text-balance sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            Encontrá tu <em className="text-gold">aroma ideal.</em>
          </h1>
          <p className="mt-3 text-[15px] leading-6 text-cream-muted sm:hidden">
            Perfumes árabes, de diseñador y de nicho. 100% originales.
          </p>
          <p className="mt-5 hidden max-w-md text-lg leading-7 text-cream-muted sm:block">
            Fragancias árabes, de diseñador y de nicho para expresar tu estilo
            y dejar una impresión inolvidable.
          </p>
        </div>

        {/* Escenario */}
        {producto && (
          <div className="order-2 lg:col-start-2 lg:row-span-4 lg:row-start-1">
            <div className="stage relative aspect-[4/3] overflow-hidden rounded-[24px] lg:aspect-[5/6]">
              {/* La capa animada lleva su propio fondo para que el blend de la foto funcione durante el fundido. */}
              <div key={producto.slug} className="stage absolute inset-0 animate-swap">
                <div className="absolute inset-x-[18%] bottom-[19%] top-[6%] lg:bottom-[13%] lg:top-[10%]">
                  <ProductImage
                    src={producto.imagen}
                    alt={`${nombreVisible(producto.nombre)} de ${producto.marca}`}
                    sizes="(min-width: 1024px) 40vw, 80vw"
                    priority
                  />
                </div>
              </div>

              {/* Notas olfativas */}
              {producto.notas.length > 0 && (
                <div
                  key={`notas-${producto.slug}`}
                  className="absolute right-3 top-3 hidden w-52 animate-swap rounded-[14px] border border-black/[0.06] bg-white p-4 sm:block lg:right-5 lg:top-5 lg:w-56"
                >
                  <p className="text-[11px] font-semibold text-[#6b5f4f]">Notas</p>
                  <p className="mt-1.5 font-display text-[15px] italic leading-snug text-[#1f1a14]">
                    {producto.notas.slice(0, 6).join(" · ")}
                  </p>
                </div>
              )}

              <Link
                href={producto.href}
                className="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-black/[0.06] bg-white px-4 py-2 text-xs font-medium text-[#1f1a14] transition-colors hover:bg-[#fbf8f3] lg:bottom-5"
              >
                Ver ficha completa
                <LuArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Producto seleccionado + acciones */}
        {producto && (
          <div className="order-3 lg:row-start-3 lg:pt-10">
            <div key={producto.slug} className="animate-swap">
              <h2 className="font-display text-3xl leading-tight text-cream sm:text-4xl">
                {nombreVisible(producto.nombre)}
              </h2>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-cream-faint">
                <span>
                  {[producto.marca, producto.categoria].filter(Boolean).join(" · ")}
                </span>
                <span aria-hidden="true" className="h-3 w-px bg-line-strong" />
                <StockBadge stock={producto.stock} />
              </div>
            </div>

            <fieldset className="mt-5 min-w-0 sm:mt-6">
              <legend className="text-xs font-semibold text-cream-faint">
                Destacados
              </legend>
              <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
                {destacados.map((item, i) => {
                  const activo = item.slug === producto.slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => setIndice(i)}
                      aria-pressed={activo}
                      className={`shrink-0 rounded-full border px-4 py-2 text-sm transition duration-300 ease-out-expo ${
                        activo
                          ? "border-gold bg-gold/10 text-cream"
                          : "border-line-strong text-cream-muted hover:border-cream/40 hover:text-cream"
                      }`}
                    >
                      {nombreVisible(item.nombre)}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-5 flex flex-col gap-4 sm:mt-7 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={linkWhatsApp(
                  mensajeConsulta(producto.nombre, producto.etiqueta, producto.precio)
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 items-center justify-between gap-6 rounded-full bg-gold pl-6 pr-2 text-base font-semibold text-ink transition-colors duration-300 hover:bg-gold-bright sm:min-w-[300px]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <SiWhatsapp aria-hidden="true" className="size-5" />
                  Consultar
                </span>
                <span className="tabular rounded-full bg-ink/10 px-4 py-2.5 text-base">
                  {formatoPrecio(producto.precio)}
                </span>
              </a>
              <Link
                href="/#catalogo"
                className="group inline-flex items-center justify-center gap-2 text-base font-medium text-cream underline-offset-4 transition-colors hover:text-gold-bright hover:underline"
              >
                Ver catálogo completo
                <LuArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Garantías */}
      <ul className="mt-12 grid gap-4 border-y border-line py-6 text-sm text-cream-muted sm:grid-cols-3 md:mt-20">
        {GARANTIAS.map(({ icono: Icono, texto }) => (
          <li key={texto} className="flex items-center gap-3">
            <Icono aria-hidden="true" className="size-[18px] shrink-0 text-gold" />
            {texto}
          </li>
        ))}
      </ul>
    </section>
  );
}
