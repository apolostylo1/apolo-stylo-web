"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { LuPlus, LuTrash2 } from "react-icons/lu";

import { borrarProducto, guardarProducto } from "@/app/admin/acciones";
import type { Grupo, ProductoFila, TipoPresentacion } from "@/lib/admin";
import { crearSlug } from "@/lib/catalogo";

import SubirFotos from "./SubirFotos";
import {
  Aviso,
  BotonBorrar,
  BotonGuardar,
  Campo,
  Casilla,
  claseBotonSecundario,
  claseCampo,
} from "./ui";

type Fila = {
  clave: string;
  id: string;
  tipo: TipoPresentacion;
  ml: string;
  precio: string;
  stock: string;
  imagen_url: string;
};

type Props = {
  producto?: ProductoFila;
  marcas: Grupo[];
  categorias: Grupo[];
  ordenSugerido?: number;
};

export default function ProductoForm({ producto, marcas, categorias, ordenSugerido = 0 }: Props) {
  const [estado, accion] = useActionState(guardarProducto, {});
  const [subiendo, setSubiendo] = useState(false);
  const [proxima, setProxima] = useState(1);
  const [fotos, setFotos] = useState(producto?.imagenes ?? []);
  const [d, setD] = useState({
    nombre: producto?.nombre ?? "",
    slug: producto?.slug ?? "",
    marca_id: producto?.marca_id ?? "",
    categoria_id: producto?.categoria_id ?? "",
    descripcion: producto?.descripcion ?? "",
    notas: producto?.notas.join(", ") ?? "",
    destacado: producto?.destacado ?? false,
    activo: producto?.activo ?? true,
    orden: String(producto?.orden ?? ordenSugerido),
  });
  const [filas, setFilas] = useState<Fila[]>(
    producto?.presentaciones.map((p) => ({
      clave: p.id,
      id: p.id,
      tipo: p.tipo,
      ml: p.ml === null ? "" : String(p.ml),
      precio: String(p.precio),
      stock: String(p.stock),
      imagen_url: p.imagen_url ?? "",
    })) ?? [
      { clave: "nueva-0", id: "", tipo: "frasco", ml: "", precio: "", stock: "0", imagen_url: "" },
    ]
  );

  function poner<K extends keyof typeof d>(campo: K, valor: (typeof d)[K]) {
    setD((actual) => ({ ...actual, [campo]: valor }));
  }

  function ponerFila(clave: string, cambio: Partial<Fila>) {
    setFilas((actual) => actual.map((f) => (f.clave === clave ? { ...f, ...cambio } : f)));
  }

  const datos = JSON.stringify({
    ...d,
    id: producto?.id ?? "",
    imagenes: fotos,
    notas: d.notas.split(",").map((n) => n.trim()).filter(Boolean),
    presentaciones: filas.map((f) => ({
      id: f.id,
      tipo: f.tipo,
      ml: f.ml,
      precio: f.precio,
      stock: f.stock,
      // Si la foto elegida se quitó del producto, se usa la principal.
      imagen_url: fotos.includes(f.imagen_url) ? f.imagen_url : "",
    })),
  });

  return (
    <form action={accion} className="mt-8 grid gap-10">
      <input type="hidden" name="datos" value={datos} />

      <section className="grid gap-5 sm:grid-cols-2">
        <Campo label="Nombre" className="sm:col-span-2">
          {(id) => (
            <input id={id} required maxLength={200} value={d.nombre} onChange={(e) => poner("nombre", e.target.value)} className={claseCampo} />
          )}
        </Campo>
        <Campo label="Marca">
          {(id) => (
            <select id={id} required value={d.marca_id} onChange={(e) => poner("marca_id", e.target.value)} className={claseCampo}>
              <option value="">Elegí una marca</option>
              {marcas.map((m) => <option key={m.id} value={m.id}>{m.nombre}</option>)}
            </select>
          )}
        </Campo>
        <Campo label="Categoría">
          {(id) => (
            <select id={id} required value={d.categoria_id} onChange={(e) => poner("categoria_id", e.target.value)} className={claseCampo}>
              <option value="">Elegí una categoría</option>
              {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          )}
        </Campo>
        <Campo label="Descripción" className="sm:col-span-2">
          {(id) => (
            <textarea id={id} rows={4} maxLength={2000} value={d.descripcion} onChange={(e) => poner("descripcion", e.target.value)} className={`${claseCampo} h-auto py-3 leading-6`} />
          )}
        </Campo>
        <Campo label="Notas olfativas" ayuda="Separadas por comas: Manzana, Canela, Vainilla" className="sm:col-span-2">
          {(id) => (
            <input id={id} value={d.notas} onChange={(e) => poner("notas", e.target.value)} className={claseCampo} />
          )}
        </Campo>
      </section>

      <section>
        <h2 className="font-display text-2xl text-cream">Presentaciones</h2>
        <ul className="mt-4 grid gap-3">
          {filas.map((f, i) => (
            <li key={f.clave} className="grid grid-cols-2 gap-3 rounded-[18px] border border-line bg-ink-raised p-4 lg:grid-cols-[1fr_5.5rem_1fr_6rem_1.3fr_auto] lg:items-end">
              <Campo label="Tipo">
                {(id) => (
                  <select id={id} value={f.tipo} onChange={(e) => ponerFila(f.clave, { tipo: e.target.value as TipoPresentacion })} className={claseCampo}>
                    <option value="frasco">Frasco</option>
                    <option value="decant">Decant</option>
                  </select>
                )}
              </Campo>
              <Campo label="ml">
                {(id) => (
                  <input id={id} type="number" inputMode="numeric" min={1} step={1} required={f.tipo === "decant"} value={f.ml} onChange={(e) => ponerFila(f.clave, { ml: e.target.value })} className={`${claseCampo} tabular`} />
                )}
              </Campo>
              <Campo label="Precio ($)">
                {(id) => (
                  <input id={id} type="number" inputMode="decimal" min={1} step="any" required value={f.precio} onChange={(e) => ponerFila(f.clave, { precio: e.target.value })} className={`${claseCampo} tabular`} />
                )}
              </Campo>
              <Campo label="Stock">
                {(id) => (
                  <input id={id} type="number" inputMode="numeric" min={0} step={1} required value={f.stock} onChange={(e) => ponerFila(f.clave, { stock: e.target.value })} className={`${claseCampo} tabular`} />
                )}
              </Campo>
              <Campo label="Foto">
                {(id) => (
                  <select id={id} value={fotos.includes(f.imagen_url) ? f.imagen_url : ""} onChange={(e) => ponerFila(f.clave, { imagen_url: e.target.value })} className={claseCampo}>
                    <option value="">Principal</option>
                    {fotos.map((foto, n) => <option key={foto} value={foto}>Foto {n + 1}</option>)}
                  </select>
                )}
              </Campo>
              <button
                type="button"
                disabled={filas.length === 1}
                onClick={() => setFilas((a) => a.filter((x) => x.clave !== f.clave))}
                aria-label={`Quitar presentación ${i + 1}`}
                className="flex size-11 items-center justify-center self-end rounded-full text-cream-muted transition-colors hover:bg-nostock/10 hover:text-nostock disabled:opacity-30"
              >
                <LuTrash2 aria-hidden="true" className="size-[18px]" />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            setFilas((a) => [...a, { clave: `nueva-${proxima}`, id: "", tipo: "decant", ml: "", precio: "", stock: "0", imagen_url: "" }]);
            setProxima((n) => n + 1);
          }}
          className={`${claseBotonSecundario} mt-4`}
        >
          <LuPlus aria-hidden="true" className="size-4" />
          Agregar presentación
        </button>
      </section>

      <section>
        <h2 className="mb-4 font-display text-2xl text-cream">Fotos</h2>
        <SubirFotos fotos={fotos} onChange={setFotos} onSubiendo={setSubiendo} carpeta={producto?.slug || crearSlug(d.nombre) || "nuevos"} />
      </section>

      <section className="grid gap-5 sm:grid-cols-2">
        <Casilla label="Visible en la tienda" ayuda="Si lo desmarcás, solo se ve acá en el panel." checked={d.activo} onChange={(e) => poner("activo", e.target.checked)} />
        <Casilla label="Destacado" ayuda="Aparece en el escaparate de la portada mientras tenga stock." checked={d.destacado} onChange={(e) => poner("destacado", e.target.checked)} />
        <Campo label="Orden" ayuda="Los números más bajos aparecen primero.">
          {(id) => (
            <input id={id} type="number" inputMode="numeric" min={0} step={1} required value={d.orden} onChange={(e) => poner("orden", e.target.value)} className={`${claseCampo} tabular`} />
          )}
        </Campo>
        <Campo label="Dirección web" ayuda={`/perfume/${crearSlug(d.slug || d.nombre) || "…"}. Si la cambiás, los links que ya compartiste dejan de funcionar.`}>
          {(id) => (
            <input id={id} value={d.slug} placeholder={crearSlug(d.nombre)} onChange={(e) => poner("slug", e.target.value)} className={claseCampo} />
          )}
        </Campo>
      </section>

      <div className="sticky bottom-0 -mx-4 grid gap-3 border-t border-line bg-ink px-4 py-4 sm:mx-0 sm:px-0">
        <Aviso estado={estado} />
        <div className="flex flex-wrap items-center gap-3">
          <BotonGuardar disabled={subiendo}>
            {subiendo ? "Subiendo fotos…" : producto ? "Guardar cambios" : "Crear producto"}
          </BotonGuardar>
          <Link href="/admin" className={claseBotonSecundario}>Cancelar</Link>
          {producto && (
            <BotonBorrar
              accion={() => borrarProducto(producto.id)}
              pregunta={`¿Borrar "${producto.nombre}" y sus presentaciones? No se puede deshacer. Si solo querés ocultarlo, desmarcá "Visible en la tienda".`}
            >
              Borrar producto
            </BotonBorrar>
          )}
        </div>
      </div>
    </form>
  );
}
