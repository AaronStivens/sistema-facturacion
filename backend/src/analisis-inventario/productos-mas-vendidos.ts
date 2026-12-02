import conexion from "../../base-datos/conexion";

export interface IProductoMasVendido {
  id_producto: number;
  producto: string;
  unidades_vendidas: number;
}

export async function obtenerProductosMasVendidos(): Promise<
  IProductoMasVendido[]
> {
  const resultado = await conexion("detalle_venta as dv")
    .join("ventas as v", "dv.id_venta", "v.id_venta")
    .select(
      "dv.id_producto",
      "dv.nombre_producto as producto",
      conexion.raw("SUM(dv.cantidad) as unidades_vendidas"),
    )
    .where("v.estado", "completada")
    .whereRaw("YEAR(v.fecha) = ?", [2026])
    .groupBy("dv.id_producto", "dv.nombre_producto")
    .orderBy("unidades_vendidas", "desc")
    .limit(5);

  return resultado.map((fila: any) => ({
    id_producto: Number(fila.id_producto),
    producto: fila.producto,
    unidades_vendidas: Number(fila.unidades_vendidas),
  }));
}
