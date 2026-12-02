import api from "./api";

export interface IProductoMasVendido {
  id_producto: number;
  producto: string;
  unidades_vendidas: number;
}

export async function obtenerProductosMasVendidos(): Promise<
  IProductoMasVendido[]
> {
  const respuesta = await api.get("/productos-mas-vendidos");

  return respuesta.data.datos;
}
