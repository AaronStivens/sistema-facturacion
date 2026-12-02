import { Request, Response } from "express";
import { obtenerProductosMasVendidos } from "../../analisis-inventario/productos-mas-vendidos";

export async function obtenerProductosMasVendidosControlador(
  req: Request,
  res: Response,
) {
  try {
    const resultado = await obtenerProductosMasVendidos();

    return res.status(200).json({
      mensaje: "Productos más vendidos obtenidos correctamente",
      datos: resultado,
    });
  } catch (error) {
    console.error("Error al obtener los productos más vendidos:", error);

    return res.status(500).json({
      mensaje: "Error al obtener los productos más vendidos",
      error: error instanceof Error ? error.message : "Error desconocido",
    });
  }
}
