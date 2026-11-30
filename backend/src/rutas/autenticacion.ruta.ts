
import { Router } from "express";
import { iniciarSesionControlador } from "../controladores/login/autenticacion.controller"
import { autenticar } from "../../middleware/autenticador"
import { SolicitudAutenticada } from "../../middleware/autenticador"

const router = Router();

/**
 * @swagger
 * /api/autenticacion/login:
 *   post:
 *     summary: Iniciar sesión
 *     description: Autentica a un usuario y devuelve un token JWT junto con sus datos y rol.
 *     tags:
 *       - Autenticación
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - correo
 *               - contrasena
 *             properties:
 *               correo:
 *                 type: string
 *                 format: email
 *                 example: carlos@correo.com
 *               contrasena:
 *                 type: string
 *                 format: password
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Inicio de sesión exitoso.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Inicio de sesión exitoso.
 *                 datos:
 *                   type: object
 *                   properties:
 *                     token:
 *                       type: string
 *                       description: Token JWT de autenticación.
 *                     usuario:
 *                       type: object
 *                       properties:
 *                         id_usuario:
 *                           type: integer
 *                           example: 1
 *                         nombre:
 *                           type: string
 *                           example: Carlos
 *                         correo:
 *                           type: string
 *                           example: carlos@correo.com
 *                         rol:
 *                           type: string
 *                           enum:
 *                             - administrador
 *                             - vendedor
 *                           example: administrador
 *       400:
 *         description: El correo y la contraseña son obligatorios.
 *       401:
 *         description: Correo o contraseña incorrectos, o usuario inactivo.
 *       500:
 *         description: Error interno al intentar iniciar sesión.
 */
router.post("/login", iniciarSesionControlador);

router.get("/perfil", autenticar, (req: SolicitudAutenticada, res) => {
    return res.status(200).json({
        mensaje: "Sesión autenticada correctamente.",
        datos: req.usuario
    });
});

export default router;
