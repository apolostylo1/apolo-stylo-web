"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";

import { linkWhatsApp } from "@/lib/catalogo";

const LINKS = [
  { href: "/#catalogo", label: "Catálogo" },
  { href: "/promociones", label: "Promociones" },
  { href: "/#pedidos", label: "Pedidos especiales" },
  { href: "/#contacto", label: "Contacto" },
];

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Apolo Stylo, ir al inicio"
      className={`flex items-center gap-2.5 ${className}`}
    >
      <Image
        src="/logo.png"
        alt=""
        width={64}
        height={64}
        className="size-8 rounded-[6px]"
      />
      <span className="font-display text-lg font-medium tracking-[0.28em] text-cream">
        APOLO <span className="text-gold">STYLO</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const pathname = usePathname();
  const [rutaAnterior, setRutaAnterior] = useState(pathname);

  // Cerrar el menú al cambiar de página.
  if (pathname !== rutaAnterior) {
    setRutaAnterior(pathname);
    setMenuAbierto(false);
  }

  // Bloquear el scroll del fondo mientras el menú está abierto.
  useEffect(() => {
    document.body.style.overflow = menuAbierto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuAbierto]);

  const esActivo = (href: string) => href === pathname;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-xl">
      <nav
        aria-label="Principal"
        className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center px-4 sm:px-6 md:h-[72px] lg:grid-cols-[1fr_auto_1fr] lg:px-8"
      >
        <ul className="hidden items-center gap-7 text-sm text-cream-muted lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={esActivo(link.href) ? "page" : undefined}
                className="transition-colors duration-300 hover:text-cream aria-[current=page]:text-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Wordmark className="justify-self-start lg:justify-self-center" />

        <div className="flex items-center justify-end gap-2">
          <a
            href={linkWhatsApp("Buenas, quiero consultar por un perfume.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-gold-bright sm:inline-flex"
          >
            <SiWhatsapp aria-hidden="true" className="size-4" />
            Consultar
          </a>

          <button
            type="button"
            onClick={() => setMenuAbierto((abierto) => !abierto)}
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            className="flex size-10 items-center justify-center rounded-full border border-line-strong text-cream transition-colors hover:border-gold/60 lg:hidden"
          >
            {menuAbierto ? (
              <LuX aria-hidden="true" className="size-5" />
            ) : (
              <LuMenu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </nav>

      {menuAbierto && (
        <div
          id="menu-movil"
          className="h-[calc(100dvh-4rem)] animate-sheet overflow-y-auto border-t border-line bg-ink px-4 pb-10 pt-4 sm:px-6 lg:hidden"
        >
          <ul className="divide-y divide-line">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuAbierto(false)}
                  aria-current={esActivo(link.href) ? "page" : undefined}
                  className="flex items-center justify-between py-5 font-display text-3xl text-cream transition-colors hover:text-gold aria-[current=page]:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <a
            href={linkWhatsApp("Buenas, quiero consultar por un perfume.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex h-14 items-center justify-center gap-2.5 rounded-full bg-gold text-base font-semibold text-ink transition-colors hover:bg-gold-bright"
          >
            <SiWhatsapp aria-hidden="true" className="size-5" />
            Consultar por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
