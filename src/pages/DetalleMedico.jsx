import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, CalendarDays, Clock, Phone, Mail, CalendarPlus, ClipboardList } from "lucide-react";
import Avatar from "../components/Avatar";
import { useAgenda } from "../context/AgendaContext";
import { estadoCita } from "../services/fechas";

function DetalleMedico() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getMedico, getEspecialidad, citas } = useAgenda();
  const medico = getMedico(id);

  if (!medico) {
    return (
      <div className="card empty">
        <p>Médico no encontrado.</p>
        <Link to="/medicos" className="btn btn-primary btn-sm">Volver a médicos</Link>
      </div>
    );
  }

  const esp = getEspecialidad(medico.especialidad);
  const proximas = citas.filter((c) => c.medicoId === medico.id && estadoCita(c) === "proxima").length;

  return (
    <div>
      <button className="btn btn-ghost" onClick={() => navigate(-1)}><ArrowLeft size={18} /> Regresar</button>

      <div className="card detalle">
        <div className="detalle-head">
          <Avatar nombre={medico.nombre} color={esp.color} size="lg" />
          <div>
            <h1>{medico.nombre}</h1>
            <span className="chip" style={{ background: esp.color + "1a", color: esp.color }}>{esp.nombre}</span>
          </div>
        </div>

        <h3 className="sub-title">Descripción profesional</h3>
        <p className="detalle-desc">{medico.descripcion}</p>

        <div className="detalle-datos">
          <p><CalendarDays size={18} /> <span>Días disponibles<strong>{medico.dias}</strong></span></p>
          <p><MapPin size={18} /> <span>Consultorio<strong>{medico.consultorio}</strong></span></p>
          <p><Phone size={18} /> <span>Teléfono (ficticio)<strong>{medico.telefono}</strong></span></p>
          <p><Mail size={18} /> <span>Correo (ficticio)<strong>{medico.correo}</strong></span></p>
          <p><ClipboardList size={18} /> <span>Citas próximas<strong>{proximas}</strong></span></p>
        </div>

        <h3 className="sub-title"><Clock size={18} /> Horarios de atención</h3>
        <div className="horarios">
          {medico.horarios.map((h) => <span key={h} className="hora">{h}</span>)}
        </div>

        <Link to={`/agendar?medico=${medico.id}`} className="btn btn-primary">
          <CalendarPlus size={18} /> Agendar cita con este médico
        </Link>
      </div>
    </div>
  );
}

export default DetalleMedico;
