import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireOperario } from "@/lib/operario.middleware";

function lanzarErrorOperativo(
  error: unknown,
  mensaje: string,
): never {
  console.error(mensaje, error);
  throw new Error(mensaje);
}

/*
 * =====================================================
 * PRE-RECEPCIÓN: NUEVO ENVÍO DEL PROVEEDOR
 * =====================================================
 *
 * registrarPreRecepcionEnvio y su esquema viven en
 * portal-proveedor.functions.ts, junto con el resto de
 * las funciones del portal externo. El tipo se
 * reexporta aquí para conservar la ruta de importación.
 */

export type { ProductoPreRecepcion } from "@/lib/portal-proveedor.functions";

export type PreRecepcionLinea = {
  id_pre_recepcion: number;
  id_envio: string;

  proveedor: string;
  numero_remito: string;
  fecha_despacho: string;

  codigo_etiqueta: string;
  descripcion: string;

  cantidad_bobinas: number;
  cantidad_por_bobina: number;

  observacion: string;

  estado:
    | "PENDIENTE"
    | "PARCIAL"
    | "RECIBIDA"
    | "CANCELADA";

  cantidad_bobinas_recibidas: number | null;
  ubicacion_recepcion: string | null;
  fecha_confirmacion: string | null;

  created_at: string;
};

/*
 * =====================================================
 * LISTAR ENVÍOS PENDIENTES / PARCIALES
 * =====================================================
 */

export const listarPreRecepcionesPendientes =
  createServerFn({
    method: "GET",
  }).middleware([requireOperario]).handler(async () => {
    const { supabaseAdmin } =
      await import(
        "@/integrations/supabase/client.server"
      );

    const { data, error } =
      await supabaseAdmin
        .from("pre_recepciones")
        .select(
          `
          id_pre_recepcion,
          id_envio,
          proveedor,
          numero_remito,
          fecha_despacho,
          codigo_etiqueta,
          descripcion,
          cantidad_bobinas,
          cantidad_por_bobina,
          observacion,
          estado,
          cantidad_bobinas_recibidas,
          ubicacion_recepcion,
          fecha_confirmacion,
          created_at
        `,
        )
        .in("estado", [
          "PENDIENTE",
          "PARCIAL",
        ])
        .order("fecha_despacho", {
          ascending: true,
        })
        .order("id_pre_recepcion", {
          ascending: true,
        });

    if (error) {
      lanzarErrorOperativo(
        error,
        "No se pudieron consultar las recepciones pendientes.",
      );
    }

    return {
      lineas:
        (data ??
          []) as unknown as PreRecepcionLinea[],
    };
  });

/*
 * =====================================================
 * CONSULTAR UN ENVÍO
 * =====================================================
 */

const envioSchema = z.object({
  id_envio: z
    .string()
    .uuid(),
});

export const consultarPreRecepcionEnvio =
  createServerFn({
    method: "POST",
  })
    .middleware([requireOperario])
    .validator((data: unknown) =>
      envioSchema.parse(data),
    )
    .handler(async ({ data }) => {
      const { supabaseAdmin } =
        await import(
          "@/integrations/supabase/client.server"
        );

      const { data: rows, error } =
        await supabaseAdmin
          .from("pre_recepciones")
          .select(
            `
            id_pre_recepcion,
            id_envio,
            proveedor,
            numero_remito,
            fecha_despacho,
            codigo_etiqueta,
            descripcion,
            cantidad_bobinas,
            cantidad_por_bobina,
            observacion,
            estado,
            cantidad_bobinas_recibidas,
            ubicacion_recepcion,
            fecha_confirmacion,
            created_at
          `,
          )
          .eq(
            "id_envio",
            data.id_envio,
          )
          .order(
            "id_pre_recepcion",
            {
              ascending: true,
            },
          );

      if (error) {
        lanzarErrorOperativo(
          error,
          "No se pudo consultar el envío del proveedor.",
        );
      }

      return {
        lineas:
          (rows ??
            []) as unknown as PreRecepcionLinea[],
      };
    });

/*
 * =====================================================
 * CONFIRMAR RECEPCIÓN PARCIAL / TOTAL DEL PROVEEDOR
 * =====================================================
 */

const lineaConfirmacionBaseSchema = z.object({
  id_pre_recepcion: z.number().int().positive(),
  cantidad_recibida: z.number().int().min(0).max(100),
  ubicacion: z.string().trim().max(200),
  cantidad_por_bobina: z.number().int().positive().max(1_000_000_000).nullable().optional(),
});

const lineaConfirmacionSchema = lineaConfirmacionBaseSchema.superRefine((linea, ctx) => {
  if (linea.cantidad_recibida > 0 && !linea.ubicacion) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["ubicacion"], message: "La ubicación es obligatoria." });
  }
});

const confirmarRecepcionProveedorSchema = z.object({
  id_envio: z.string().uuid(),
  operario: z.string().trim().max(200).optional(),
  lineas: z.array(lineaConfirmacionSchema).min(1).max(50),
});

export type LineaConfirmacionProveedor = {
  id_pre_recepcion: number;
  cantidad_recibida: number;
  ubicacion: string;
  cantidad_por_bobina?: number | null;
};

export type DetalleConfirmacionProveedor = {
  id_pre_recepcion: number;

  codigo_etiqueta: string;

  cantidad_declarada: number;

  cantidad_recibida_antes: number;
  cantidad_recibida_ahora: number;
  cantidad_recibida_total: number;

  cantidad_pendiente: number;

  ids_bobinas: string[];
};

export type ResultadoConfirmacionProveedor = {
  ok: boolean;

  id_envio: string;

  cantidad_creada: number;

  ids_bobinas: string[];

  detalles:
    DetalleConfirmacionProveedor[];
};

export const confirmarRecepcionProveedor =
  createServerFn({
    method: "POST",
  })
    .middleware([requireOperario])
    .validator((data: unknown) =>
      confirmarRecepcionProveedorSchema.parse(
        data,
      ),
    )
    .handler(async ({ data, context }) => {
      const { supabaseAdmin } =
        await import(
          "@/integrations/supabase/client.server"
        );

      const { data: resultado, error } =
        await supabaseAdmin.rpc(
          "confirmar_recepcion_proveedor",
          {
            p_id_envio:
              data.id_envio,

            p_operario:
              context.operario,

            p_lineas:
              data.lineas,
          } as never,
        );

      if (error) {
        console.error(
          "Error confirmando recepción de proveedor:",
          error,
        );

        const mensajeSupabase =
          typeof error.message ===
          "string"
            ? error.message
            : "";

        /*
         * Conservamos los mensajes operativos
         * generados por nuestra función SQL.
         */

        if (
          mensajeSupabase.includes(
            "quedan",
          ) &&
          mensajeSupabase.includes(
            "bobinas pendientes",
          )
        ) {
          throw new Error(
            mensajeSupabase,
          );
        }

        if (
          mensajeSupabase.includes(
            "ya fue recibido completamente",
          )
        ) {
          throw new Error(
            mensajeSupabase,
          );
        }

        if (
          mensajeSupabase.includes(
            "Debe indicar la ubicación",
          )
        ) {
          throw new Error(
            mensajeSupabase,
          );
        }

        if (
          mensajeSupabase.includes(
            "Debe registrar al menos una bobina recibida",
          )
        ) {
          throw new Error(
            "Debe registrar al menos una bobina recibida.",
          );
        }

        if (
          mensajeSupabase.includes(
            "No se encontró",
          )
        ) {
          throw new Error(
            mensajeSupabase,
          );
        }

        lanzarErrorOperativo(
          error,
          "No se pudo confirmar la recepción del proveedor. Intente nuevamente.",
        );
      }

      const datos =
        resultado as unknown as ResultadoConfirmacionProveedor;

      return {
        ok:
          datos.ok,

        id_envio:
          datos.id_envio,

        cantidad_creada:
          Number(
            datos.cantidad_creada,
          ),

        ids_bobinas:
          datos.ids_bobinas ??
          [],

        detalles:
          datos.detalles ??
          [],
      };
    });

// Añada y alcohol son opcionales al confirmar la recepción interna.
const lineaConfirmacionConDatosSchema = lineaConfirmacionBaseSchema.extend({
  anio: z.string().trim().max(20).optional(),
  alcohol: z.string().trim().max(30).optional(),
}).superRefine((linea, ctx) => {
  if (linea.cantidad_recibida <= 0) return;
  if (!linea.ubicacion) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["ubicacion"], message: "La ubicación es obligatoria." });
  }

});

const confirmarRecepcionProveedorConDatosSchema = z.object({
  id_envio: z.string().uuid(),
  lineas: z.array(lineaConfirmacionConDatosSchema).min(1).max(50),
});

export type LineaConfirmacionProveedorConDatos = LineaConfirmacionProveedor & {
  anio?: string;
  alcohol?: string;
};

export const confirmarRecepcionProveedorConDatos =
  createServerFn({
    method: "POST",
  })
    .middleware([requireOperario])
    .validator((data: unknown) =>
      confirmarRecepcionProveedorConDatosSchema.parse(
        data,
      ),
    )
    .handler(async ({ data, context }) => {
      const { supabaseAdmin } =
        await import(
          "@/integrations/supabase/client.server"
        );

      const { data: resultado, error } =
        await supabaseAdmin.rpc(
          "confirmar_recepcion_proveedor_con_datos",
          {
            p_id_envio:
              data.id_envio,

            p_operario:
              context.operario,

            p_lineas:
              data.lineas,
          } as never,
        );

      if (error) {
        console.error(
          "Error confirmando recepción de proveedor:",
          error,
        );

        const mensajeSupabase =
          typeof error.message ===
          "string"
            ? error.message
            : "";

        if (mensajeSupabase.startsWith("Debe indicar") ||
            mensajeSupabase.includes("aparece más de una vez")) {
          throw new Error(mensajeSupabase);
        }

        /*
         * Conservamos los mensajes operativos
         * generados por nuestra función SQL.
         */

        if (
          mensajeSupabase.includes(
            "quedan",
          ) &&
          mensajeSupabase.includes(
            "bobinas pendientes",
          )
        ) {
          throw new Error(
            mensajeSupabase,
          );
        }

        if (
          mensajeSupabase.includes(
            "ya fue recibido completamente",
          )
        ) {
          throw new Error(
            mensajeSupabase,
          );
        }

        if (
          mensajeSupabase.includes(
            "Debe indicar la ubicación",
          )
        ) {
          throw new Error(
            mensajeSupabase,
          );
        }

        if (
          mensajeSupabase.includes(
            "Debe registrar al menos una bobina recibida",
          )
        ) {
          throw new Error(
            "Debe registrar al menos una bobina recibida.",
          );
        }

        if (
          mensajeSupabase.includes(
            "No se encontró",
          )
        ) {
          throw new Error(
            mensajeSupabase,
          );
        }

        lanzarErrorOperativo(
          error,
          "No se pudo confirmar la recepción del proveedor. Intente nuevamente.",
        );
      }

      const datos =
        resultado as unknown as ResultadoConfirmacionProveedor;

      return {
        ok:
          datos.ok,

        id_envio:
          datos.id_envio,

        cantidad_creada:
          Number(
            datos.cantidad_creada,
          ),

        ids_bobinas:
          datos.ids_bobinas ??
          [],

        detalles:
          datos.detalles ??
          [],
      };
    });
