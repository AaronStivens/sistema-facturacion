import api from "./api";

export interface IVentaMensual {
  mes: string;
  unidades_vendidas: number;
  cantidad_facturas: number;
  importe_total: number;
}

export async function obtenerAnalisisVentas(): Promise<IVentaMensual[]> {
  const respuesta = await api.get("/analisis-ventas");

  return respuesta.data.datos;
}
