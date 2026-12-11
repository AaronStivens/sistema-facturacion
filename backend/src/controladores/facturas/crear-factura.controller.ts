
import { Response } from "express";
import { CrearFacturaDTO } from "../../DTO/crear-factura.dto";
import { crearFactura } from "../../servicios/facturas/crear-factura.service";
import { SolicitudAutenticada } from "../../../middleware/autenticador";

export async function crearFacturaController(
    req: SolicitudAutenticada,
    res: Response
) {
    if (!req.usuario) {
        return res.status(401).json({
            mensaje: "No se pudo identificar al usuario autenticado."
        });
    }
       
    const resultado = await crearFactura(req.body, req.usuario.id_usuario, req.usuario.rol);

    res.status(resultado.status).json({
        mensaje: resultado.message,
        datos: resultado.Datos
    });
}
