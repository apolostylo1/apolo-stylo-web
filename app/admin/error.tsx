"use client";

export default function ErrorPanel({
  unstable_retry,
}: {
  error: Error;
  unstable_retry: () => void;
}) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16">
      <h1 className="font-display text-3xl text-cream">No pudimos cargar esta parte del panel</h1>
      <p className="mt-3 text-sm leading-6 text-cream-muted">
        Puede ser un corte de conexión con Supabase. Probá de nuevo en un momento.
      </p>
      <button
        type="button"
        onClick={() => unstable_retry()}
        className="mt-6 h-11 self-start rounded-full bg-gold px-6 text-sm font-semibold text-ink transition-colors hover:bg-gold-bright"
      >
        Reintentar
      </button>
    </main>
  );
}
