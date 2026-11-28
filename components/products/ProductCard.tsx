import Link from "next/link";

import ProductImage from "@/components/ui/ProductImage";
import StockBadge from "@/components/ui/StockBadge";
import { formatoPrecio, nombreVisible, type Articulo } from "@/lib/catalogo";

export default function ProductCard({ articulo }: { articulo: Articulo }) {
  const { href, nombre, marca, categoria, precio, desde, imagen, stock, tipo, etiqueta } =
    articulo;

  return (
    <Link href={href} className="group flex flex-col rounded-[18px]">
      <div className="stage relative aspect-[4/5] overflow-hidden rounded-[18px] ring-1 ring-inset ring-transparent transition duration-500 ease-out-expo group-hover:ring-gold/60">
        <div className="absolute inset-x-[14%] bottom-[9%] top-[10%]">
          <ProductImage
            key={imagen}
            src={imagen}
            alt={`${nombreVisible(nombre)} de ${marca}`}
            sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 90vw"
            className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
          />
        </div>
        {tipo === "decant" && (
          <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-semibold text-cream">
            {etiqueta}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-3.5">
        <h3 className="font-display text-lg leading-tight text-cream text-balance transition-colors group-hover:text-gold-bright sm:text-xl">
          {nombreVisible(nombre)}
        </h3>
        <p className="mt-1 text-xs text-cream-faint">
          {[marca, categoria].filter(Boolean).join(" · ")}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-3">
          <p className="tabular text-base font-semibold text-gold sm:text-lg">
            {desde && <span className="text-xs font-normal text-cream-faint">Desde </span>}
            {formatoPrecio(precio)}
          </p>
          <StockBadge stock={stock} />
        </div>
      </div>
    </Link>
  );
}
