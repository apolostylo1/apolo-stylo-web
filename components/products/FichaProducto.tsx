"use client";

import { useState, useSyncExternalStore } from "react";
import { LuMessageCircle, LuShieldCheck, LuTruck } from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";

import ProductImage from "@/components/ui/ProductImage";
import StockBadge from "@/components/ui/StockBadge";
import {
  clavePresentacion,
  etiquetaPresentacion,
  formatoPrecio,
  linkWhatsApp,
  mensajeConsulta,
  nombreVisible,
  presentacionInicial,
  type Producto,
} from "@/lib/catalogo";

const GARANTIAS = [
  { icono: LuShieldCheck, texto: "Producto original" },
  { icono: LuTruck, texto: "Envíos a todo el país" },
  { icono: LuMessageCircle, texto: "Te asesoramos por WhatsApp" },
];

function suscribir(avisar: () => void) {
  window.addEventListener("hashchange", avisar);
  return () => window.removeEventListener("hashchange", avisar);
}

export default function FichaProducto({ producto }: { producto: Producto }) {
  // El link puede traer la presentación: /perfume/9pm#decant-30
  const hash = useSyncExternalStore(
    suscribir,
    () => window.location.hash.slice(1),
    () => ""
  );
  const [elegida, setElegida] = useState<string | null>(null);
  const clave = elegida ?? hash;
  const actual =
    producto.presentaciones.find((p) => clavePresentacion(p) === clave) ??
    presentacionInicial(producto);

  const nombre = nombreVisible(producto.nombre);
  const etiqueta = etiquetaPresentacion(actual);
  const whatsapp = linkWhatsApp(
    actual.stock
      ? mensajeConsulta(producto.nombre, etiqueta, actual.precio)
      : `Buenas, quería saber cuándo vuelve a haber stock de ${nombre}, ${etiqueta.toLowerCase()}.`
  );

  function elegir(nueva: string) {
    setElegida(nueva);
    // Deja el link listo para compartir esta presentación, sin sumar historial.
    window.history.replaceState(null, "", `#${nueva}`);
  }

  return (
    <>
      <article className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
        {/* Escenario */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="stage relative aspect-square overflow-hidden rounded-[24px] sm:aspect-[4/3] lg:aspect-[5/6]">
            {/* La capa animada lleva su propio fondo para que el blend funcione. */}
            <div key={actual.imagen} className="stage absolute inset-0 animate-swap">
              <div className="absolute inset-x-[18%] bottom-[8%] top-[8%] sm:top-[14%]">
                <ProductImage
                  src={actual.imagen}
                  alt={`${nombre} de ${producto.marca}, ${etiqueta.toLowerCase()}`}
                  sizes="(min-width: 1024px) 45vw, 90vw"
                  priority
                />
              </div>
            </div>
            {producto.notas.length > 0 && (
              <div className="absolute right-4 top-4 hidden w-56 rounded-[14px] border border-black/[0.06] bg-white p-4 sm:block lg:right-5 lg:top-5 lg:w-60">
                <p className="text-[11px] font-semibold text-[#6b5f4f]">Notas olfativas</p>
                <p className="mt-1.5 font-display text-base italic leading-snug text-[#1f1a14]">
                  {producto.notas.join(" · ")}
                </p>
              </div>
            )}
            {actual.tipo === "decant" && (
              <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-semibold text-cream">
                {etiqueta}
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
            <span>{[producto.marca, producto.categoria].filter(Boolean).join(" · ")}</span>
            <span aria-hidden="true" className="h-3.5 w-px bg-line-strong" />
            <StockBadge stock={actual.stock} />
          </div>

          {producto.descripcion && (
            <p className="mt-6 max-w-[60ch] text-base leading-7 text-cream-muted sm:text-lg sm:leading-8">
              {producto.descripcion}
            </p>
          )}

          {producto.notas.length > 0 && (
            <section aria-labelledby="notas" className="mt-8 sm:hidden">
              <h2 id="notas" className="text-sm font-semibold text-cream-faint">
                Notas olfativas
              </h2>
              <p className="mt-2 font-display text-xl italic leading-snug text-cream">
                {producto.notas.join(" · ")}
              </p>
            </section>
          )}

          {/* Selector de presentación */}
          {producto.presentaciones.length > 1 && (
            <fieldset className="mt-8">
              <legend className="text-sm font-semibold text-cream">Elegí la presentación</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {producto.presentaciones.map((p) => {
                  const activa = p.id === actual.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={activa}
                      onClick={() => elegir(clavePresentacion(p))}
                      className={`rounded-full border px-5 py-2.5 text-left text-sm transition-colors duration-300 ${
                        activa
                          ? "border-gold bg-gold/10 text-cream"
                          : "border-line-strong text-cream-muted hover:border-cream/40 hover:text-cream"
                      }`}
                    >
                      {etiquetaPresentacion(p)}
                      <span className="tabular ml-2 text-gold">{formatoPrecio(p.precio)}</span>
                      {!p.stock && <span className="ml-2 text-xs text-nostock">sin stock</span>}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* Precio y acción */}
          <div className="mt-8 rounded-[20px] border border-line bg-ink-raised p-5 sm:p-6">
            <div aria-live="polite">
              <p className="text-sm text-cream-faint">{etiqueta}</p>
              <p className="tabular mt-1 text-4xl font-semibold text-gold">
                {formatoPrecio(actual.precio)}
              </p>
            </div>

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 hidden h-14 items-center justify-center gap-2.5 rounded-full bg-gold px-7 text-base font-semibold text-ink transition-colors duration-300 hover:bg-gold-bright lg:flex"
            >
              <SiWhatsapp aria-hidden="true" className="size-5" />
              {actual.stock ? "Consultar por WhatsApp" : "Consultar disponibilidad"}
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
            {actual.stock ? "Consultar" : "Consultar stock"}
          </span>
          <span className="tabular rounded-full bg-ink/10 px-4 py-2.5">
            {formatoPrecio(actual.precio)}
          </span>
        </a>
      </div>
    </>
  );
}
