import type { NextRequest } from "next/server";

import { actualizarSesion } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return actualizarSesion(request);
}

// Solo el panel de administración necesita sesión; la tienda pública
// sigue sin pasar por el proxy.
export const config = {
  matcher: ["/admin/:path*"],
};
