
import api from "./api";

export interface Usuario {
    id_usuario: number;
    nombre: string;
    correo: string;
    rol: "administrador" | "vendedor" | "demo";
}

interface RespuestaLogin {
    mensaje: string;
    datos: {
        token: string;
        usuario: Usuario;
    };
}

export async function iniciarSesion(
    correo: string,
    contrasena: string
): Promise<RespuestaLogin> {
    const respuesta = await api.post<RespuestaLogin>(
        "/autenticacion/login",
        {
            correo,
            contrasena
        }
    );

    return respuesta.data;
}
