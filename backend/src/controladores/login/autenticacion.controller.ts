import { Request, Response } from "express";
import { iniciarSesion } from "../../servicios/login/autenticacion.service";

export async function iniciarSesionControlador(req: Request, res: Response) {
  try {
    const { correo, contrasena } = req.body;

    if (
      typeof correo !== "string" ||
      typeof contrasena !== "string" ||
      !correo.trim() ||
      !contrasena
    ) {
      return res.status(400).json({
        mensaje: "El correo y la contraseña son obligatorios.",
      });
    }

    // Ejecutar autenticación
    const resultado = await iniciarSesion(correo.trim(), contrasena);

    // Credenciales incorrectas o usuario inactivo
    if (!resultado) {
      return res.status(401).json({
        mensaje: "Correo o contraseña incorrectos.",
      });
    }

    // Inicio de sesión exitoso
    return res.status(200).json({
      mensaje: "Inicio de sesión exitoso.",
      datos: resultado,
    });
  } catch (error) {
    console.error("Error al iniciar sesión:", error);

    return res.status(500).json({
      mensaje: "Ocurrió un error al intentar iniciar sesión.",
    });
  }
}
