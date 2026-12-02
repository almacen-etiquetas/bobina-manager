import { createFileRoute } from "@tanstack/react-router";

import {
  ProveedorEnvioError,
  ProveedorEnvioPage,
  proveedorEnvioHead,
} from "@/components/portal/proveedor-envio-page";

/*
 * Ruta del build aislado del portal de proveedores
 * (vite.portal.config.ts). Usa el mismo componente que
 * src/routes/proveedor-envio.tsx.
 */
export const Route = createFileRoute("/proveedor-envio")({
  component: ProveedorEnvioPage,

  errorComponent: ProveedorEnvioError,

  head: proveedorEnvioHead,
});
