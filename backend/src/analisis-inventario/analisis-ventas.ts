import conexion from "../../base-datos/conexion";

export interface IVentaMensual {
  mes: string;
  unidades_vendidas: number;
  cantidad_facturas: number;
  importe_total: number;
}

export async function obtenerVentasMensuales(): Promise<IVentaMensual[]> {
  const resultado = await conexion("ventas as v")
    .join("detalle_venta as dv", "v.id_venta", "dv.id_venta")
    .select(
      conexion.raw("DATE_FORMAT(v.fecha, '%Y-%m') as mes"),
      conexion.raw("SUM(dv.cantidad) as unidades_vendidas"),
      conexion.raw("COUNT(DISTINCT v.id_venta) as cantidad_facturas"),
      conexion.raw("SUM(dv.subtotal) as importe_total"),
    )
    .where("v.estado", "completada")
    .whereRaw("YEAR(v.fecha) = ?", [2026])
    .groupByRaw("DATE_FORMAT(v.fecha, '%Y-%m')")
    .orderBy("mes", "asc");

  return resultado.map((fila: any) => ({
    mes: fila.mes,
    unidades_vendidas: Number(fila.unidades_vendidas),
    cantidad_facturas: Number(fila.cantidad_facturas),
    importe_total: Number(fila.importe_total),
  }));
}
