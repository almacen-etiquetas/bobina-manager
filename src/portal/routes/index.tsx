import { createFileRoute, redirect } from "@tanstack/react-router";

/*
 * En el build aislado del portal, la raíz solo redirige
 * a la pantalla de nuevo envío.
 */
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/proveedor-envio" });
  },
});
