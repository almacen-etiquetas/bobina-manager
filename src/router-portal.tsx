import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./portal/routeTree.gen";

/*
 * Router del build aislado del portal de proveedores
 * (vite.portal.config.ts). Solo contiene las rutas de
 * src/portal/routes.
 */
export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
