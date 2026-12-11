import conexion from "../../../base-datos/conexion";
import { IDetalle_ventas } from "../../../base-datos/interfaces/detalle_ventas.interface";
import { IVentas } from "../../../base-datos/interfaces/ventas.interface";
import { movimientoProducto } from "../../auxiliares/movimiento-producto";

export async function anularFactura(idFactura: number) {
  const ValidarFactura = await conexion
    .from<IVentas>("ventas")
    .where("id_venta", idFactura)
    .first();

  if (ValidarFactura === null || ValidarFactura === undefined) {
    return { status: 400, message: "El id del producto es requerido" };
  }

  const EliminarFactura = await conexion
    .from<IVentas>("ventas")
    .where("id_venta", idFactura)
    .update({ estado: "anulada" });
  
  //Actualizar existencias de los productos
  const InfoDetalle = await conexion
  .from<IDetalle_ventas>("detalle_venta")
  .where("id_venta", idFactura)
  .select("id_producto","cantidad");  

  await movimientoProducto(
    InfoDetalle.map((item) => ({
      id_producto: item.id_producto,
      cantidad: item.cantidad,
    })),
    { tipo: "aumento" },
  );

  const EliminarDetalleFactura = await conexion
    .from<IDetalle_ventas>("detalle_venta")
    .where("id_venta", idFactura)
    .del();

  return { status: 200, message: "Factura anulada correctamente" };
}
