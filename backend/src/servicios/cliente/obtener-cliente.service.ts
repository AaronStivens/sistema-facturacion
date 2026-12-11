import conexion from "../../../base-datos/conexion";
import { ICliente } from "../../../base-datos/interfaces/clientes.interace";

export async function obtenerClientes(
  idCliente?: number,
  usuariorol?: string,
): Promise<ICliente[]> {
  
  const consulta = conexion
    .from<ICliente>("clientes")
    .where("es_demo", usuariorol === "demo" ? 1 : 0)
    .select("*");

  if (idCliente !== undefined) {
    const cliente = await consulta
      .where("id_cliente", idCliente)
      .where("es_demo", usuariorol === "demo" ? 1 : 0)
      .first();

    return cliente ? [cliente] : [];
  }

  return await consulta;
}
