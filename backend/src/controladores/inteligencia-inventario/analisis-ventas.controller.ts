import { Request, Response } from "express";
import { obtenerVentasMensuales } from "../../analisis-inventario/analisis-ventas";

export async function obtenerAnalisisVentasControlador(
  req: Request,
  res: Response,
) {
  try {
    const resultado = await obtenerVentasMensuales();

    return res.status(200).json({
      mensaje: "Análisis de ventas obtenido correctamente",
      datos: resultado,
    });
  } catch (error) {
    console.error("Error al obtener análisis de ventas:", error);

    return res.status(500).json({
      mensaje: "Error al obtener el análisis de ventas",
      error: error instanceof Error ? error.message : "Error desconocido",
    });
  }
}
