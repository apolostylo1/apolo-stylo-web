"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/*
  Link a una sección (/#catalogo). Next no vuelve a bajar hasta la sección si
  la dirección ya termina en ese mismo #, así que dentro de la misma página el
  desplazamiento se hace acá. Desde otra página navega como un link común.
*/
export default function EnlaceSeccion({ href, onClick, ...props }: Props) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        const otraPestania = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
        if (e.defaultPrevented || otraPestania) return;

        const [ruta, id] = href.split("#");
        const seccion = id && ruta === pathname ? document.getElementById(id) : null;
        if (!seccion) return;

        e.preventDefault();
        if (window.location.hash !== `#${id}`) window.history.pushState(null, "", href);
        // En el próximo cuadro: el menú del celular ya se cerró y la página
        // puede desplazarse.
        requestAnimationFrame(() => seccion.scrollIntoView());
      }}
    />
  );
}
