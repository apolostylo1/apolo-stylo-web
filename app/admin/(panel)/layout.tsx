import type { Metadata } from "next";
import Link from "next/link";

import { salir } from "@/app/admin/acciones";
import Menu from "@/components/admin/Menu";
import { exigirAdmin } from "@/lib/admin";

export const metadata: Metadata = {
  title: "Panel",
  robots: { index: false, follow: false },
};

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { email } = await exigirAdmin();
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-4 pb-16 sm:px-6">
      <header className="border-b border-line">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 pt-4">
          <p className="font-display text-xl text-cream">Panel de Apolo Stylo</p>
          <div className="flex items-center gap-5 text-sm text-cream-muted">
            <span className="hidden sm:inline">{email}</span>
            <Link href="/" className="inline-flex h-11 items-center transition-colors hover:text-cream">
              Ver tienda
            </Link>
            <form action={salir}>
              <button type="submit" className="h-11 transition-colors hover:text-cream">
                Salir
              </button>
            </form>
          </div>
        </div>
        <Menu />
      </header>
      <main className="pt-8">{children}</main>
    </div>
  );
}
