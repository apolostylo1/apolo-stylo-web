"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

import { borrarPromocion, guardarPromocion } from "@/app/admin/acciones";
import type { PromocionFila } from "@/lib/admin";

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

export default function PromocionForm({ promocion }: { promocion?: PromocionFila }) {
  const [estado, accion] = useActionState(
    guardarPromocion.bind(null, promocion?.id ?? null),
    {}
  );
  const [subiendo, setSubiendo] = useState(false);
  const [fotos, setFotos] = useState(promocion?.imagen_url ? [promocion.imagen_url] : []);
  // Controlados: si la acción devuelve un error no se pierde lo escrito.
  const [d, setD] = useState({
    nombre: promocion?.nombre ?? "",
    marca: promocion?.marca ?? "",
    descripcion: promocion?.descripcion ?? "",
    precio: String(promocion?.precio ?? ""),
    precio_promo: String(promocion?.precio_promo ?? ""),
    orden: String(promocion?.orden ?? 0),
    activo: promocion?.activo ?? true,
  });
  function campo(nombre: Exclude<keyof typeof d, "activo">) {
    return {
      name: nombre,
      value: d[nombre],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setD((a) => ({ ...a, [nombre]: e.target.value })),
    };
  }

  return (
    <form action={accion} className="mt-8 grid max-w-3xl gap-8">
      <input type="hidden" name="imagen_url" value={fotos[0] ?? ""} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo label="Nombre">
          {(id) => <input id={id} required maxLength={200} {...campo("nombre")} className={claseCampo} />}
        </Campo>
        <Campo label="Marca">
          {(id) => <input id={id} maxLength={80} {...campo("marca")} className={claseCampo} />}
        </Campo>
        <Campo label="Descripción" className="sm:col-span-2">
          {(id) => <textarea id={id} rows={3} maxLength={500} {...campo("descripcion")} className={`${claseCampo} h-auto py-3 leading-6`} />}
        </Campo>
        <Campo label="Precio normal ($)">
          {(id) => <input id={id} type="number" inputMode="decimal" min={1} step="any" required {...campo("precio")} className={`${claseCampo} tabular`} />}
        </Campo>
        <Campo label="Precio de promoción ($)">
          {(id) => <input id={id} type="number" inputMode="decimal" min={1} step="any" required {...campo("precio_promo")} className={`${claseCampo} tabular`} />}
        </Campo>
        <Campo label="Orden" ayuda="Los números más bajos aparecen primero.">
          {(id) => <input id={id} type="number" inputMode="numeric" min={0} step={1} required {...campo("orden")} className={`${claseCampo} tabular`} />}
        </Campo>
        <div className="sm:pt-8">
          <Casilla name="activo" label="Visible en la tienda" checked={d.activo} onChange={(e) => setD((a) => ({ ...a, activo: e.target.checked }))} />
        </div>
      </div>
      <section>
        <h2 className="mb-4 font-display text-2xl text-cream">Foto</h2>
        <SubirFotos una fotos={fotos} onChange={setFotos} onSubiendo={setSubiendo} carpeta="promociones" />
      </section>
      <Aviso estado={estado} />
      <div className="flex flex-wrap items-center gap-3">
        <BotonGuardar disabled={subiendo}>{promocion ? "Guardar cambios" : "Crear promoción"}</BotonGuardar>
        <Link href="/admin/promociones" className={claseBotonSecundario}>Cancelar</Link>
        {promocion && (
          <BotonBorrar accion={() => borrarPromocion(promocion.id)} pregunta={`¿Borrar la promoción "${promocion.nombre}"? No se puede deshacer.`}>
            Borrar promoción
          </BotonBorrar>
        )}
      </div>
    </form>
  );
}
