import type { Metadata } from "next";

import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Ingresar al panel",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-4 py-16">
      <h1 className="font-display text-4xl text-cream">Panel de Apolo Stylo</h1>
      <LoginForm
        errorInicial={
          error === "permiso" ? "Este usuario no tiene permiso para entrar al panel." : undefined
        }
      />
    </main>
  );
}
