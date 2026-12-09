
import { useEffect, useState } from "react";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import {
    obtenerFacturas,
    eliminarFactura,
    obtenerPdfFactura,
    type IFactura,
    type IFiltroFacturas
} from "../servicios/facturas";

import type { Usuario } from "../servicios/autenticacion";

import "../estilos/facturas.css";
import ModalNuevaFactura from "../componentes/crear-factura";

interface Props {
    usuario: Usuario;
}

function Facturas({ usuario }: Props) {
    const esAdministrador = usuario.rol === "administrador";

    const [facturas, setFacturas] = useState<IFactura[]>([]);
    const [paginaActual, setPaginaActual] = useState(1);
    const facturasPorPagina = 5;

    const [rangoFechas, setRangoFechas] =
        useState<[Date | null, Date | null]>([null, null]);

    const [cargando, setCargando] = useState(true);
    const [procesando, setProcesando] = useState(false);

    const [facturaEliminar, setFacturaEliminar] =
        useState<IFactura | null>(null);

    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    const [mensaje, setMensaje] = useState("");
    const [tipoMensaje, setTipoMensaje] =
        useState<"exito" | "error">("exito");

    // Convertir fecha inicial al inicio del día en Honduras (UTC-6)
    function convertirFechaInicio(fecha: Date): string {
        return new Date(
            Date.UTC(
                fecha.getFullYear(),
                fecha.getMonth(),
                fecha.getDate(),
                6, 0, 0, 0
            )
        ).toISOString();
    }

    // Convertir fecha final al final del día en Honduras (UTC-6)
    function convertirFechaFinal(fecha: Date): string {
        return new Date(
            Date.UTC(
                fecha.getFullYear(),
                fecha.getMonth(),
                fecha.getDate() + 1,
                5, 59, 59, 999
            )
        ).toISOString();
    }

    // Obtener mensaje de error del backend
    function obtenerMensajeError(
        error: unknown,
        mensajePredeterminado: string
    ) {
        if (axios.isAxiosError(error)) {
            const mensajeBackend = error.response?.data?.mensaje;

            return typeof mensajeBackend === "string"
                ? mensajeBackend
                : mensajePredeterminado;
        }

        return mensajePredeterminado;
    }

    // Mostrar notificaciones
    function mostrarNotificacion(
        texto: string,
        tipo: "exito" | "error"
    ) {
        setMensaje(texto);
        setTipoMensaje(tipo);

        setTimeout(() => {
            setMensaje("");
        }, 3500);
    }

    // Abrir PDF de una factura
    async function abrirPdfFactura(idFactura: number) {
        const ventana = window.open("", "_blank");

        try {
            const pdf = await obtenerPdfFactura(idFactura, "carta");
            const url = URL.createObjectURL(pdf);

            if (ventana) {
                ventana.location.href = url;
            } else {
                URL.revokeObjectURL(url);

                mostrarNotificacion(
                    "No se pudo abrir el PDF. Permite las ventanas emergentes.",
                    "error"
                );

                return;
            }

            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 60000);

        } catch (error) {
            ventana?.close();

            mostrarNotificacion(
                obtenerMensajeError(
                    error,
                    "Error al generar PDF de factura"
                ),
                "error"
            );
        }
    }

    // Cargar facturas con filtros opcionales
    async function cargarFacturas(
        filtros: IFiltroFacturas = {}
    ) {
        try {
            setCargando(true);

            const datos = await obtenerFacturas(filtros);

            setFacturas(datos);
        } catch (error) {
            console.error("Error al obtener facturas:", error);

            mostrarNotificacion(
                obtenerMensajeError(
                    error,
                    "No se pudieron cargar las facturas."
                ),
                "error"
            );
        } finally {
            setCargando(false);
        }
    }

    // Cargar todas las facturas al abrir la vista
    useEffect(() => {
        void cargarFacturas();
    }, []);

    // Seleccionar o limpiar el rango de fechas
    async function cambiarRangoFechas(
        fechas: [Date | null, Date | null]
    ) {
        setPaginaActual(1);
        setRangoFechas(fechas);

        const [inicio, final] = fechas;

        if (inicio && final) {
            await cargarFacturas({
                fechainicio: convertirFechaInicio(inicio),
                fechafinal: convertirFechaFinal(final)
            });

            return;
        }

        if (!inicio && !final) {
            await cargarFacturas();
        }
    }

    // Anular factura
    async function borrarFactura() {
        // Solo el administrador puede anular facturas
        if (!esAdministrador || facturaEliminar === null) {
            return;
        }

        try {
            setProcesando(true);

            const respuesta = await eliminarFactura(
                facturaEliminar.id_venta
            );

            setFacturaEliminar(null);

            mostrarNotificacion(
                respuesta?.mensaje || "¡Factura anulada con éxito!",
                "exito"
            );

            // Recargar respetando el rango seleccionado
            const [inicio, final] = rangoFechas;

            if (inicio && final) {
                await cargarFacturas({
                    fechainicio: convertirFechaInicio(inicio),
                    fechafinal: convertirFechaFinal(final)
                });
            } else {
                await cargarFacturas();
            }

        } catch (error) {
            console.error("Error al anular factura:", error);

            mostrarNotificacion(
                obtenerMensajeError(
                    error,
                    "No se pudo anular la factura."
                ),
                "error"
            );
        } finally {
            setProcesando(false);
        }
    }

    // Formatear fecha
    function formatearFecha(fecha: string) {
        return new Date(fecha).toLocaleDateString("es-HN", {
            timeZone: "America/Tegucigalpa",
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        });
    }

    // Formatear moneda
    function formatearMoneda(valor: number) {
        return new Intl.NumberFormat("es-HN", {
            style: "currency",
            currency: "HNL"
        }).format(valor);
    }

    const totalPaginas = Math.ceil(
        facturas.length / facturasPorPagina
    );

    const indiceInicial = (paginaActual - 1) * facturasPorPagina;

    const facturasPaginadas = facturas.slice(
        indiceInicial,
        indiceInicial + facturasPorPagina
    );

    return (
        <div className="facturas">

            {/* Encabezado */}
            <div className="facturas-encabezado">
                <div>
                    <h3>Facturas</h3>
                    <p>Crea y consulta tus facturas</p>
                </div>

                {/* Administrador y vendedor pueden crear facturas */}
                <button
                    className="btn-agregar-factura"
                    onClick={() => setMostrarFormulario(true)}
                >
                    + Nueva factura
                </button>
            </div>

            {/* Notificaciones */}
            {mensaje && (
                <div
                    className={`factura-notificacion ${tipoMensaje}`}
                    role={tipoMensaje === "error" ? "alert" : "status"}
                >
                    <span className="factura-notificacion-icono">
                        {tipoMensaje === "exito" ? "✓" : "!"}
                    </span>

                    <span>{mensaje}</span>

                    <button
                        className="factura-notificacion-cerrar"
                        onClick={() => setMensaje("")}
                        aria-label="Cerrar notificación"
                    >
                        ×
                    </button>
                </div>
            )}

            {/* Filtro por rango de fechas */}
            <div className="facturas-filtros">
                <label htmlFor="filtro-fechas">
                    Filtrar por fecha
                </label>

                <DatePicker
                    id="filtro-fechas"
                    selectsRange
                    startDate={rangoFechas[0]}
                    endDate={rangoFechas[1]}
                    onChange={(fechas) => cambiarRangoFechas(fechas)}
                    dateFormat="dd/MM/yyyy"
                    placeholderText="Seleccionar rango de fechas"
                    isClearable
                    monthsShown={1}
                    className="facturas-filtro-fechas"
                    maxDate={new Date()}
                    showPopperArrow={false}
                />
            </div>

            {/* Tabla de facturas */}
            <div className="facturas-tabla-contenedor">
                <table className="facturas-tabla">
                    <thead>
                        <tr>
                            <th>Número de factura</th>
                            <th>Cliente</th>
                            <th>Fecha</th>
                            <th>Total</th>
                            <th>Método de pago</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {cargando ? (
                            <tr>
                                <td colSpan={7} className="facturas-vacias">
                                    Cargando facturas...
                                </td>
                            </tr>
                        ) : facturas.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="facturas-vacias">
                                    {rangoFechas[0] && rangoFechas[1]
                                        ? "No se encontraron facturas en este rango de fechas."
                                        : "No hay facturas registradas."}
                                </td>
                            </tr>
                        ) : (
                            facturasPaginadas.map((factura) => (
                                <tr key={factura.id_venta}>
                                    <td className="factura-numero">
                                        {factura.numero_factura}
                                    </td>

                                    <td>
                                        {factura.cliente_json?.nombre ||
                                            "Consumidor final"}
                                    </td>

                                    <td>
                                        {formatearFecha(factura.fecha)}
                                    </td>

                                    <td className="factura-total">
                                        {formatearMoneda(factura.total)}
                                    </td>

                                    <td>{factura.metodo_pago}</td>

                                    <td>
                                        <span
                                            className={`factura-estado ${factura.estado}`}
                                        >
                                            {factura.estado === "completada"
                                                ? "Completada"
                                                : "Anulada"}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="facturas-acciones">

                                            {/* Ambos roles pueden ver el PDF */}
                                            <button
                                                className="btn-ver-pdf"
                                                onClick={() =>
                                                    abrirPdfFactura(
                                                        factura.id_venta
                                                    )
                                                }
                                            >
                                                Ver PDF
                                            </button>

                                            {/* Anular: solo administrador */}
                                            <span
                                                className="contenedor-boton-restringido"
                                                title={
                                                    factura.estado === "anulada"
                                                        ? "Esta factura ya está anulada"
                                                        : !esAdministrador
                                                            ? "No tienes permiso para realizar esta acción"
                                                            : "Anular factura"
                                                }
                                            >
                                                <button
                                                    className="btn-eliminar-factura"
                                                    onClick={() => {
                                                        if (!esAdministrador) {
                                                            return;
                                                        }

                                                        setMensaje("");
                                                        setFacturaEliminar(factura);
                                                    }}
                                                    disabled={
                                                        !esAdministrador ||
                                                        factura.estado === "anulada"
                                                    }
                                                >
                                                    Anular
                                                </button>
                                            </span>

                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal de nueva factura: ambos roles pueden acceder */}
            {mostrarFormulario && (
                <ModalNuevaFactura
                    onCerrar={() => setMostrarFormulario(false)}
                    onFacturaCreada={async (idFactura, mensaje) => {
                        setMostrarFormulario(false);

                        // Actualizar conservando el rango seleccionado
                        const [inicio, final] = rangoFechas;

                        if (inicio && final) {
                            await cargarFacturas({
                                fechainicio: convertirFechaInicio(inicio),
                                fechafinal: convertirFechaFinal(final)
                            });
                        } else {
                            await cargarFacturas();
                        }

                        mostrarNotificacion(mensaje, "exito");

                        // Abrir PDF de la factura recién creada
                        await abrirPdfFactura(idFactura);
                    }}
                />
            )}

            {/* Modal de confirmación: solo administrador */}
            {esAdministrador && facturaEliminar !== null && (
                <div className="factura-modal-fondo">
                    <div className="factura-modal-contenido factura-modal-confirmacion">
                        <div className="factura-modal-icono-eliminar">
                            !
                        </div>

                        <h3>¿Anular factura?</h3>

                        <p>
                            ¿Estás seguro de que deseas anular la factura{" "}
                            <strong>
                                {facturaEliminar.numero_factura}
                            </strong>
                            ? Esta acción no se puede deshacer.
                        </p>

                        <div className="factura-modal-acciones">
                            <button
                                className="btn-factura-cancelar"
                                onClick={() => setFacturaEliminar(null)}
                                disabled={procesando}
                            >
                                Cancelar
                            </button>

                            <button
                                className="btn-factura-confirmar-eliminar"
                                onClick={borrarFactura}
                                disabled={procesando}
                            >
                                {procesando
                                    ? "Procesando..."
                                    : "Sí, anular"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Paginación */}
            {totalPaginas > 1 && (
                <div className="facturas-paginacion">
                    <button
                        type="button"
                        onClick={() => setPaginaActual(paginaActual - 1)}
                        disabled={paginaActual === 1}
                    >
                        Anterior
                    </button>

                    <span>
                        Página {paginaActual} de {totalPaginas}
                    </span>

                    <button
                        type="button"
                        onClick={() => setPaginaActual(paginaActual + 1)}
                        disabled={paginaActual === totalPaginas}
                    >
                        Siguiente
                    </button>
                </div>
            )}

        </div>
    );
}

export default Facturas;
