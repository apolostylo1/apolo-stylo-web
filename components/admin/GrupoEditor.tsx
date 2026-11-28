"use client";

import { useActionState, useState } from "react";

import { borrarGrupo, guardarGrupo, type TablaGrupo } from "@/app/admin/acciones";
import type { Grupo } from "@/lib/admin";

import { Aviso, BotonBorrar, BotonGuardar, claseCampo } from "./ui";

function FilaGrupo({
  tabla,
  grupo,
  ordenSugerido = 0,
}: {
  tabla: TablaGrupo;
  grupo?: Grupo;
  ordenSugerido?: number;
}) {
  const [estado, accion] = useActionState(
    guardarGrupo.bind(null, tabla, grupo?.id ?? null),
    {}
  );
  const [nombre, setNombre] = useState(grupo?.nombre ?? "");
  const [orden, setOrden] = useState(String(grupo?.orden ?? ordenSugerido));
  const que = tabla === "marcas" ? "marca" : "categoría";

  return (
    <form action={accion} className="grid gap-2 py-3">
      <div className="flex flex-wrap items-center gap-3">
        <input name="nombre" required maxLength={80} value={nombre} onChange={(e) => setNombre(e.target.value)} aria-label={grupo ? `Nombre de ${grupo.nombre}` : `Nombre de la nueva ${que}`} placeholder={`Nueva ${que}`} className={`${claseCampo} min-w-48 flex-1`} />
        <input name="orden" type="number" inputMode="numeric" min={0} step={1} required value={orden} onChange={(e) => setOrden(e.target.value)} aria-label={grupo ? `Orden de ${grupo.nombre}` : "Orden"} className={`${claseCampo} tabular !w-20`} />
        <BotonGuardar>{grupo ? "Guardar" : "Agregar"}</BotonGuardar>
        {grupo && (
          <BotonBorrar accion={() => borrarGrupo(tabla, grupo.id)} pregunta={`¿Borrar "${grupo.nombre}"?`} />
        )}
      </div>
      <Aviso estado={estado} />
    </form>
  );
}

export default function GrupoEditor({ tabla, grupos }: { tabla: TablaGrupo; grupos: Grupo[] }) {
  const siguiente = Math.max(0, ...grupos.map((g) => g.orden)) + 1;
  return (
    <div className="mt-8 max-w-3xl">
      {/* La clave cambia al agregar una, y así el formulario vuelve a estar vacío. */}
      <FilaGrupo key={`nueva-${grupos.length}`} tabla={tabla} ordenSugerido={siguiente} />
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {grupos.map((g) => (
          <li key={g.id}>
            <FilaGrupo tabla={tabla} grupo={g} />
          </li>
        ))}
      </ul>
    </div>
  );
}
