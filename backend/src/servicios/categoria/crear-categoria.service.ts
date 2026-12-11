import conexion from "../../../base-datos/conexion";
import { ICategoria } from "../../../base-datos/interfaces/categorias.interface";
import { CrearCategoriaDTO } from "../../DTO/crear-categoria.dto";

export async function crearCategoria(datos: CrearCategoriaDTO, usuariorol?:string) {

  const NuevaCategoria: ICategoria = {
    nombre: datos.nombre.trim(),
    descripcion: datos.descripcion || "",
    es_demo: usuariorol === "demo" ? 1 : 0,
  };

  const CategoriaID = await conexion("categorias").insert(NuevaCategoria);

  return CategoriaID;
}
