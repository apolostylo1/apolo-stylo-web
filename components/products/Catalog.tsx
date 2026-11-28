"use client";

import { useMemo, useState } from "react";
import { LuChevronDown, LuSearch, LuX } from "react-icons/lu";

import { nombreVisible, type Articulo, type TipoPresentacion } from "@/lib/catalogo";

import ProductCard from "./ProductCard";

const TIPOS: { valor: TipoPresentacion; label: string }[] = [
  { valor: "frasco", label: "Perfumes" },
  { valor: "decant", label: "Decants" },
];

const POR_PAGINA = 12;

const ETIQUETA_CATEGORIA: Record<string, string> = {
  Árabe: "Árabes",
};

type Props = {
  perfumes: Articulo[];
  decants: Articulo[];
  categorias: string[];
};

export default function Catalog({ perfumes, decants, categorias }: Props) {
  const [tipo, setTipo] = useState<TipoPresentacion>("frasco");
  const [categoria, setCategoria] = useState("Todos");
  const [marca, setMarca] = useState("Todas");
  const [busqueda, setBusqueda] = useState("");
  const [limite, setLimite] = useState(POR_PAGINA);

  // Cualquier cambio de filtro vuelve a mostrar la primera tanda.
  const conReinicio =
    <T,>(setter: (valor: T) => void) =>
    (valor: T) => {
      setter(valor);
      setLimite(POR_PAGINA);
    };

  const productos = tipo === "frasco" ? perfumes : decants;

  const marcas = useMemo(
    () => [...new Set(productos.map((p) => p.marca).filter(Boolean))].sort((a, b) => a.localeCompare(b, "es")),
    [productos]
  );

  const filtrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return productos
      .filter(
        (p) =>
          (!texto ||
            nombreVisible(p.nombre).toLowerCase().includes(texto) ||
            p.marca.toLowerCase().includes(texto)) &&
          (categoria === "Todos" || p.categoria === categoria) &&
          (marca === "Todas" || p.marca === marca)
      )
      // Primero lo que hay en stock, manteniendo el orden original.
      .sort((a, b) => Number(b.stock) - Number(a.stock));
  }, [productos, busqueda, categoria, marca]);

  const hayFiltros = categoria !== "Todos" || marca !== "Todas" || busqueda !== "";

  const limpiar = () => {
    setCategoria("Todos");
    setMarca("Todas");
    setBusqueda("");
    setLimite(POR_PAGINA);
  };

  const visibles = filtrados.slice(0, limite);
  const restantes = filtrados.length - visibles.length;

  return (
    <section id="catalogo" className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 md:mt-32 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
        <div>
          <h2 className="font-display text-5xl leading-none text-cream sm:text-6xl">
            Catálogo
          </h2>
          <p className="mt-4 text-cream-muted">
            Precios actualizados y stock disponible. Tocá un producto para ver
            sus notas y consultarlo.
          </p>
        </div>

        {/* Perfumes / Decants */}
        <div
          role="group"
          aria-label="Tipo de producto"
          className="inline-flex rounded-full border border-line-strong p-1"
        >
          {TIPOS.map(({ valor, label }) => {
            const activo = tipo === valor;
            return (
              <button
                key={valor}
                type="button"
                aria-pressed={activo}
                onClick={() => {
                  setTipo(valor);
                  setMarca("Todas");
                  setLimite(POR_PAGINA);
                }}
                className={`h-10 rounded-full px-5 text-sm font-semibold transition-colors duration-300 ${
                  activo ? "bg-gold text-ink" : "text-cream-muted hover:text-cream"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtros */}
      <div className="mt-10 flex flex-col gap-3 border-y border-line py-4 lg:flex-row lg:items-center">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
          {["Todos", ...categorias].map((cat) => {
            const activo = categoria === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={activo}
                onClick={() => conReinicio(setCategoria)(cat)}
                className={`h-10 shrink-0 rounded-full border px-4 text-sm transition-colors duration-300 ${
                  activo
                    ? "border-gold bg-gold/10 text-cream"
                    : "border-line-strong text-cream-muted hover:border-cream/40 hover:text-cream"
                }`}
              >
                {ETIQUETA_CATEGORIA[cat] ?? cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:ml-auto">
          <label className="relative block sm:flex-1 lg:w-72 lg:flex-none">
            <span className="sr-only">Buscar por nombre o marca</span>
            <LuSearch
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-cream-faint"
            />
            <input
              type="search"
              placeholder="Buscar por nombre o marca"
              value={busqueda}
              onChange={(e) => conReinicio(setBusqueda)(e.target.value)}
              className="h-11 w-full rounded-full border border-line-strong bg-ink-raised pl-11 pr-4 text-sm text-cream placeholder:text-cream-faint transition-colors focus:border-gold/70 focus:outline-none"
            />
          </label>

          <label className="relative block sm:w-56">
            <span className="sr-only">Filtrar por marca</span>
            <select
              value={marca}
              onChange={(e) => conReinicio(setMarca)(e.target.value)}
              className="h-11 w-full appearance-none rounded-full border border-line-strong bg-ink-raised pl-4 pr-10 text-sm text-cream transition-colors focus:border-gold/70 focus:outline-none"
            >
              <option value="Todas">Todas las marcas</option>
              {marcas.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <LuChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-cream-faint"
            />
          </label>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between text-sm text-cream-faint">
        <p aria-live="polite">
          {filtrados.length} {filtrados.length === 1 ? "producto" : "productos"}
        </p>
        {hayFiltros && (
          <button
            type="button"
            onClick={limpiar}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-cream"
          >
            <LuX aria-hidden="true" className="size-3.5" />
            Limpiar filtros
          </button>
        )}
      </div>

      {filtrados.length > 0 ? (
        <>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            {visibles.map((articulo) => (
              <ProductCard key={articulo.slug} articulo={articulo} />
            ))}
          </div>
          {restantes > 0 && (
            <div className="mt-10 flex flex-col items-center gap-3">
              <p className="text-sm text-cream-faint">
                Mostrando {visibles.length} de {filtrados.length}
              </p>
              <button
                type="button"
                onClick={() => setLimite((l) => l + POR_PAGINA)}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-sm font-medium text-cream transition-colors duration-300 hover:border-gold/60 hover:bg-white/[0.03]"
              >
                Ver más productos
                <LuChevronDown aria-hidden="true" className="size-4" />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-5 flex flex-col items-center rounded-[20px] border border-line px-6 py-16 text-center">
          <p className="font-display text-2xl text-cream">
            No encontramos ese perfume en el catálogo.
          </p>
          <p className="mt-3 max-w-md text-sm leading-6 text-cream-muted">
            Probá con otro nombre o marca, o pedilo por WhatsApp: también
            trabajamos por pedido.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={limpiar}
              className="h-11 rounded-full border border-line-strong px-5 text-sm text-cream transition-colors hover:border-gold/60"
            >
              Limpiar filtros
            </button>
            <a
              href="#pedidos"
              className="inline-flex h-11 items-center rounded-full bg-gold px-5 text-sm font-semibold text-ink transition-colors hover:bg-gold-bright"
            >
              Hacer un pedido
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
