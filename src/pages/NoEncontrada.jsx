import { Link } from "react-router-dom";

function NoEncontrada() {
  return (
    <div className="card empty">
      <h1>Página no encontrada</h1>
      <p>La página que buscas no existe.</p>
      <Link to="/" className="btn btn-primary btn-sm">Ir al inicio</Link>
    </div>
  );
}

export default NoEncontrada;
