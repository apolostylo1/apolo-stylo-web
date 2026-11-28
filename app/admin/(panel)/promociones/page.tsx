import Link from "next/link";

import { exigirAdmin } from "@/lib/admin";
import { formatoPrecio } from "@/lib/catalogo";

export default async function PromocionesAdminPage() {
  const { supabase } = await exigirAdmin();
  const { data, error } = await supabase
    .from("promociones")
    .select("id, nombre, marca, precio, precio_promo, activo")
    .order("orden")
    .order("nombre");
  if (error) throw new Error(error.message);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl text-cream">Promociones</h1>
        <Link
          href="/admin/promociones/nueva"
          className="inline-flex h-11 items-center rounded-full bg-gold px-6 text-sm font-semibold text-ink transition-colors hover:bg-gold-bright"
        >
          Agregar promoción
        </Link>
      </div>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {data.map((p) => (
          <li key={p.id}>
            <Link href={`/admin/promociones/${p.id}`} className="flex items-center justify-between gap-4 py-4 transition-colors hover:bg-ink-raised">
              <span className="min-w-0">
                <span className="block truncate font-medium text-cream">{p.nombre}</span>
                <span className="text-xs text-cream-faint">
                  {[p.marca, !p.activo && "Oculta"].filter(Boolean).join(" · ")}
                </span>
              </span>
              <span className="tabular shrink-0 text-sm">
                <span className="text-cream-faint line-through">{formatoPrecio(p.precio)}</span>{" "}
                <span className="font-semibold text-gold">{formatoPrecio(p.precio_promo)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {!data.length && (
        <p className="py-10 text-center text-sm text-cream-muted">
          Todavía no hay promociones. Agregá la primera.
        </p>
      )}
    </>
  );
}
