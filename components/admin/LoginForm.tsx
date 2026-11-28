"use client";

import { useActionState } from "react";

import { ingresar } from "@/app/admin/acciones";

import { Aviso, BotonGuardar, Campo, claseCampo } from "./ui";

export default function LoginForm({ errorInicial }: { errorInicial?: string }) {
  const [estado, accion] = useActionState(ingresar, { error: errorInicial });
  return (
    <form action={accion} className="mt-8 grid gap-5">
      <Campo label="Email">
        {(id) => <input id={id} name="email" type="email" autoComplete="username" required className={claseCampo} />}
      </Campo>
      <Campo label="Contraseña">
        {(id) => <input id={id} name="password" type="password" autoComplete="current-password" required className={claseCampo} />}
      </Campo>
      <Aviso estado={estado} />
      <BotonGuardar>Entrar</BotonGuardar>
    </form>
  );
}
