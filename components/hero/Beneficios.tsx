import { LuMessageCircle, LuShieldCheck, LuTruck } from "react-icons/lu";

const BENEFICIOS = [
  { icono: LuShieldCheck, texto: "Productos 100% originales" },
  { icono: LuTruck, texto: "Envíos a todo el país" },
  { icono: LuMessageCircle, texto: "Atención por WhatsApp" },
];

export default function Beneficios() {
  return (
    <section
      aria-label="Beneficios"
      className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 md:mt-10 lg:px-8"
    >
      <ul className="grid grid-cols-3 gap-3 border-y border-line py-5 text-center text-xs leading-5 text-cream-muted sm:text-sm md:py-6">
        {BENEFICIOS.map(({ icono: Icono, texto }) => (
          <li
            key={texto}
            className="flex flex-col items-center gap-2 text-balance md:flex-row md:justify-center md:gap-3"
          >
            <Icono aria-hidden="true" className="size-5 shrink-0 text-gold" />
            {texto}
          </li>
        ))}
      </ul>
    </section>
  );
}
