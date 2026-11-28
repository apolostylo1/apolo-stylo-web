"use client";

import Image from "next/image";
import { useState } from "react";
import { LuPackageSearch } from "react-icons/lu";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/*
  Las fotos tienen fondo blanco: se multiplican sobre el escenario marfil
  para que el blanco desaparezca, y se alinean abajo para que el frasco
  quede apoyado en el piso del escenario.
*/
export default function ProductImage({
  src,
  alt,
  sizes,
  priority,
  className = "",
}: Props) {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#8a7d69]">
        <LuPackageSearch aria-hidden="true" className="size-8" />
        <span className="text-xs font-medium">Foto no disponible</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setError(true)}
      className={`object-contain object-bottom mix-blend-multiply ${className}`}
    />
  );
}
