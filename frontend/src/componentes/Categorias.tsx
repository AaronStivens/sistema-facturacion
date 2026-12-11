import { useEffect, useState } from "react";
import {
  obtenerCategorias,
  crearCategoria,
  eliminarCategoria,
  type ICategoria,
} from "../servicios/categoria";
import axios from "axios";
import "../estilos/Categorias.css";
import type { Usuario } from "../servicios/autenticacion";

function Categorias({ usuario }: { usuario: Usuario }) {
  const esAdministrador = usuario.rol === "administrador" || usuario.rol === "demo";

  const [categorias, setCategorias] = useState<ICategoria[]>([]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [categoriaEliminar, setCategoriaEliminar] = useState<number | null>(
    null,
  );

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const [cargando, setCargando] = useState(true);
  const [procesando, setProcesando] = useState(false);

  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState<"exito" | "error">("exito");
  const [paginaActual, setPaginaActual] = useState(1);
  const categoriasPorPagina = 5;

  async function cargarCategorias() {
    try {
      setCargando(true);
      const datos = await obtenerCategorias();
      setCategorias(datos);
    } catch (error) {
      console.error("Error al obtener categorías:", error);
      setMensaje("No se pudieron cargar las categorías.");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    void cargarCategorias();
  }, []);

  async function guardarCategoria() {
    if (!nombre.trim()) {
      mostrarNotificacion("El nombre de la categoría es obligatorio.", "error");
      return;
    }

    try {
      setProcesando(true);

      await crearCategoria({
        nombre: nombre.trim(),
        descripcion: descripcion.trim() || undefined,
      });

      setNombre("");
      setDescripcion("");
      setMostrarFormulario(false);

      mostrarNotificacion("¡Categoría creada con éxito!", "exito");

      await cargarCategorias();
    } catch (error) {
      console.error("Error al crear categoría:", error);

      mostrarNotificacion(
        obtenerMensajeError(error, "No se pudo crear la categoría."),
        "error",
      );
    } finally {
      setProcesando(false);
    }
    setPaginaActual(1);
  }

  async function borrarCategoria() {
    if (categoriaEliminar === null) return;

    try {
      setProcesando(true);

      await eliminarCategoria(categoriaEliminar);

      setCategoriaEliminar(null);

      mostrarNotificacion("¡Categoría eliminada con éxito!", "exito");

      await cargarCategorias();
    } catch (error) {
      console.error("Error al eliminar categoría:", error);

      mostrarNotificacion(
        obtenerMensajeError(error, "No se pudo eliminar la categoría."),
        "error",
      );
    } finally {
      setProcesando(false);
    }
    setPaginaActual(1);
  }

  function mostrarNotificacion(texto: string, tipo: "exito" | "error") {
    setMensaje(texto);
    setTipoMensaje(tipo);

    setTimeout(() => {
      setMensaje("");
    }, 3500);
  }

  function obtenerMensajeError(error: unknown, mensajePredeterminado: string) {
    if (axios.isAxiosError(error)) {
      return error.response?.data?.mensaje || mensajePredeterminado;
    }

    return mensajePredeterminado;
  }

  const totalPaginas = Math.ceil(categorias.length / categoriasPorPagina);

  const indiceInicial = (paginaActual - 1) * categoriasPorPagina;

  const categoriasPaginadas = categorias.slice(
    indiceInicial,
    indiceInicial + categoriasPorPagina,
  );

  return (
    <div className="categorias">
      <div className="categorias-encabezado">
        <div>
          <h3>Categorías</h3>
          <p>Administra las categorías de tus productos.</p>
        </div>

        <span
          className="contenedor-boton-restringido"
          title={
            !esAdministrador
              ? "No tienes permiso para realizar esta acción"
              : "Crear nueva categoría"
          }
        >
          <button
            className="btn-agregar-categoria"
            disabled={!esAdministrador}
            onClick={() => {
              setMensaje("");
              setMostrarFormulario(true);
            }}
          >
            + Nueva categoría
          </button>
        </span>
      </div>

      {mensaje && (
        <div
          className={`notificacion ${tipoMensaje}`}
          role={tipoMensaje === "error" ? "alert" : "status"}
        >
          <span className="notificacion-icono">
            {tipoMensaje === "exito" ? "✓" : "!"}
          </span>

          <span>{mensaje}</span>

          <button
            className="notificacion-cerrar"
            onClick={() => setMensaje("")}
            aria-label="Cerrar notificación"
          >
            ×
          </button>
        </div>
      )}

      <div className="categorias-tabla-contenedor">
        <table className="categorias-tabla">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {cargando ? (
              <tr>
                <td colSpan={4} className="categorias-vacias">
                  Cargando categorías...
                </td>
              </tr>
            ) : categorias.length === 0 ? (
              <tr>
                <td colSpan={4} className="categorias-vacias">
                  No hay categorías registradas.
                </td>
              </tr>
            ) : (
              categoriasPaginadas.map((categoria) => (
                <tr key={categoria.id_categoria}>
                  <td>{categoria.id_categoria}</td>
                  <td>{categoria.nombre}</td>
                  <td>{categoria.descripcion || "Sin descripción"}</td>
                  <td>
                    <span
                      className="contenedor-boton-restringido"
                      title={
                        !esAdministrador
                          ? "No tienes permiso para realizar esta acción"
                          : "Eliminar categoría"
                      }
                    >
                      <button
                        className="btn-eliminar-categoria"
                        disabled={!esAdministrador}
                        onClick={() => {
                          setMensaje("");
                          setCategoriaEliminar(categoria.id_categoria);
                        }}
                      >
                        Eliminar
                      </button>
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal para crear categoría */}
      {mostrarFormulario && (
        <div className="modal-fondo">
          <div className="modal-contenido">
            <div className="modal-encabezado">
              <h3>Nueva categoría</h3>

              <button
                className="modal-cerrar"
                onClick={() => setMostrarFormulario(false)}
                disabled={procesando}
              >
                ×
              </button>
            </div>

           <div className="campo-categoria">
            <label htmlFor="nombre-categoria">Nombre</label>

            <input
              id="nombre-categoria"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Computadoras"
              maxLength={100}
            />
          </div>

            <div className="campo-categoria">
              <label htmlFor="descripcion-categoria">Descripción</label>

              <textarea
                id="descripcion-categoria"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                placeholder="Descripción de la categoría"
                maxLength={255}
              />
            </div>

            <div className="modal-acciones">
              <button
                className="btn-cancelar"
                onClick={() => setMostrarFormulario(false)}
                disabled={procesando}
              >
                Cancelar
              </button>

              <button
                className="btn-guardar"
                onClick={guardarCategoria}
                disabled={procesando}
              >
                {procesando ? "Guardando..." : "Guardar categoría"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal para confirmar eliminación */}
      {categoriaEliminar !== null && (
        <div className="modal-fondo">
          <div className="modal-contenido modal-confirmacion">
            <div className="modal-icono-eliminar">!</div>

            <h3>¿Eliminar categoría?</h3>

            <p>
              ¿Estás seguro de que deseas eliminar esta categoría? Esta acción
              no se puede deshacer.
            </p>

            <div className="modal-acciones">
              <button
                className="btn-cancelar"
                onClick={() => setCategoriaEliminar(null)}
                disabled={procesando}
              >
                Cancelar
              </button>

              <button
                className="btn-confirmar-eliminar"
                onClick={borrarCategoria}
                disabled={procesando}
              >
                {procesando ? "Eliminando..." : "Sí, eliminar"}
              </button>
            </div>
          </div>
        </div>
      )}
      {totalPaginas > 1 && (
        <div className="categorias-paginacion">
          <button
            onClick={() => setPaginaActual((pagina) => pagina - 1)}
            disabled={paginaActual === 1}
          >
            Anterior
          </button>

          <span>
            Página {paginaActual} de {totalPaginas}
          </span>

          <button
            onClick={() => setPaginaActual((pagina) => pagina + 1)}
            disabled={paginaActual === totalPaginas}
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

export default Categorias;
