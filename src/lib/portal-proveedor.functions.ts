import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/*
 * =====================================================
 * PORTAL DE PROVEEDORES (/proveedor-envio)
 * =====================================================
 *
 * Este módulo contiene solo las funciones de servidor que
 * necesita el portal externo de proveedores. Se mantiene
 * separado de las funciones internas para que una
 * compilación del portal no registre funciones de uso
 * interno.
 *
 * No importar aquí funciones internas ni middleware de
 * operario.
 */

function lanzarErrorOperativo(
  error: unknown,
  mensaje: string,
): never {
  console.error(mensaje, error);
  throw new Error(mensaje);
}

/*
 * =====================================================
 * BUSCAR CÓDIGO DE ETIQUETA EN EL MAESTRO
 * =====================================================
 */

const codigoSchema = z.object({
  codigo_etiqueta: z.string().trim().min(1).max(100),
});

export const buscarEtiqueta = createServerFn({ method: "POST" })
  .validator((data: unknown) => codigoSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );

    const { data: row, error } = await supabaseAdmin
      .from("etiquetas")
      .select("codigo_etiqueta, descripcion")
      .eq("codigo_etiqueta", data.codigo_etiqueta)
      .maybeSingle();

    if (error) {
      lanzarErrorOperativo(
        error,
        "No se pudo consultar el código de etiqueta. Intente nuevamente.",
      );
    }

    return {
      existe: Boolean(row),
      descripcion: row?.descripcion ?? "",
    };
  });

/*
 * =====================================================
 * PRE-RECEPCIÓN: NUEVO ENVÍO DEL PROVEEDOR
 * =====================================================
 */

const productoPreRecepcionSchema = z.object({
  codigo_etiqueta: z
    .string()
    .trim()
    .min(1)
    .max(100),

  descripcion: z
    .string()
    .trim()
    .max(500),

  cantidad_bobinas: z
    .number()
    .int()
    .min(1)
    .max(100),

  cantidad_por_bobina: z
    .number()
    .int()
    .positive()
    .max(1_000_000_000),
});

const registrarEnvioSchema = z.object({
  proveedor: z
    .string()
    .trim()
    .min(1)
    .max(200),

  numero_remito: z
    .string()
    .trim()
    .min(1)
    .max(200),

  fecha_despacho: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/),

  observacion: z
    .string()
    .trim()
    .max(1000),

  productos: z
    .array(productoPreRecepcionSchema)
    .min(1)
    .max(50),
});

export type ProductoPreRecepcion = {
  codigo_etiqueta: string;
  descripcion: string;
  cantidad_bobinas: number;
  cantidad_por_bobina: number;
};

export const registrarPreRecepcionEnvio =
  createServerFn({
    method: "POST",
  })
    .validator((data: unknown) =>
      registrarEnvioSchema.parse(data),
    )
    .handler(async ({ data }) => {
      const { supabaseAdmin } =
        await import(
          "@/integrations/supabase/client.server"
        );

      const { data: idEnvio, error } =
        await supabaseAdmin.rpc(
          "registrar_pre_recepcion_envio",
          {
            p_proveedor:
              data.proveedor,

            p_numero_remito:
              data.numero_remito,

            p_fecha_despacho:
              data.fecha_despacho,

            p_observacion:
              data.observacion || "",

            p_productos:
              data.productos,
          } as never,
        );

      if (error) {
        console.error(
          "Error registrando pre-recepción:",
          error,
        );

        const mensajeSupabase =
          typeof error.message ===
          "string"
            ? error.message
            : "";

        if (
          mensajeSupabase.includes(
            "Ya existe una pre-recepción",
          )
        ) {
          throw new Error(
            "Ya existe una pre-recepción para este proveedor y número de remito.",
          );
        }

        if (
          mensajeSupabase.includes(
            "es nuevo",
          )
        ) {
          throw new Error(
            mensajeSupabase,
          );
        }

        lanzarErrorOperativo(
          error,
          "No se pudo registrar el envío. Intente nuevamente.",
        );
      }

      return {
        id_envio:
          idEnvio as unknown as string,
      };
    });
