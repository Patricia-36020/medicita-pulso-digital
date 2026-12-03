import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import AppointmentForm from "../components/AppointmentForm";
import { useAgenda } from "../context/AgendaContext";
import { useToast } from "../context/ToastContext";
import { formatoFecha } from "../services/fechas";

function AgendarCita() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { agendarCita, getMedico, getPaciente } = useAgenda();
  const [confirmada, setConfirmada] = useState(null);
  const [formKey, setFormKey] = useState(0);
  const medicoInicial = getMedico(params.get("medico") || "");

  const guardar = (datos) => {
    const nueva = agendarCita(datos);
    setConfirmada(nueva);
    toast("Cita registrada correctamente.");
  };

  if (confirmada) {
    const m = getMedico(confirmada.medicoId);
    return (
      <div className="card confirmacion">
        <CheckCircle2 size={60} />
        <h1>¡Cita agendada con éxito!</h1>
        <p>La cita se guardó y ya aparece en el inicio, en Mis citas y en Recordatorios.</p>
        <ul className="resumen">
          <li><strong>Paciente:</strong> {getPaciente(confirmada.pacienteId)?.nombre}</li>
          <li><strong>Médico:</strong> {m.nombre} (Consultorio {m.consultorio})</li>
          <li><strong>Fecha:</strong> {formatoFecha(confirmada.fecha)}</li>
          <li><strong>Hora:</strong> {confirmada.hora} hrs</li>
          <li><strong>Motivo:</strong> {confirmada.motivo}</li>
        </ul>
        <div className="form-acciones centro">
          <Link to="/citas" className="btn btn-primary">Ver mis citas</Link>
          <button className="btn btn-outline" onClick={() => { setConfirmada(null); setFormKey((k) => k + 1); }}>Agendar otra</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-head">
        <h1>Agendar cita</h1>
        <p>Todos los campos son obligatorios.</p>
      </div>
      <AppointmentForm key={formKey} medicoInicial={medicoInicial} onGuardada={guardar} onCancelar={() => navigate(-1)} />
    </div>
  );
}

export default AgendarCita;
