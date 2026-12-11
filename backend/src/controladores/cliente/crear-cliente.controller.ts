import { Request, Response } from "express";
import { crearCliente } from "../../servicios/cliente/crear-cliente.service";
import { SolicitudAutenticada } from "../../../middleware/autenticador";

export async function crearClienteController(
  req: SolicitudAutenticada,
  res: Response,
) {
  try {
    const Cliente = await crearCliente(req.body, req.usuario?.rol);

    res.status(201).json({
      mensaje: "Cliente creado correctamente",
      datos: Cliente,
    });
  } catch (error) {
    console.error("Error al crear el cliente:", error);
    res.status(500).json({
      mensaje: "Error al crear el cliente",
    });
  }
}
