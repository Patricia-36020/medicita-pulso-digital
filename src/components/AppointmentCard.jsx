import { CalendarDays, Clock, User, Stethoscope, Eye, XCircle } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { useAgenda } from "../context/AgendaContext";
import { estadoCita, formatoFecha } from "../services/fechas";

function AppointmentCard({ cita, onDetalle, onCancelar, destacada = false }) {
  const { getMedico, getPaciente, getEspecialidad } = useAgenda();
  const medico = getMedico(cita.medicoId);
  const paciente = getPaciente(cita.pacienteId);
  const esp = medico && getEspecialidad(medico.especialidad);
  const estado = estadoCita(cita);

  return (
    <article className={`card cita-card ${destacada ? "destacada" : ""}`}>
      <div className="cita-top">
        <span className="chip" style={{ background: esp?.color + "1a", color: esp?.color }}>{esp?.nombre}</span>
        <StatusBadge estado={estado} />
      </div>
      <h3>{cita.motivo}</h3>
      <ul className="cita-datos">
        <li><User size={16} /> {paciente?.nombre || "Paciente eliminado"}</li>
        <li><Stethoscope size={16} /> {medico?.nombre}</li>
        <li><CalendarDays size={16} /> {formatoFecha(cita.fecha)}</li>
        <li><Clock size={16} /> {cita.hora} hrs · Consultorio {medico?.consultorio}</li>
      </ul>
      {(onDetalle || onCancelar) && (
        <div className="cita-acciones">
          {onDetalle && <button className="btn btn-outline btn-sm" onClick={() => onDetalle(cita)}><Eye size={15} /> Ver detalles</button>}
          {onCancelar && estado === "proxima" && (
            <button className="btn btn-danger btn-sm" onClick={() => onCancelar(cita)}><XCircle size={15} /> Cancelar</button>
          )}
        </div>
      )}
    </article>
  );
}

export default AppointmentCard;
