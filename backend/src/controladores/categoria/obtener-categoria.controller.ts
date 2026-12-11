import { Response } from "express";
import { SolicitudAutenticada } from "../../../middleware/autenticador";
import { obtenerCategoria } from "../../servicios/categoria/obtener-categoria.service";

export async function ObtenerCategoriasControlador(
  req: SolicitudAutenticada,
  res: Response,
) {
  if (!req.usuario) {
    return res.status(401).json({
      mensaje: "No se pudo identificar al usuario autenticado.",
    });
  }

  try {
    const categorias = await obtenerCategoria(
      req.query.idcategoria
        ? Number(req.query.idcategoria)
        : undefined,
      req.usuario.rol,
    );

    res.status(200).json({
      mensaje: "Categorías obtenidas correctamente",
      datos: categorias,
    });
  } catch (error) {
    console.log("Error al obtener categorías:", error);

    res.status(500).json({
      mensaje: "Error interno al obtener las categorías",
    });
  }
}