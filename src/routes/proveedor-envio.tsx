import { createFileRoute } from "@tanstack/react-router";

import {
  ProveedorEnvioError,
  ProveedorEnvioPage,
  proveedorEnvioHead,
} from "@/components/portal/proveedor-envio-page";

export const Route = createFileRoute("/proveedor-envio")({
  component: ProveedorEnvioPage,

  errorComponent: ProveedorEnvioError,

  head: proveedorEnvioHead,
});
