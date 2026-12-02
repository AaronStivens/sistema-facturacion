import { Request, Response } from "express";
import { obtenerInteligenciaInventario } from "../../analisis-inventario/resultado";

export async function obtenerInteligenciaInventarioControlador(
  req: Request,
  res: Response,
) {
  try {
    const resultado = await obtenerInteligenciaInventario();

    return res.status(200).json({
      mensaje: "Inteligencia de inventario obtenida correctamente",
      datos: resultado,
    });
  } catch (error) {
    console.error("Error al obtener inteligencia de inventario:", error);

    return res.status(500).json({
      mensaje: "Error al obtener la inteligencia de inventario",
      error: error instanceof Error ? error.message : "Error desconocido",
    });
  }
}
