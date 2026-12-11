import conexion from "../../../base-datos/conexion";
import { IProductos } from "../../../base-datos/interfaces/productos.interface";

export async function ObtenerProductos(
  idProducto?: number,
  usuariorol?: string
) : Promise<IProductos | IProductos[] | null> {

  if (idProducto !== undefined) {
    const producto = await conexion<IProductos>("productos")
      .where("id_producto", idProducto)
      .andWhere("es_demo", usuariorol === "demo" ? 1 : 0)
      .first();

    return producto ?? null;
  }

  const productos = await conexion<IProductos>("productos").where("es_demo", usuariorol === "demo" ? 1 : 0).select("*");
  
  return productos;
}
