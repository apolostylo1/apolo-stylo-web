import { LuArrowUp } from "react-icons/lu";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

import { Wordmark } from "@/components/navbar/Navbar";
import EnlaceSeccion from "@/components/ui/EnlaceSeccion";
import { INSTAGRAM_URL, linkWhatsApp } from "@/lib/catalogo";

const NAVEGACION = [
  { href: "/#catalogo", label: "Catálogo" },
  { href: "/promociones", label: "Promociones" },
  { href: "/#pedidos", label: "Pedidos especiales" },
];

export default function Footer() {
  return (
    <footer id="contacto" className="mt-28 border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Wordmark />
          <p className="mt-5 max-w-xs text-sm leading-6 text-cream-muted">
            Perfumes árabes y de diseñador originales. Envíos a todo el país.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-cream-faint">Navegación</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {NAVEGACION.map((link) => (
              <li key={link.href}>
                <EnlaceSeccion
                  href={link.href}
                  className="text-cream-muted transition-colors hover:text-cream"
                >
                  {link.label}
                </EnlaceSeccion>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-cream-faint">Contacto</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={linkWhatsApp("Buenas, quiero consultar por un perfume.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-cream-muted transition-colors hover:text-cream"
              >
                <SiWhatsapp aria-hidden="true" className="size-4" />
                WhatsApp · 11 2282-3596
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-cream-muted transition-colors hover:text-cream"
              >
                <SiInstagram aria-hidden="true" className="size-4" />
                @apolo.stylo
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-6 text-xs text-cream-faint sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Apolo Stylo</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-cream"
          >
            Volver arriba
            <LuArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
