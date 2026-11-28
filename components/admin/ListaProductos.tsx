"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { formatoPrecio } from "@/lib/catalogo";
import type { PresentacionFila } from "@/lib/admin";

import { claseCampo } from "./ui";

export type ItemProducto = {
  id: string;
  nombre: string;
  marca: string;
  imagen: string | null;
  activo: boolean;
  destacado: boolean;
  presentaciones: Pick<PresentacionFila, "id" | "tipo" | "ml" | "precio" | "stock">[];
};

const FILTROS = {
  todos: "Todos",
  sinStock: "Con algo sin stock",
  ocultos: "Ocultos",
  destacados: "Destacados",
  sinFoto: "Sin foto",
} as const;

function pasa(p: ItemProducto, filtro: keyof typeof FILTROS) {
  if (filtro === "sinStock") return p.presentaciones.some((x) => x.stock === 0);
  if (filtro === "ocultos") return !p.activo;
  if (filtro === "destacados") return p.destacado;
  if (filtro === "sinFoto") return !p.imagen;
  return true;
}

export default function ListaProductos({ productos }: { productos: ItemProducto[] }) {
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<keyof typeof FILTROS>("todos");
  const texto = busqueda.trim().toLowerCase();
  const visibles = productos.filter(
    (p) => pasa(p, filtro) && `${p.nombre} ${p.marca}`.toLowerCase().includes(texto)
  );

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscar por nombre o marca" aria-label="Buscar por nombre o marca" className={claseCampo} />
        <select value={filtro} onChange={(e) => setFiltro(e.target.value as keyof typeof FILTROS)} aria-label="Filtrar productos" className={`${claseCampo} sm:max-w-56`}>
          {Object.entries(FILTROS).map(([valor, label]) => (
            <option key={valor} value={valor}>{label}</option>
          ))}
        </select>
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-cream-faint">
        {visibles.length} {visibles.length === 1 ? "producto" : "productos"}
      </p>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {visibles.map((p) => (
          <li key={p.id}>
            <Link href={`/admin/productos/${p.id}`} className="flex items-center gap-4 py-3 transition-colors hover:bg-ink-raised">
              <span className="stage relative size-14 shrink-0 overflow-hidden rounded-[14px]">
                {p.imagen && (
                  <Image src={p.imagen} alt="" fill sizes="56px" className="object-contain p-1 mix-blend-multiply" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium text-cream">{p.nombre}</span>
                <span className="block truncate text-xs text-cream-faint">
                  {[p.marca, p.destacado && "Destacado", !p.activo && "Oculto"].filter(Boolean).join(" · ")}
                </span>
              </span>
              <span className="tabular shrink-0 text-right text-xs leading-5 text-cream-muted sm:text-sm">
                {p.presentaciones.map((x) => (
                  <span key={x.id} className="block">
                    {x.tipo === "decant" ? "Decant" : "Frasco"}
                    {x.ml ? ` ${x.ml} ml` : ""} <span className="text-gold">{formatoPrecio(x.precio)}</span>{" "}
                    <span className={x.stock ? "text-stock" : "text-nostock"}>
                      {x.stock ? `${x.stock} en stock` : "sin stock"}
                    </span>
                  </span>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {!visibles.length && (
        <p className="py-10 text-center text-sm text-cream-muted">
          No hay productos que coincidan. Probá con otra búsqueda o filtro.
        </p>
      )}
    </div>
  );
}
