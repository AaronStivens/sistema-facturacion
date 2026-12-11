import conexion from "../../../base-datos/conexion";
import { IProductos } from "../../../base-datos/interfaces/productos.interface";
import { CrearProductoDTO } from "../../DTO/crear-producto.dto";

export async function crearProductos(datos: CrearProductoDTO,usuariorol?: string) {

    const NuevoProducto:IProductos = {
        codigo: datos.codigo.trim(),
        id_categoria: datos.id_categoria,
        nombre: datos.nombre.trim(),
        descripcion: datos.descripcion,
        precio: datos.precio,
        costo: datos.costo,
        existencia: datos.existencia,
        fecha_creacion: new Date(),
        es_demo: usuariorol === "demo" ? 1 : 0,
    }
    const ProductoID = await conexion
    .from<IProductos>("productos")
    .insert(NuevoProducto);

    return ProductoID;
}