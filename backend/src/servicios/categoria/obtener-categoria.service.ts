import conexion from "../../../base-datos/conexion";
import { ICategoria } from "../../../base-datos/interfaces/categorias.interface";

export async function obtenerCategoria(
  idCategoria?: number,
  usuariorol?: string,
): Promise<ICategoria | ICategoria[] | null> {
    
  if (idCategoria !== undefined) {
    const categoria = await conexion<ICategoria>("categorias")
      .where("id_categoria", idCategoria)
      .andWhere("es_demo", usuariorol === "demo" ? 1 : 0)
      .first();

    return categoria ?? null;
  }

  const categorias = await conexion<ICategoria>("categorias").where("es_demo", usuariorol === "demo" ? 1 : 0).select("*");

  return categorias;
}
