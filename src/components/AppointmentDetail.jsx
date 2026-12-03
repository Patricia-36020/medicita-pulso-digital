import ConfirmModal from "./ConfirmModal";
import StatusBadge from "./StatusBadge";
import { useAgenda } from "../context/AgendaContext";
import { estadoCita, formatoFecha, tiempoRestante } from "../services/fechas";

// Ventana con todos los detalles de una cita
function AppointmentDetail({ cita, onCerrar }) {
  const { getMedico, getPaciente, getEspecialidad } = useAgenda();
  if (!cita) return null;
  const m = getMedico(cita.medicoId);
  const p = getPaciente(cita.pacienteId);
  const estado = estadoCita(cita);

  return (
    <ConfirmModal abierto titulo="Detalles de la cita" peligro={false} onCancelar={onCerrar}>
      <div className="detalle-cita">
        <StatusBadge estado={estado} />
        <ul className="resumen">
          <li><strong>Paciente:</strong> {p?.nombre || "Paciente eliminado"}</li>
          <li><strong>Teléfono del paciente:</strong> {p?.telefono || "—"}</li>
          <li><strong>Médico:</strong> {m?.nombre}</li>
          <li><strong>Especialidad:</strong> {getEspecialidad(m?.especialidad)?.nombre}</li>
          <li><strong>Consultorio:</strong> {m?.consultorio}</li>
          <li><strong>Fecha:</strong> {formatoFecha(cita.fecha)}</li>
          <li><strong>Hora:</strong> {cita.hora} hrs</li>
          <li><strong>Motivo:</strong> {cita.motivo}</li>
          {estado === "proxima" && <li><strong>Tiempo restante:</strong> {tiempoRestante(cita)}</li>}
        </ul>
      </div>
    </ConfirmModal>
  );
}

export default AppointmentDetail;
