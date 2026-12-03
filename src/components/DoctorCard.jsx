import { Link } from "react-router-dom";
import { Clock, CalendarDays, CalendarPlus } from "lucide-react";
import Avatar from "./Avatar";
import { useAgenda } from "../context/AgendaContext";

function DoctorCard({ medico }) {
  const { getEspecialidad } = useAgenda();
  const esp = getEspecialidad(medico.especialidad);

  return (
    <article className="card doctor-card">
      <div className="doctor-top">
        <Avatar nombre={medico.nombre} color={esp.color} />
        <div>
          <h3>{medico.nombre}</h3>
          <span className="chip" style={{ background: esp.color + "1a", color: esp.color }}>{esp.nombre}</span>
        </div>
      </div>
      <p className="doctor-desc">{medico.descripcion}</p>
      <p className="dato"><CalendarDays size={15} /> {medico.dias}</p>
      <p className="dato"><Clock size={15} /> {medico.horarios[0]} a {medico.horarios[medico.horarios.length - 1]} hrs</p>
      <div className="doctor-acciones">
        <Link to={`/medicos/${medico.id}`} className="btn btn-outline btn-sm">Ver perfil</Link>
        <Link to={`/agendar?medico=${medico.id}`} className="btn btn-primary btn-sm"><CalendarPlus size={15} /> Agendar cita</Link>
      </div>
    </article>
  );
}

export default DoctorCard;
