export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      bobinas: {
        Row: {
          alcohol: string | null
          año: string | null
          cantidad_actual: number
          cliente: string | null
          codigo_etiqueta: string
          descripcion: string
          estado: string | null
          fecha_ingreso: string
          fecha_inicio_linea: string | null
          fecha_salida_linea: string | null
          fecha_vencimiento: string
          id_bobina: string
          origen_alta: string | null
          proveedor: string | null
          ubicacion: string | null
          ultima_fecha_devolucion: string | null
          ultima_linea: string | null
          ultima_wo: string | null
          ultimo_operario_devolucion: string | null
          vigencia: string
          vx: string | null
        }
        ComputedFields: never
        Insert: {
          alcohol?: string | null
          año?: string | null
          cantidad_actual: number
          cliente?: string | null
          codigo_etiqueta: string
          descripcion: string
          estado?: string | null
          fecha_ingreso: string
          fecha_inicio_linea?: string | null
          fecha_salida_linea?: string | null
          fecha_vencimiento: string
          id_bobina?: string
          origen_alta?: string | null
          proveedor?: string | null
          ubicacion?: string | null
          ultima_fecha_devolucion?: string | null
          ultima_linea?: string | null
          ultima_wo?: string | null
          ultimo_operario_devolucion?: string | null
          vigencia: string
          vx?: string | null
        }
        Update: {
          alcohol?: string | null
          año?: string | null
          cantidad_actual?: number
          cliente?: string | null
          codigo_etiqueta?: string
          descripcion?: string
          estado?: string | null
          fecha_ingreso?: string
          fecha_inicio_linea?: string | null
          fecha_salida_linea?: string | null
          fecha_vencimiento?: string
          id_bobina?: string
          origen_alta?: string | null
          proveedor?: string | null
          ubicacion?: string | null
          ultima_fecha_devolucion?: string | null
          ultima_linea?: string | null
          ultima_wo?: string | null
          ultimo_operario_devolucion?: string | null
          vigencia?: string
          vx?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bobinas_codigo_etiqueta_fkey"
            columns: ["codigo_etiqueta"]
            isOneToOne: false
            referencedRelation: "etiquetas"
            referencedColumns: ["codigo_etiqueta"]
          },
        ]
      }
      bobinas_contadores_division: {
        Row: {
          id_bobina_raiz: string
          ultimo_numero: number
        }
        ComputedFields: never
        Insert: {
          id_bobina_raiz: string
          ultimo_numero?: number
        }
        Update: {
          id_bobina_raiz?: string
          ultimo_numero?: number
        }
        Relationships: []
      }
      divisiones_bobinas: {
        Row: {
          cantidad_antes: number
          cantidad_remanente: number
          cantidad_salida: number
          datos_bobina_origen: NonNullable<Json>
          fecha_division: string
          fecha_ingreso_original: string
          fecha_vencimiento_original: string
          id_bobina_origen: string
          id_bobina_remanente: string
          id_bobina_salida: string
          id_detalle_preparacion: string
          id_division: string
          id_preparacion: string
          operario_id: string
          operario_nombre: string
        }
        ComputedFields: never
        Insert: {
          cantidad_antes: number
          cantidad_remanente: number
          cantidad_salida: number
          datos_bobina_origen: NonNullable<Json>
          fecha_division?: string
          fecha_ingreso_original: string
          fecha_vencimiento_original: string
          id_bobina_origen: string
          id_bobina_remanente: string
          id_bobina_salida: string
          id_detalle_preparacion: string
          id_division?: string
          id_preparacion: string
          operario_id: string
          operario_nombre: string
        }
        Update: {
          cantidad_antes?: number
          cantidad_remanente?: number
          cantidad_salida?: number
          datos_bobina_origen?: NonNullable<Json>
          fecha_division?: string
          fecha_ingreso_original?: string
          fecha_vencimiento_original?: string
          id_bobina_origen?: string
          id_bobina_remanente?: string
          id_bobina_salida?: string
          id_detalle_preparacion?: string
          id_division?: string
          id_preparacion?: string
          operario_id?: string
          operario_nombre?: string
        }
        Relationships: [
          {
            foreignKeyName: "divisiones_bobinas_id_detalle_preparacion_fkey"
            columns: ["id_detalle_preparacion"]
            isOneToOne: true
            referencedRelation: "picking_preparacion_bobinas"
            referencedColumns: ["id_detalle"]
          },
          {
            foreignKeyName: "divisiones_bobinas_id_preparacion_fkey"
            columns: ["id_preparacion"]
            isOneToOne: false
            referencedRelation: "picking_preparaciones"
            referencedColumns: ["id_preparacion"]
          },
        ]
      }
      etiquetas: {
        Row: {
          codigo_etiqueta: string
          descripcion: string
        }
        ComputedFields: never
        Insert: {
          codigo_etiqueta: string
          descripcion: string
        }
        Update: {
          codigo_etiqueta?: string
          descripcion?: string
        }
        Relationships: []
      }
      inventarios: {
        Row: {
          altura: string | null
          bobinas_encontradas: NonNullable<Json>
          bobinas_escaneadas: NonNullable<Json>
          bobinas_esperadas: NonNullable<Json>
          bobinas_faltantes: NonNullable<Json>
          bobinas_otra_ubicacion: NonNullable<Json>
          codigos_no_reconocidos: NonNullable<Json>
          estado: string
          fecha_finalizacion: string | null
          fecha_inicio: string
          id_inventario: string
          operario_id: string
          operario_nombre: string
          posicion: string | null
          resumen: NonNullable<Json>
          sector: string
        }
        ComputedFields: never
        Insert: {
          altura?: string | null
          bobinas_encontradas?: NonNullable<Json>
          bobinas_escaneadas?: NonNullable<Json>
          bobinas_esperadas?: NonNullable<Json>
          bobinas_faltantes?: NonNullable<Json>
          bobinas_otra_ubicacion?: NonNullable<Json>
          codigos_no_reconocidos?: NonNullable<Json>
          estado?: string
          fecha_finalizacion?: string | null
          fecha_inicio?: string
          id_inventario?: string
          operario_id: string
          operario_nombre: string
          posicion?: string | null
          resumen?: NonNullable<Json>
          sector: string
        }
        Update: {
          altura?: string | null
          bobinas_encontradas?: NonNullable<Json>
          bobinas_escaneadas?: NonNullable<Json>
          bobinas_esperadas?: NonNullable<Json>
          bobinas_faltantes?: NonNullable<Json>
          bobinas_otra_ubicacion?: NonNullable<Json>
          codigos_no_reconocidos?: NonNullable<Json>
          estado?: string
          fecha_finalizacion?: string | null
          fecha_inicio?: string
          id_inventario?: string
          operario_id?: string
          operario_nombre?: string
          posicion?: string | null
          resumen?: NonNullable<Json>
          sector?: string
        }
        Relationships: []
      }
      inventarios_mapeo: {
        Row: {
          altura: string | null
          estado: string
          fecha_finalizacion: string | null
          fecha_inicio: string
          id_inventario: string
          operario_id: string
          operario_nombre: string
          posicion: string | null
          resultado: Json | null
          sector: string
          ubicacion_activa: string | null
        }
        ComputedFields: never
        Insert: {
          altura?: string | null
          estado: string
          fecha_finalizacion?: string | null
          fecha_inicio?: string
          id_inventario: string
          operario_id: string
          operario_nombre: string
          posicion?: string | null
          resultado?: Json | null
          sector: string
          ubicacion_activa?: string | null
        }
        Update: {
          altura?: string | null
          estado?: string
          fecha_finalizacion?: string | null
          fecha_inicio?: string
          id_inventario?: string
          operario_id?: string
          operario_nombre?: string
          posicion?: string | null
          resultado?: Json | null
          sector?: string
          ubicacion_activa?: string | null
        }
        Relationships: []
      }
      inventarios_mapeo_bobinas: {
        Row: {
          codigo: string
          esperada: boolean
          fecha_escaneo: string | null
          id_inventario: string
          informacion_anterior: Json | null
          ubicacion_encontrada: string | null
        }
        ComputedFields: never
        Insert: {
          codigo: string
          esperada?: boolean
          fecha_escaneo?: string | null
          id_inventario: string
          informacion_anterior?: Json | null
          ubicacion_encontrada?: string | null
        }
        Update: {
          codigo?: string
          esperada?: boolean
          fecha_escaneo?: string | null
          id_inventario?: string
          informacion_anterior?: Json | null
          ubicacion_encontrada?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventarios_mapeo_bobinas_id_inventario_fkey"
            columns: ["id_inventario"]
            isOneToOne: false
            referencedRelation: "inventarios_mapeo"
            referencedColumns: ["id_inventario"]
          },
        ]
      }
      inventarios_mapeo_lecturas: {
        Row: {
          codigo: string
          fecha: string
          id_inventario: string
          id_lectura: string
          respuesta: NonNullable<Json>
          ubicacion: string | null
        }
        ComputedFields: never
        Insert: {
          codigo: string
          fecha?: string
          id_inventario: string
          id_lectura: string
          respuesta: NonNullable<Json>
          ubicacion?: string | null
        }
        Update: {
          codigo?: string
          fecha?: string
          id_inventario?: string
          id_lectura?: string
          respuesta?: NonNullable<Json>
          ubicacion?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventarios_mapeo_lecturas_id_inventario_fkey"
            columns: ["id_inventario"]
            isOneToOne: false
            referencedRelation: "inventarios_mapeo"
            referencedColumns: ["id_inventario"]
          },
        ]
      }
      movimientos: {
        Row: {
          alcohol: string | null
          año: string | null
          cantidad: number
          cantidad_antes: number | null
          cantidad_despues: number | null
          cliente: string | null
          codigo_etiqueta: string | null
          cumple_fifo: boolean | null
          descripcion: string | null
          es_parcial: boolean | null
          fecha: string
          fecha_programada: string | null
          id_bobina: string
          id_item_picking: number | null
          id_movimiento: number
          linea: string | null
          observacion: string | null
          operario: string | null
          sentido_bobinado: string | null
          tipo_movimiento: string
          ubicacion: string | null
          vx: string | null
          wo: string | null
        }
        ComputedFields: never
        Insert: {
          alcohol?: string | null
          año?: string | null
          cantidad: number
          cantidad_antes?: number | null
          cantidad_despues?: number | null
          cliente?: string | null
          codigo_etiqueta?: string | null
          cumple_fifo?: boolean | null
          descripcion?: string | null
          es_parcial?: boolean | null
          fecha?: string
          fecha_programada?: string | null
          id_bobina: string
          id_item_picking?: number | null
          id_movimiento?: number
          linea?: string | null
          observacion?: string | null
          operario?: string | null
          sentido_bobinado?: string | null
          tipo_movimiento: string
          ubicacion?: string | null
          vx?: string | null
          wo?: string | null
        }
        Update: {
          alcohol?: string | null
          año?: string | null
          cantidad?: number
          cantidad_antes?: number | null
          cantidad_despues?: number | null
          cliente?: string | null
          codigo_etiqueta?: string | null
          cumple_fifo?: boolean | null
          descripcion?: string | null
          es_parcial?: boolean | null
          fecha?: string
          fecha_programada?: string | null
          id_bobina?: string
          id_item_picking?: number | null
          id_movimiento?: number
          linea?: string | null
          observacion?: string | null
          operario?: string | null
          sentido_bobinado?: string | null
          tipo_movimiento?: string
          ubicacion?: string | null
          vx?: string | null
          wo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "movimientos_id_bobina_fkey"
            columns: ["id_bobina"]
            isOneToOne: false
            referencedRelation: "bobinas"
            referencedColumns: ["id_bobina"]
          },
        ]
      }
      picking_plan: {
        Row: {
          alcohol: string | null
          año: string | null
          botellas_programadas: number | null
          cantidad_jde: number | null
          cantidad_requerida: number
          clave_picking: string | null
          cliente: string | null
          codigo_etiqueta: string
          descripcion: string
          estado_plan: string
          estado_tge: string | null
          estado_wo: string | null
          familia: string
          fecha_actualizacion: string
          fecha_ingreso_tge: string | null
          fecha_programada: string
          id_item_picking: number
          linea: string
          orden_picking: number | null
          producto: string | null
          proveedor: string | null
          scrap: number | null
          stock_1030: number | null
          ubicacion_1030: string | null
          vx: string | null
          wo: string
        }
        ComputedFields: never
        Insert: {
          alcohol?: string | null
          año?: string | null
          botellas_programadas?: number | null
          cantidad_jde?: number | null
          cantidad_requerida: number
          clave_picking?: string | null
          cliente?: string | null
          codigo_etiqueta: string
          descripcion: string
          estado_plan?: string
          estado_tge?: string | null
          estado_wo?: string | null
          familia: string
          fecha_actualizacion?: string
          fecha_ingreso_tge?: string | null
          fecha_programada: string
          id_item_picking?: number
          linea: string
          orden_picking?: number | null
          producto?: string | null
          proveedor?: string | null
          scrap?: number | null
          stock_1030?: number | null
          ubicacion_1030?: string | null
          vx?: string | null
          wo: string
        }
        Update: {
          alcohol?: string | null
          año?: string | null
          botellas_programadas?: number | null
          cantidad_jde?: number | null
          cantidad_requerida?: number
          clave_picking?: string | null
          cliente?: string | null
          codigo_etiqueta?: string
          descripcion?: string
          estado_plan?: string
          estado_tge?: string | null
          estado_wo?: string | null
          familia?: string
          fecha_actualizacion?: string
          fecha_ingreso_tge?: string | null
          fecha_programada?: string
          id_item_picking?: number
          linea?: string
          orden_picking?: number | null
          producto?: string | null
          proveedor?: string | null
          scrap?: number | null
          stock_1030?: number | null
          ubicacion_1030?: string | null
          vx?: string | null
          wo?: string
        }
        Relationships: []
      }
      picking_preparacion_bobinas: {
        Row: {
          cantidad: number
          fecha_liberacion: string | null
          fecha_seleccion: string
          id_bobina: string
          id_detalle: string
          id_item_picking: number
          id_preparacion: string
          insumo_snapshot: NonNullable<Json>
          operario_seleccion_id: string
          operario_seleccion_nombre: string
          sentido_bobinado: string | null
        }
        ComputedFields: never
        Insert: {
          cantidad: number
          fecha_liberacion?: string | null
          fecha_seleccion?: string
          id_bobina: string
          id_detalle?: string
          id_item_picking: number
          id_preparacion: string
          insumo_snapshot: NonNullable<Json>
          operario_seleccion_id: string
          operario_seleccion_nombre: string
          sentido_bobinado?: string | null
        }
        Update: {
          cantidad?: number
          fecha_liberacion?: string | null
          fecha_seleccion?: string
          id_bobina?: string
          id_detalle?: string
          id_item_picking?: number
          id_preparacion?: string
          insumo_snapshot?: NonNullable<Json>
          operario_seleccion_id?: string
          operario_seleccion_nombre?: string
          sentido_bobinado?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "picking_preparacion_bobinas_id_preparacion_fkey"
            columns: ["id_preparacion"]
            isOneToOne: false
            referencedRelation: "picking_preparaciones"
            referencedColumns: ["id_preparacion"]
          },
        ]
      }
      picking_preparaciones: {
        Row: {
          estado: string
          fecha_actualizacion: string
          fecha_creacion: string
          fecha_entrega: string | null
          fecha_lista: string | null
          fecha_programada: string
          id_preparacion: string
          linea: string
          operario_creacion_id: string
          operario_creacion_nombre: string
          operario_entrega_id: string | null
          operario_entrega_nombre: string | null
          operario_lista_id: string | null
          operario_lista_nombre: string | null
          wo: string
        }
        ComputedFields: never
        Insert: {
          estado?: string
          fecha_actualizacion?: string
          fecha_creacion?: string
          fecha_entrega?: string | null
          fecha_lista?: string | null
          fecha_programada: string
          id_preparacion?: string
          linea: string
          operario_creacion_id: string
          operario_creacion_nombre: string
          operario_entrega_id?: string | null
          operario_entrega_nombre?: string | null
          operario_lista_id?: string | null
          operario_lista_nombre?: string | null
          wo: string
        }
        Update: {
          estado?: string
          fecha_actualizacion?: string
          fecha_creacion?: string
          fecha_entrega?: string | null
          fecha_lista?: string | null
          fecha_programada?: string
          id_preparacion?: string
          linea?: string
          operario_creacion_id?: string
          operario_creacion_nombre?: string
          operario_entrega_id?: string | null
          operario_entrega_nombre?: string | null
          operario_lista_id?: string | null
          operario_lista_nombre?: string | null
          wo?: string
        }
        Relationships: []
      }
      pre_recepciones: {
        Row: {
          cantidad_bobinas: number
          cantidad_bobinas_recibidas: number | null
          cantidad_por_bobina: number
          codigo_etiqueta: string
          created_at: string
          descripcion: string
          estado: string
          fecha_confirmacion: string | null
          fecha_despacho: string
          id_envio: string
          id_pre_recepcion: number
          numero_remito: string
          observacion: string
          proveedor: string
          ubicacion_recepcion: string | null
        }
        ComputedFields: never
        Insert: {
          cantidad_bobinas: number
          cantidad_bobinas_recibidas?: number | null
          cantidad_por_bobina: number
          codigo_etiqueta: string
          created_at?: string
          descripcion: string
          estado?: string
          fecha_confirmacion?: string | null
          fecha_despacho: string
          id_envio: string
          id_pre_recepcion?: number
          numero_remito: string
          observacion?: string
          proveedor: string
          ubicacion_recepcion?: string | null
        }
        Update: {
          cantidad_bobinas?: number
          cantidad_bobinas_recibidas?: number | null
          cantidad_por_bobina?: number
          codigo_etiqueta?: string
          created_at?: string
          descripcion?: string
          estado?: string
          fecha_confirmacion?: string | null
          fecha_despacho?: string
          id_envio?: string
          id_pre_recepcion?: number
          numero_remito?: string
          observacion?: string
          proveedor?: string
          ubicacion_recepcion?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      actualizar_vigencias: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      agregar_bobina_preparacion_picking: {
        Args: {
          p_cantidad: number
          p_id_bobina: string
          p_id_item_picking: number
          p_id_preparacion: string
          p_operario_id: string
          p_operario_nombre: string
          p_sentido_bobinado: string
        }
        Returns: Json
      }
      cancelar_inventario_mapeo: {
        Args: { p_id_inventario: string; p_operario_id: string }
        Returns: Json
      }
      confirmar_recepcion_proveedor: {
        Args: { p_id_envio: string; p_lineas: Json; p_operario: string }
        Returns: Json
      }
      confirmar_recepcion_proveedor_con_datos: {
        Args: { p_id_envio: string; p_lineas: Json; p_operario: string }
        Returns: Json
      }
      consultar_bobina: {
        Args: { p_id_bobina: string }
        Returns: {
          cantidad_actual: number
          codigo_etiqueta: string
          descripcion: string
          estado: string
          fecha_ingreso: string
          fecha_vencimiento: string
          id_bobina: string
          operario_ingreso: string
          origen_alta: string
          proveedor: string
          ubicacion: string
          ultima_fecha_devolucion: string
          ultima_linea: string
          ultimo_operario_devolucion: string
          vigencia: string
        }[]
      }
      consultar_bobina_picking: {
        Args: { p_id_bobina: string }
        Returns: {
          alcohol: string
          año: string
          cantidad_actual: number
          cliente: string
          codigo_etiqueta: string
          descripcion: string
          estado: string
          fecha_ingreso: string
          id_bobina: string
          proveedor: string
          ubicacion: string
          vx: string
        }[]
      }
      consultar_divisiones_preparacion_picking: {
        Args: { p_id_preparacion: string }
        Returns: Json
      }
      detalle_picking_wo: {
        Args: { p_fecha?: string; p_wo: string }
        Returns: {
          alcohol: string
          año: string
          botellas_programadas: number
          cantidad_entregada: number
          cantidad_faltante: number
          cantidad_jde: number
          cantidad_requerida: number
          cliente: string
          codigo_etiqueta: string
          descripcion: string
          estado_item: string
          estado_plan: string
          estado_tge: string
          estado_wo: string
          familia: string
          fecha_ingreso_tge: string
          fecha_programada: string
          id_item_picking: number
          linea: string
          orden_picking: number
          producto: string
          proveedor: string
          scrap: number
          stock_1030: number
          ubicacion_1030: string
          vx: string
          wo: string
        }[]
      }
      dividir_bobina_preparacion_picking: {
        Args: {
          p_fecha_entrega: string
          p_id_detalle: string
          p_operario_id: string
          p_operario_nombre: string
        }
        Returns: Json
      }
      entregar_preparacion_picking: {
        Args: {
          p_id_preparacion: string
          p_operario_id: string
          p_operario_nombre: string
        }
        Returns: Json
      }
      entregar_preparacion_picking_con_division: {
        Args: {
          p_id_preparacion: string
          p_operario_id: string
          p_operario_nombre: string
        }
        Returns: Json
      }
      estado_sync_picking: {
        Args: Record<PropertyKey, never>
        Returns: {
          cantidad_items: number
          cantidad_wo: number
          ultima_actualizacion: string
        }[]
      }
      finalizar_inventario: {
        Args: { p_id_inventario: string; p_operario_id: string }
        Returns: Json
      }
      finalizar_inventario_mapeo: {
        Args: { p_id_inventario: string; p_operario_id: string }
        Returns: Json
      }
      iniciar_inventario: {
        Args: {
          p_altura: string
          p_id_inventario?: string
          p_operario_id: string
          p_operario_nombre: string
          p_posicion: string
          p_sector: string
        }
        Returns: Json
      }
      iniciar_inventario_mapeo: {
        Args: {
          p_altura: string
          p_id_inventario: string
          p_operario_id: string
          p_operario_nombre: string
          p_posicion: string
          p_sector: string
        }
        Returns: Json
      }
      iniciar_preparacion_picking: {
        Args: {
          p_fecha: string
          p_linea: string
          p_operario_id: string
          p_operario_nombre: string
          p_wo: string
        }
        Returns: Json
      }
      inventario_mapeo_sector: {
        Args: { p_ubicacion: string }
        Returns: string
      }
      listar_bobinas_picking: {
        Args: { p_codigo_etiqueta: string; p_limite?: number }
        Returns: {
          alcohol: string
          año: string
          cantidad_actual: number
          cliente: string
          codigo_etiqueta: string
          descripcion: string
          estado: string
          fecha_ingreso: string
          id_bobina: string
          proveedor: string
          ubicacion: string
          vx: string
        }[]
      }
      listar_fechas_picking: {
        Args: Record<PropertyKey, never>
        Returns: {
          cantidad_wo: number
          fecha_programada: string
        }[]
      }
      listar_picking_fecha: {
        Args: { p_fecha: string }
        Returns: {
          estado_plan: string
          estado_preparacion: string
          fecha_programada: string
          insumos_completos: number
          linea: string
          orden_picking: number
          total_insumos: number
          wo: string
        }[]
      }
      listar_picking_fecha_preparacion: {
        Args: { p_fecha: string }
        Returns: Json
      }
      marcar_preparacion_picking_lista: {
        Args: {
          p_id_preparacion: string
          p_operario_id: string
          p_operario_nombre: string
        }
        Returns: Json
      }
      marcar_preparacion_picking_lista_con_division: {
        Args: {
          p_id_preparacion: string
          p_operario_id: string
          p_operario_nombre: string
        }
        Returns: Json
      }
      normalizar_alcohol: { Args: { p_valor: string }; Returns: number }
      normalizar_anio: { Args: { p_valor: string }; Returns: number }
      obtener_inventario_mapeo: {
        Args: { p_id_inventario?: string; p_operario_id: string }
        Returns: Json
      }
      obtener_preparacion_picking: {
        Args: { p_id_preparacion: string }
        Returns: Json
      }
      quitar_bobina_preparacion_picking: {
        Args: {
          p_id_detalle: string
          p_id_preparacion: string
          p_operario_id: string
          p_operario_nombre: string
        }
        Returns: Json
      }
      reabrir_preparacion_picking: {
        Args: {
          p_id_preparacion: string
          p_operario_id: string
          p_operario_nombre: string
        }
        Returns: Json
      }
      registrar_alta_inventario: {
        Args: {
          p_cantidad: number
          p_codigo_etiqueta: string
          p_descripcion: string
          p_fecha_ingreso: string
          p_observacion?: string
          p_operario: string
          p_proveedor: string
          p_ubicacion: string
        }
        Returns: string
      }
      registrar_devolucion: {
        Args: {
          p_cantidad: number
          p_id_bobina: string
          p_linea: string
          p_observacion?: string
          p_operario: string
          p_ubicacion: string
        }
        Returns: string
      }
      registrar_devolucion_con_sentido: {
        Args: {
          p_cantidad: number
          p_id_bobina: string
          p_linea: string
          p_observacion?: string
          p_operario: string
          p_sentido_bobinado: string
          p_ubicacion: string
        }
        Returns: string
      }
      registrar_escaneo_inventario: {
        Args: {
          p_codigo: string
          p_id_inventario: string
          p_operario_id: string
        }
        Returns: Json
      }
      registrar_inventario_existente: {
        Args: {
          p_cantidad: number
          p_id_bobina: string
          p_observacion?: string
          p_operario: string
          p_ubicacion: string
        }
        Returns: string
      }
      registrar_lectura_inventario_mapeo: {
        Args: {
          p_codigo: string
          p_confirmar_traslado: boolean
          p_id_inventario: string
          p_id_lectura: string
          p_operario_id: string
          p_ubicacion: string
        }
        Returns: Json
      }
      registrar_picking: {
        Args: {
          p_entregas: Json
          p_fecha: string
          p_operario: string
          p_wo: string
        }
        Returns: Json
      }
      registrar_pre_recepcion_envio: {
        Args: {
          p_fecha_despacho: string
          p_numero_remito: string
          p_observacion: string
          p_productos: Json
          p_proveedor: string
        }
        Returns: string
      }
      registrar_recepcion: {
        Args: {
          p_cantidad: number
          p_codigo_etiqueta: string
          p_descripcion: string
          p_operario: string
          p_proveedor: string
          p_ubicacion: string
        }
        Returns: string
      }
      registrar_recepcion_con_datos: {
        Args: {
          p_alcohol: string
          p_anio: string
          p_cantidad: number
          p_codigo_etiqueta: string
          p_descripcion: string
          p_operario: string
          p_proveedor: string
          p_ubicacion: string
        }
        Returns: string
      }
      reservar_codigo_parte_bobina: {
        Args: { p_id_bobina_raiz: string }
        Returns: string
      }
      sincronizar_picking_plan: { Args: { p_items: Json }; Returns: Json }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
