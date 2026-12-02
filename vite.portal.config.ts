// Build aislado del portal de proveedores (/proveedor-envio).
//
//   bun run build:portal
//
// Genera un Worker separado en .output-portal/ con solo las rutas de
// src/portal/routes y, por lo tanto, solo las funciones de servidor que esas
// rutas importan (src/lib/portal-proveedor.functions.ts).
//
// Variables que necesita el Worker en tiempo de ejecución:
//   - SUPABASE_URL
//   - SUPABASE_SERVICE_ROLE_KEY (secreto)
//
// No se crea un wrangler.json en la raíz: nitro lo leería también en el build
// completo y ambos Workers compartirían nombre. Por eso el nombre se fija aquí.
//
// Desplegar siempre con --config .output-portal/server/wrangler.json, porque
// .wrangler/deploy/config.json apunta al último build realizado.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const PORTAL_WORKER_NAME = "bobina-proveedores-aislado";

// `wrangler` no figura en el tipo público de la opción `nitro` de
// @lovable.dev/vite-tanstack-config, pero fuera del sandbox de Lovable el
// objeto se pasa completo a nitro, que lo usa para generar wrangler.json.
const cloudflare = {
  nodeCompat: true,
  deployConfig: true,
  wrangler: {
    name: PORTAL_WORKER_NAME,
  },
};

export default defineConfig({
  // El portal no usa variables VITE_*: no inyectar ninguna en el cliente.
  envDefine: false,

  tanstackStart: {
    server: { entry: "server" },
    router: {
      entry: "router-portal",
      routesDirectory: "portal/routes",
      generatedRouteTree: "portal/routeTree.gen.ts",
    },
  },

  nitro: {
    preset: "cloudflare-module",
    output: {
      dir: ".output-portal",
    },
    cloudflare,
  },
});
