import { LuArrowRight } from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";

import { linkWhatsApp } from "@/lib/catalogo";

export default function SpecialOrder() {
  return (
    <section id="pedidos" className="mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-10 rounded-[24px] border border-line bg-ink-raised p-7 sm:p-10 md:grid-cols-[1.3fr_1fr] md:items-center md:gap-16 lg:p-14">
        <div>
          <h2 className="font-display text-4xl leading-[1.05] text-cream text-balance sm:text-5xl">
            ¿No encontrás el perfume que buscás?
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-cream-muted">
            Trabajamos también por pedido. Si no aparece en el catálogo,
            escribinos por WhatsApp y lo buscamos para vos.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <ul className="grid gap-3 text-sm text-cream-muted">
            {["Perfumes árabes", "Perfumes de diseñador", "Productos originales"].map(
              (item) => (
                <li
                  key={item}
                  className="flex items-center justify-between border-b border-line pb-3"
                >
                  {item}
                  <LuArrowRight aria-hidden="true" className="size-4 text-gold/70" />
                </li>
              )
            )}
          </ul>

          <a
            href={linkWhatsApp(
              "Buenas, quisiera consultar por un perfume que no figura en el catálogo."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 items-center justify-center gap-2.5 rounded-full bg-gold px-7 text-base font-semibold text-ink transition-colors duration-300 hover:bg-gold-bright"
          >
            <SiWhatsapp aria-hidden="true" className="size-5" />
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
