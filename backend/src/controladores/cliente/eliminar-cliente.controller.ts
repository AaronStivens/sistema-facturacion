
import { Request, Response } from "express";
import { eliminarCliente } from "../../servicios/cliente/eliminar-cliente.service";

export async function eliminarClienteController(
    req: Request,
    res: Response
) {
    try {
        const idCliente = Number(req.query.idCliente);

        const resultado = await eliminarCliente(idCliente);

        res.status(resultado.status).json({
            mensaje: resultado.message,
        });
    } catch (error) {
        console.error("Error al eliminar cliente:", error);

        res.status(500).json({
            mensaje: "Error interno al eliminar el cliente",
        });
    }
}
