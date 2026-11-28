"use client";

import { useId, useState, useTransition, type ReactNode } from "react";
import { useFormStatus } from "react-dom";

import type { Estado } from "@/app/admin/acciones";

export const claseCampo =
  "h-11 w-full rounded-[14px] border border-line-strong bg-ink px-4 text-base text-cream placeholder:text-cream-faint transition-colors focus:border-gold/70 focus:outline-none sm:text-sm";

export const claseBotonSecundario =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-cream transition-colors hover:border-gold/60 disabled:opacity-50";

export const claseBotonPrimario =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-ink transition-colors hover:bg-gold-bright disabled:opacity-60";

export function Campo({
  label,
  ayuda,
  children,
  className = "",
}: {
  label: string;
  ayuda?: string;
  children: (id: string) => ReactNode;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-cream">
        {label}
      </label>
      {children(id)}
      {ayuda && <p className="mt-1.5 text-xs leading-5 text-cream-faint">{ayuda}</p>}
    </div>
  );
}

export function Casilla({
  label,
  ayuda,
  ...props
}: { label: string; ayuda?: string } & React.ComponentProps<"input">) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-gold" {...props} />
      <span className="text-sm">
        <span className="font-medium text-cream">{label}</span>
        {ayuda && <span className="block text-xs leading-5 text-cream-faint">{ayuda}</span>}
      </span>
    </label>
  );
}

export function Aviso({ estado }: { estado: Estado }) {
  return (
    <div aria-live="polite">
      {estado.error && (
        <p className="rounded-[14px] border border-nostock/40 bg-nostock/10 px-4 py-3 text-sm text-cream">
          {estado.error}
        </p>
      )}
      {estado.ok && <p className="text-sm text-stock">{estado.ok}</p>}
    </div>
  );
}

export function BotonGuardar({
  children,
  disabled,
}: {
  children: ReactNode;
  disabled?: boolean;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending || disabled} className={claseBotonPrimario}>
      {pending ? "Guardando…" : children}
    </button>
  );
}

export function BotonBorrar({
  accion,
  pregunta,
  children = "Borrar",
}: {
  accion: () => Promise<Estado>;
  pregunta: string;
  children?: ReactNode;
}) {
  const [pendiente, iniciar] = useTransition();
  const [error, setError] = useState("");
  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <button
        type="button"
        disabled={pendiente}
        onClick={() => {
          if (!window.confirm(pregunta)) return;
          setError("");
          iniciar(async () => {
            const r = await accion();
            if (r?.error) setError(r.error);
          });
        }}
        className="h-11 rounded-full px-4 text-sm font-medium text-nostock transition-colors hover:bg-nostock/10 disabled:opacity-50"
      >
        {pendiente ? "Borrando…" : children}
      </button>
      <span role="alert" className="text-sm text-nostock">
        {error}
      </span>
    </span>
  );
}
