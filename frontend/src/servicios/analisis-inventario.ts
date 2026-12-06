
import api from "./api";

// Estados posibles del inventario
export type EstadoInventario =
  | "Reabastecer"
  | "Suficiente"
  | "Sin demanda";

// Información de cada producto
export interface IProductoInteligencia {
  id_producto: number;
  id_categoria: number;
  producto: string;
  ventas_hace_2_meses: number;
  ventas_mes_anterior: number;
  ventas_ultimo_mes: number;
  demanda_estimada: number;
  periodo_pronosticado: string;
  existencia_actual: number;
  stock_seguridad: number;
  stock_objetivo: number;
  cantidad_reponer: number;
  estado_inventario: EstadoInventario;
}

// Resumen general
export interface IResumenInteligencia {
  total_productos: number;
  productos_reabastecer: number;
  productos_suficientes: number;
  productos_sin_demanda: number;
  unidades_reponer: number;
  demanda_total_estimada: number;
}

// Respuesta completa de la API
export interface IInteligenciaInventario {
  periodo_pronosticado: string;
  resumen: IResumenInteligencia;
  productos: IProductoInteligencia[];
}

// Obtener inteligencia de inventario
export async function obtenerInteligenciaInventario() {
  const respuesta = await api.get("/analisis-inventario");

  return respuesta.data.datos as IInteligenciaInventario;
}
