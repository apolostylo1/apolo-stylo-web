"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Productos" },
  { href: "/admin/promociones", label: "Promociones" },
  { href: "/admin/marcas", label: "Marcas" },
  { href: "/admin/categorias", label: "Categorías" },
];

export default function Menu() {
  const ruta = usePathname();
  const activo = (href: string) =>
    href === "/admin"
      ? ruta === "/admin" || ruta.startsWith("/admin/productos")
      : ruta.startsWith(href);

  return (
    <nav aria-label="Panel" className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none]">
      <ul className="flex gap-6 text-sm text-cream-muted">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={activo(href) ? "page" : undefined}
              className="inline-flex h-11 items-center whitespace-nowrap transition-colors hover:text-cream aria-[current=page]:text-gold"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
