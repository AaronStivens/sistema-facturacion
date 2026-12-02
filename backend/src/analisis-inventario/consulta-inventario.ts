import conexion from "../../base-datos/conexion";

export interface ExistenciaProducto {
  id_producto: number;
  existencia: number;
}

export async function obtenerExistenciasProductos(): Promise<
  ExistenciaProducto[]
> {
  const registros = await conexion("productos")
    .select("id_producto", "existencia")
    .orderBy("id_producto", "asc");

  return registros.map((registro) => ({
    id_producto: Number(registro.id_producto),
    existencia: Number(registro.existencia),
  }));
}
