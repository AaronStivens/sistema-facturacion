import conexion from "../../base-datos/conexion";
import { IProductos } from "../../base-datos/interfaces/productos.interface";

interface ProductoMovimiento {
  id_producto: number;
  cantidad: number;
}

type TipoMovimiento = { tipo: "aumento" } | { tipo: "disminucion" };

export async function movimientoProducto(
  productos: ProductoMovimiento[],
  tipoMovimiento: TipoMovimiento,
) {
  for (const item of productos) {
    if (tipoMovimiento.tipo === "aumento") {
      const aumentarExistencia = await conexion
        .from<IProductos>("productos")
        .where("id_producto", item.id_producto)
        .update({
          existencia: conexion.raw("existencia + ?", [item.cantidad]),
        });
    }

    if (tipoMovimiento.tipo === "disminucion") {
      const disminuirExistencia = await conexion
        .from<IProductos>("productos")
        .where("id_producto", item.id_producto)
        .update({
          existencia: conexion.raw("existencia - ?", [item.cantidad]),
        });
    }
  }
}
