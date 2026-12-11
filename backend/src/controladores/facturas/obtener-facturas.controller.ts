import { Request, Response } from "express";
import { obtenerFacturas } from "../../servicios/facturas/obtener-facturas.service";
import { ObtenerFacturasDTO } from "../../DTO/obtener-facturas.dto";
import { SolicitudAutenticada } from "../../../middleware/autenticador";

export async function obtenerFacturasController(
    req:SolicitudAutenticada,
    res:Response
){
    try {
        const Facturas = await obtenerFacturas(req.body, req.usuario?.rol);

        res.status(200).json({
            mensaje: "Facturas obtenidas correctamente",
            datos: Facturas
        });
    } catch (error) {
        console.log("Error al obtener facturas:", error);

        res.status(500).json({
            mensaje: "Error interno al obtener las facturas"
        });
    }
}