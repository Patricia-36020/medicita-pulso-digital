import { equipo } from "../data/datos";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <p className="footer-titulo">{equipo.proyecto}</p>
          <p>Equipo {equipo.nombre}</p>
          <p className="footer-muted">Proyecto académico con datos ficticios.</p>
        </div>
        <div>
          <p className="footer-sub">Integrantes</p>
          {equipo.integrantes.map((n) => <p key={n}>{n}</p>)}
        </div>
        <div>
          <p><strong>Materia:</strong> {equipo.materia}</p>
          <p><strong>Profesor:</strong> {equipo.profesor}</p>
          <p><strong>Calendario:</strong> {equipo.calendario} · CUCEI, UdeG</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
