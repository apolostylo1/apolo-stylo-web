"use client";

import Image from "next/image";
import { useState } from "react";
import { LuArrowLeft, LuArrowRight, LuTrash2, LuUpload } from "react-icons/lu";

import { optimizarFoto } from "@/lib/optimizar-foto";
import { createClient } from "@/lib/supabase/client";

const EXTENSION: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};
// Límite del bucket. Se controla después de achicar la foto.
const MAXIMO = 5 * 1024 * 1024;

type Props = {
  fotos: string[];
  onChange: (cambiar: (actuales: string[]) => string[]) => void;
  onSubiendo: (subiendo: boolean) => void;
  carpeta: string;
  una?: boolean;
};

export default function SubirFotos({ fotos, onChange, onSubiendo, carpeta, una }: Props) {
  const [subiendo, setSubiendo] = useState(false);
  const [errores, setErrores] = useState<string[]>([]);

  async function subir(archivos: File[]) {
    setSubiendo(true);
    onSubiendo(true);
    const fallas: string[] = [];
    try {
      const bucket = createClient().storage.from("productos");
      for (const archivo of una ? archivos.slice(0, 1) : archivos) {
        if (!EXTENSION[archivo.type]) {
          fallas.push(`${archivo.name}: usá JPG, PNG, WebP o AVIF.`);
          continue;
        }
        const foto = await optimizarFoto(archivo);
        if (foto.size > MAXIMO) {
          fallas.push(`${archivo.name}: pesa más de 5 MB y no se pudo achicar.`);
          continue;
        }
        const ruta = `${carpeta}/${crypto.randomUUID()}.${EXTENSION[foto.type]}`;
        const { error } = await bucket.upload(ruta, foto, { contentType: foto.type });
        if (error) {
          fallas.push(`${archivo.name}: no se pudo subir. Probá de nuevo.`);
          continue;
        }
        const url = bucket.getPublicUrl(ruta).data.publicUrl;
        onChange((actuales) => (una ? [url] : [...actuales, url]));
      }
    } catch {
      fallas.push("No se pudo subir. Revisá tu conexión y probá de nuevo.");
    } finally {
      setErrores(fallas);
      setSubiendo(false);
      onSubiendo(false);
    }
  }

  function mover(i: number, paso: number) {
    onChange((actuales) => {
      const copia = [...actuales];
      [copia[i], copia[i + paso]] = [copia[i + paso], copia[i]];
      return copia;
    });
  }

  const boton =
    "flex size-9 items-center justify-center rounded-full text-cream-muted transition-colors hover:bg-ink-high hover:text-cream disabled:opacity-30";

  return (
    <div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {fotos.map((foto, i) => (
          <li key={foto}>
            <div className="stage relative aspect-square overflow-hidden rounded-[14px]">
              <Image
                src={foto}
                alt={`Foto ${i + 1}`}
                fill
                sizes="200px"
                className="object-contain p-3 mix-blend-multiply"
              />
              {i === 0 && !una && (
                <span className="absolute left-2 top-2 rounded-full bg-ink/85 px-2.5 py-1 text-xs font-medium text-cream">
                  Principal
                </span>
              )}
            </div>
            <div className="mt-1 flex justify-center">
              {!una && (
                <>
                  <button type="button" className={boton} disabled={i === 0} onClick={() => mover(i, -1)} aria-label={`Mover foto ${i + 1} antes`}>
                    <LuArrowLeft aria-hidden="true" className="size-4" />
                  </button>
                  <button type="button" className={boton} disabled={i === fotos.length - 1} onClick={() => mover(i, 1)} aria-label={`Mover foto ${i + 1} después`}>
                    <LuArrowRight aria-hidden="true" className="size-4" />
                  </button>
                </>
              )}
              <button type="button" className={boton} onClick={() => onChange((a) => a.filter((f) => f !== foto))} aria-label={`Quitar foto ${i + 1}`}>
                <LuTrash2 aria-hidden="true" className="size-4" />
              </button>
            </div>
          </li>
        ))}
        <li>
          <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed border-line-strong px-3 text-center text-sm text-cream-muted transition-colors focus-within:border-gold hover:border-gold/60 hover:text-cream">
            <LuUpload aria-hidden="true" className="size-5" />
            {subiendo ? "Subiendo…" : una && fotos.length ? "Cambiar foto" : "Subir foto"}
            <input
              type="file"
              accept={Object.keys(EXTENSION).join(",")}
              multiple={!una}
              disabled={subiendo}
              className="sr-only"
              onChange={(e) => {
                const archivos = [...(e.target.files ?? [])];
                e.target.value = "";
                if (archivos.length) void subir(archivos);
              }}
            />
          </label>
        </li>
      </ul>
      <p className="mt-2 text-xs text-cream-faint">
        JPG, PNG, WebP o AVIF. Se achican solas al subirlas. Con fondo blanco se ven mejor en la tienda.
      </p>
      <div role="alert" className="text-sm text-nostock">
        {errores.map((e) => (
          <p key={e} className="mt-2">{e}</p>
        ))}
      </div>
    </div>
  );
}
