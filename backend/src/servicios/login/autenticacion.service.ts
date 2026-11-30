
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import conexion from "../../../base-datos/conexion"

interface IUsuario {
    id_usuario: number;
    nombre: string;
    correo: string;
    contrasena: string;
    rol: "administrador" | "vendedor";
    activo: number;
}

export async function iniciarSesion(correo: string, contrasena: string) {
    // Buscar usuario por correo
    const usuario: IUsuario | undefined = await conexion("usuarios")
        .where({ correo })
        .first();

    // No permitir acceso a usuarios inexistentes o inactivos
    if (!usuario || usuario.activo !== 1) {
        return null;
    }

    // Comprobar si la contraseña ya tiene formato bcrypt
    const esHashBcrypt = /^\$2[aby]\$\d{2}\$/.test(
        usuario.contrasena
    );

    let contrasenaValida = false;

    if (esHashBcrypt) {
        // Verificar contraseña protegida
        contrasenaValida = await bcrypt.compare(
            contrasena,
            usuario.contrasena
        );
    } else {
        // Compatibilidad temporal con contraseñas antiguas
        contrasenaValida = contrasena === usuario.contrasena;

        // Migrar a bcrypt después de una autenticación correcta
        if (contrasenaValida) {
            const nuevoHash = await bcrypt.hash(contrasena, 12);

            await conexion("usuarios")
                .where({ id_usuario: usuario.id_usuario })
                .update({ contrasena: nuevoHash });
        }
    }

    if (!contrasenaValida) {
        return null;
    }

    const secreto = process.env.JWT_SECRET;

    if (!secreto) {
        throw new Error("Token no configurado");
    }

    // Generar token de autenticación
    const token = jwt.sign(
        {
            id_usuario: usuario.id_usuario,
            rol: usuario.rol
        },
        secreto,
        { expiresIn: "8h" }
    );

    // Nunca devolver la contraseña ni su hash
    return {
        token,
        usuario: {
            id_usuario: usuario.id_usuario,
            nombre: usuario.nombre,
            correo: usuario.correo,
            rol: usuario.rol
        }
    };
}
