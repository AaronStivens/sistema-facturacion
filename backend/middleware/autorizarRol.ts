import { Response, NextFunction } from "express";
import { SolicitudAutenticada } from "./autenticador"

type Rol = "administrador" | "vendedor" | "demo";

export function autorizarRol(...rolesPermitidos: Rol[]) {
    return (
        req: SolicitudAutenticada,
        res: Response,
        next: NextFunction
    ) => {
        if (!req.usuario) {
            return res.status(401).json({
                mensaje: "Debes iniciar sesión para realizar esta operación."
            });
        }
        
        if (!rolesPermitidos.includes(req.usuario.rol)) {
            return res.status(403).json({
                mensaje: "No tienes permisos para realizar esta operación."
            });
        }

        next();
    };
}