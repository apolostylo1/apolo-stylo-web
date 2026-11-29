import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

import EnlaceSeccion from "@/components/ui/EnlaceSeccion";
import type { Articulo } from "@/lib/catalogo";

import Destacados from "./Destacados";

export default function Hero({ destacados }: { destacados: Articulo[] }) {
  return (
    <section
      id="inicio"
      className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 md:pt-[8.75rem] lg:px-8"
    >
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-16">
        <div className="animate-rise">
          <h1 className="font-display text-[2.75rem] leading-[0.98] tracking-[-0.02em] text-cream text-balance sm:text-6xl md:text-5xl lg:text-7xl xl:text-[5.25rem]">
            Encontrá tu <em className="text-gold">aroma ideal.</em>
          </h1>
          <p className="mt-3 text-[15px] leading-6 text-cream-muted sm:hidden">
            Perfumes árabes, de diseñador y de nicho. 100% originales.
          </p>
          <p className="mt-5 hidden max-w-md text-lg leading-7 text-cream-muted sm:block">
            Fragancias árabes, de diseñador y de nicho para expresar tu estilo
            y dejar una impresión inolvidable.
          </p>

          <div className="mt-5 flex flex-wrap gap-2 sm:gap-3 md:mt-8">
            <Link
              href="/promociones"
              className="inline-flex h-[52px] flex-auto items-center justify-center whitespace-nowrap rounded-full bg-gold px-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-gold-bright sm:flex-none sm:px-8 md:flex-auto lg:flex-none sm:text-base lg:h-14"
            >
              Ver promociones
            </Link>
            <EnlaceSeccion
              href="/#catalogo"
              className="group inline-flex h-[52px] flex-auto items-center justify-center gap-2 whitespace-nowrap rounded-full border border-cream/40 px-3.5 text-sm font-semibold text-cream transition-colors duration-300 hover:border-gold hover:text-gold-bright sm:flex-none sm:px-8 md:flex-auto lg:flex-none sm:text-base lg:h-14"
            >
              Ver catálogo
              <LuArrowRight
                aria-hidden="true"
                className="hidden size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 sm:block"
              />
            </EnlaceSeccion>
          </div>
        </div>

        {destacados.length > 0 && <Destacados destacados={destacados} />}
      </div>
    </section>
  );
}
