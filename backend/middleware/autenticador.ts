import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface DatosToken {
    id_usuario: number;
    rol: "administrador" | "vendedor" | "demo";
}

export interface SolicitudAutenticada extends Request {
    usuario?: DatosToken;
}

export function autenticar(
    req: SolicitudAutenticada,
    res: Response,
    next: NextFunction
) {
    try {
        const encabezado = req.headers.authorization;

        if (!encabezado || !encabezado.startsWith("Bearer ")) {
            return res.status(401).json({
                mensaje: "No se proporcionó un token de autenticación."
            });
        }

        const token = encabezado.split(" ")[1];
        const secreto = process.env.JWT_SECRET;

        if (!secreto) {
            throw new Error("Token no configurado");
        }

        const datos = jwt.verify(token, secreto);

        if (
            typeof datos === "string" ||
            typeof datos.id_usuario !== "number" ||
            !["administrador", "vendedor", "demo"].includes(datos.rol as string)
        ) {
            return res.status(401).json({
                mensaje: "El token de autenticación no es válido."
            });
        }

        req.usuario = {
            id_usuario: datos.id_usuario,
            rol: datos.rol as DatosToken["rol"]
        };

        next();

    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({
                mensaje: "La sesión ha expirado. Inicia sesión nuevamente."
            });
        }

        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({
                mensaje: "El token de autenticación no es válido."
            });
        }

        console.error("Error al autenticar usuario:", error);

        return res.status(500).json({
            mensaje: "Error al verificar la autenticación."
        });
    }
}