"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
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

// Desplazamiento horizontal mínimo, en px, para cambiar deslizando el dedo.
const DESLIZAR = 40;

export default function Destacados({ destacados }: { destacados: Articulo[] }) {
  const [indice, setIndice] = useState(0);
  // Las demás fotos se piden recién cuando alguien se acerca al carrusel.
  const [cerca, setCerca] = useState(false);
  const toque = useRef<{ x: number; y: number } | null>(null);

  const total = destacados.length;
  // Si se quita un destacado, el índice puede quedar fuera de la lista.
  const actual = indice < total ? indice : 0;
  const producto = destacados[actual];
  const varios = total > 1;

  const mover = (paso: number) => {
    setCerca(true);
    setIndice((actual + paso + total) % total);
  };

  const claseFlecha =
    "flex size-11 items-center justify-center rounded-full border border-line-strong text-cream transition-colors duration-300 hover:border-gold/60 hover:text-gold-bright";

  return (
    <section
      aria-label="Perfumes destacados"
      aria-roledescription={varios ? "carrusel" : undefined}
      onPointerEnter={() => setCerca(true)}
      onFocus={() => setCerca(true)}
    >
      <div
        className="stage relative aspect-[4/3] touch-pan-y overflow-hidden rounded-[24px] md:aspect-auto md:h-[clamp(19rem,calc(100svh-24rem),26rem)] lg:h-[clamp(19rem,calc(100svh-24rem),34rem)]"
        onTouchStart={(e) => {
          const { clientX: x, clientY: y } = e.touches[0];
          toque.current = { x, y };
          setCerca(true);
        }}
        onTouchEnd={(e) => {
          const inicio = toque.current;
          toque.current = null;
          if (!inicio || !varios) return;
          const dx = e.changedTouches[0].clientX - inicio.x;
          const dy = e.changedTouches[0].clientY - inicio.y;
          if (Math.abs(dx) > DESLIZAR && Math.abs(dx) > Math.abs(dy)) mover(dx < 0 ? 1 : -1);
        }}
      >
        {destacados.map((item, i) =>
          i === actual || cerca ? (
            // Cada capa lleva su propio fondo para que el blend de la foto
            // funcione durante el fundido.
            <div
              key={item.slug}
              aria-hidden={i !== actual}
              className={`stage absolute inset-0 ${i === actual ? "animate-swap" : "invisible"}`}
            >
              <div className="absolute inset-x-[16%] bottom-[19%] top-[6%] lg:bottom-[14%] lg:top-[8%]">
                <ProductImage
                  src={item.imagen}
                  alt={`${nombreVisible(item.nombre)} de ${item.marca}`}
                  sizes="(min-width: 1024px) 420px, (min-width: 768px) 34vw, 68vw"
                  priority={i === 0}
                />
              </div>
            </div>
          ) : null
        )}

        <Link
          href={producto.href}
          className="absolute bottom-3 left-1/2 inline-flex h-9 -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-black/[0.06] bg-white px-4 text-xs font-medium text-[#1f1a14] transition-colors hover:bg-[#fbf8f3] lg:bottom-5"
        >
          Ver ficha completa
          <LuArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      <div className="mt-3 flex items-center justify-between gap-4 md:mt-4">
        <div aria-live="polite" className="min-w-0">
          <h2 className="truncate font-display text-2xl leading-tight text-cream lg:text-3xl">
            {nombreVisible(producto.nombre)}
          </h2>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm">
            <span className="tabular font-semibold text-gold">
              {formatoPrecio(producto.precio)}
            </span>
            <StockBadge stock={producto.stock} />
            <a
              href={linkWhatsApp(
                mensajeConsulta(producto.nombre, producto.etiqueta, producto.precio)
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 font-medium text-cream underline-offset-4 transition-colors hover:text-gold-bright hover:underline"
            >
              <SiWhatsapp aria-hidden="true" className="size-3.5" />
              Consultar
            </a>
          </div>
        </div>

        {varios && (
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={() => mover(-1)} aria-label="Destacado anterior" className={claseFlecha}>
              <LuArrowLeft aria-hidden="true" className="size-[18px]" />
            </button>
            <button type="button" onClick={() => mover(1)} aria-label="Destacado siguiente" className={claseFlecha}>
              <LuArrowRight aria-hidden="true" className="size-[18px]" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
