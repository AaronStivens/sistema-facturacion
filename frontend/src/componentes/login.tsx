
import { useState } from "react";
import axios from "axios";
import { Eye, EyeOff, ReceiptText } from "lucide-react";
import { iniciarSesion } from "../servicios/autenticacion";
import type { Usuario } from "../servicios/autenticacion";
import "../estilos/login.css"

interface LoginProps {
    alIniciarSesion: (usuario: Usuario) => void;
}

function Login({ alIniciarSesion }: LoginProps) {
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [mostrarContrasena, setMostrarContrasena] = useState(false);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    const manejarInicioSesion = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (!correo.trim() || !contrasena) {
            setError("Completa todos los campos.");
            return;
        }

        try {
            setCargando(true);

            const respuesta = await iniciarSesion(correo.trim(), contrasena);

            localStorage.setItem("token", respuesta.datos.token);
            localStorage.setItem(
                "usuario",
                JSON.stringify(respuesta.datos.usuario)
            );

            alIniciarSesion(respuesta.datos.usuario);

        } catch (error) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.mensaje ||
                    "No se pudo iniciar sesión. Verifica tus credenciales."
                );
            } else {
                setError("Ocurrió un error inesperado.");
            }
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="pagina-login">
            <div className="login-encabezado">
                <div className="login-logo">
                    <ReceiptText size={30} />
                </div>

                <h1>Sistema de Facturación</h1>
                <p>Gestión inteligente de tu negocio</p>
            </div>

            <form className="login-formulario" onSubmit={manejarInicioSesion}>
                <div className="login-titulo">
                    <h2>Iniciar sesión</h2>
                    <p>Ingresa tus credenciales para continuar</p>
                </div>

                <div className="login-campo">
                    <label htmlFor="correo">Correo electrónico</label>
                    <input
                        id="correo"
                        type="email"
                        placeholder="usuario@correo.com"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        autoComplete="username"
                        disabled={cargando}
                    />
                </div>

                <div className="login-campo">
                    <label htmlFor="contrasena">Contraseña</label>

                    <div className="login-contrasena">
                        <input
                            id="contrasena"
                            type={mostrarContrasena ? "text" : "password"}
                            placeholder="Ingresa tu contraseña"
                            value={contrasena}
                            onChange={(e) => setContrasena(e.target.value)}
                            autoComplete="current-password"
                            disabled={cargando}
                        />

                        <button
                            type="button"
                            onClick={() => setMostrarContrasena(!mostrarContrasena)}
                            aria-label={mostrarContrasena ? "Ocultar contraseña" : "Mostrar contraseña"}
                        >
                            {mostrarContrasena ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                </div>

                {error && (
                    <div className="login-error">
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    className="login-boton"
                    disabled={cargando}
                >
                    {cargando ? "Verificando..." : "Iniciar sesión"}
                </button>

                <p className="login-seguridad">
                    Acceso seguro al sistema
                </p>
            </form>
        </div>
    );
}

export default Login;
