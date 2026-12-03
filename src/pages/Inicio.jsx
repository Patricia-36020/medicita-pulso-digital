import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarClock, Users, Stethoscope, CalendarCheck2, CalendarPlus, History, XCircle, PlusCircle } from "lucide-react";
import DashboardCard from "../components/DashboardCard";
import AppointmentCard from "../components/AppointmentCard";
import AppointmentDetail from "../components/AppointmentDetail";
import { useAgenda } from "../context/AgendaContext";
import { estadoCita, ordenarPorFecha, formatoFecha, tiempoRestante } from "../services/fechas";

function Inicio() {
  const { citas, pacientes, medicos, getPaciente, getMedico } = useAgenda();
  const [detalle, setDetalle] = useState(null);

  const proximas = ordenarPorFecha(citas.filter((c) => estadoCita(c) === "proxima"));
  const programadas = citas.filter((c) => c.estado === "programada").length;
  const siguiente = proximas[0];

  // Actividad reciente: últimas citas registradas o canceladas
  const actividad = citas
    .map((c) => ({ cita: c, tipo: c.estado === "cancelada" ? "cancelada" : "registrada", fecha: c.cancelada || c.creada }))
    .sort((a, b) => (b.fecha || "").localeCompare(a.fecha || ""))
    .slice(0, 5);

  return (
    <div>
      <section className="bienvenida">
        <div>
          <h1>¡Bienvenido a MediCita!</h1>
          <p>Administra tus citas médicas, consulta a los especialistas y revisa tus recordatorios desde un solo lugar.</p>
        </div>
        <Link to="/agendar" className="btn btn-light"><CalendarPlus size={18} /> Agendar cita</Link>
      </section>

      <section className="dash-grid">
        <DashboardCard titulo="Citas próximas" valor={proximas.length} icono={CalendarClock} color="#2563eb" to="/citas" />
        <DashboardCard titulo="Pacientes registrados" valor={pacientes.length} icono={Users} color="#8b5cf6" to="/pacientes" />
        <DashboardCard titulo="Médicos disponibles" valor={medicos.length} icono={Stethoscope} color="#10b981" to="/medicos" />
        <DashboardCard titulo="Citas programadas (total)" valor={programadas} icono={CalendarCheck2} color="#f59e0b" to="/citas" />
      </section>

      <div className="grid-2">
        <section>
          <h2 className="section-title"><CalendarClock size={20} /> Próxima cita</h2>
          {siguiente ? (
            <>
              <AppointmentCard cita={siguiente} destacada onDetalle={setDetalle} />
              <p className="tiempo-restante">{tiempoRestante(siguiente)}</p>
            </>
          ) : (
            <div className="card empty">
              <p>Todavía no hay citas programadas.</p>
              <Link to="/agendar" className="btn btn-primary btn-sm"><PlusCircle size={16} /> Agendar nueva cita</Link>
            </div>
          )}

          {proximas.length > 1 && (
            <>
              <h3 className="sub-title">También tienes</h3>
              <ul className="lista-simple">
                {proximas.slice(1, 4).map((c) => (
                  <li key={c.id}>
                    <span>{getPaciente(c.pacienteId)?.nombre} · {getMedico(c.medicoId)?.nombre}</span>
                    <small>{formatoFecha(c.fecha)} · {c.hora} hrs</small>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section>
          <h2 className="section-title"><History size={20} /> Actividad reciente</h2>
          <div className="card actividad">
            {actividad.length === 0 ? <p className="muted">Sin actividad todavía.</p> : (
              <ul>
                {actividad.map(({ cita, tipo }) => (
                  <li key={cita.id + tipo}>
                    <span className={`act-icono ${tipo}`}>{tipo === "cancelada" ? <XCircle size={18} /> : <CalendarPlus size={18} />}</span>
                    <div>
                      <p><strong>{tipo === "cancelada" ? "Cita cancelada" : "Cita registrada"}:</strong> {getPaciente(cita.pacienteId)?.nombre || "Paciente eliminado"}</p>
                      <small>{getMedico(cita.medicoId)?.nombre} · {formatoFecha(cita.fecha)} {cita.hora}</small>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      <AppointmentDetail cita={detalle} onCerrar={() => setDetalle(null)} />
    </div>
  );
}

export default Inicio;
