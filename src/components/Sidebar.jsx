import { NavLink, Link } from "react-router-dom";
import { Home, Stethoscope, CalendarPlus, ClipboardList, Users, Bell, X } from "lucide-react";
import Logo from "./Logo";
import { useAgenda } from "../context/AgendaContext";
import { estadoCita, fechaHora } from "../services/fechas";

const enlaces = [
  { to: "/", texto: "Inicio", icono: Home },
  { to: "/medicos", texto: "Especialidades y médicos", icono: Stethoscope },
  { to: "/agendar", texto: "Agendar cita", icono: CalendarPlus },
  { to: "/citas", texto: "Mis citas", icono: ClipboardList },
  { to: "/pacientes", texto: "Pacientes", icono: Users },
  { to: "/recordatorios", texto: "Recordatorios", icono: Bell },
];

function Sidebar({ abierto, onCerrar }) {
  const { citas } = useAgenda();
  const avisos = citas.filter((c) => estadoCita(c) === "proxima" && fechaHora(c) - new Date() < 3 * 86400000).length;

  return (
    <aside className={`sidebar ${abierto ? "abierto" : ""}`}>
      <div className="sidebar-head">
        <Link to="/"><Logo /></Link>
        <button className="sidebar-cerrar" onClick={onCerrar} aria-label="Cerrar menú"><X /></button>
      </div>
      <nav className="sidebar-nav" aria-label="Menú principal">
        {enlaces.map(({ to, texto, icono: Icono }) => (
          <NavLink key={to} to={to} end={to === "/"}>
            <Icono size={20} />
            <span>{texto}</span>
            {to === "/recordatorios" && avisos > 0 && <span className="badge-count">{avisos}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-foot">
        <p>¿Necesitas ayuda?</p>
        <small>Agenda, consulta y cancela tus citas desde aquí.</small>
      </div>
    </aside>
  );
}

export default Sidebar;
