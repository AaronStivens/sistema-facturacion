import { useNavigate } from "react-router-dom";
import { FileQuestion, ArrowLeft, Home } from "lucide-react";
import "../estilos/NoEncontrado.css";

interface NoEncontradoProps {
  autenticado: boolean;
}

function NoEncontrado({ autenticado }: NoEncontradoProps) {
  const navegar = useNavigate();

  const regresar = () => {
    navegar(autenticado ? "/clientes" : "/login", {
      replace: true,
    });
  };

  return (
    <div className="pagina-no-encontrada">
      <div className="no-encontrado-contenido">
        <div className="no-encontrado-icono">
          <FileQuestion size={58} />
        </div>

        <h1>404</h1>

        <h2>Nada por aquí...</h2>

        <p>No existe, por favor váyase.</p>

        <span className="no-encontrado-subtexto">
          El sistema ha buscado. El sistema se ha cansado.
        </span>
        <button
          type="button"
          className="no-encontrado-boton"
          onClick={regresar}
        >
          {autenticado ? <Home size={19} /> : <ArrowLeft size={19} />}

          {autenticado ? "Regresar al sistema" : "Volver al inicio de sesión"}
        </button>
      </div>
    </div>
  );
}

export default NoEncontrado;
