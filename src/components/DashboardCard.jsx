import { Link } from "react-router-dom";

function DashboardCard({ titulo, valor, icono: Icono, color, to }) {
  const contenido = (
    <>
      <span className="dash-icono" style={{ background: color + "1f", color }}><Icono size={24} /></span>
      <div>
        <p className="dash-valor">{valor}</p>
        <p className="dash-titulo">{titulo}</p>
      </div>
    </>
  );
  return to ? <Link to={to} className="card dash-card">{contenido}</Link> : <div className="card dash-card">{contenido}</div>;
}

export default DashboardCard;
