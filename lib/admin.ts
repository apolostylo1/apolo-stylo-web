import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

export type Grupo = { id: string; nombre: string; slug: string; orden: number };

export type TipoPresentacion = "frasco" | "decant";

export type PresentacionFila = {
  id: string;
  tipo: TipoPresentacion;
  ml: number | null;
  precio: number;
  stock: number;
  imagen_url: string | null;
};

export type ProductoFila = {
  id: string;
  nombre: string;
  slug: string;
  marca_id: string | null;
  categoria_id: string | null;
  descripcion: string | null;
  notas: string[];
  imagenes: string[];
  destacado: boolean;
  activo: boolean;
  orden: number;
  presentaciones: PresentacionFila[];
};

export type PromocionFila = {
  id: string;
  nombre: string;
  marca: string;
  descripcion: string;
  precio: number;
  precio_promo: number;
  imagen_url: string | null;
  activo: boolean;
  orden: number;
};

/*
  Devuelve el cliente de Supabase solo si quien pide es admin; si no, manda al
  login. Se llama en cada página y en cada acción: un layout no alcanza, porque
  las acciones se pueden invocar directamente. RLS es la segunda barrera.
*/
export async function exigirAdmin() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const usuario = data?.claims?.sub;
  if (!usuario) redirect("/admin/login");

  const { data: fila } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", usuario)
    .maybeSingle();
  if (!fila) redirect("/admin/login?error=permiso");

  return { supabase, email: String(data.claims.email ?? "") };
}
