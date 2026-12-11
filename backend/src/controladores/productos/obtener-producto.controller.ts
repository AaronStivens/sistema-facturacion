import { Request, Response } from "express";
import { ObtenerProductos } from "../../servicios/producto/obtener-producto.service";
import { SolicitudAutenticada } from "../../../middleware/autenticador";

export async function ObtenerProductosController(
  req: SolicitudAutenticada,
  res: Response,
) {
  try {
    const productos = await ObtenerProductos(
      req.query.idproducto ? Number(req.query.idproducto) : undefined,
      req.usuario?.rol,
    );

    res.status(200).json({
      mensaje: "Productos obtenidos correctamente",
      datos: productos,
    });
  } catch (error) {
    console.log("Error al obtener productos:", error);
    res.status(500).json({
      mensaje: "Error interno al obtener los productos",
    });
  }
}
