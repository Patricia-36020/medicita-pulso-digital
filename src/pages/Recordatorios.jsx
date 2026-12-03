import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, AlarmClock, BellRing, CalendarClock, Info } from "lucide-react";
import { useAgenda } from "../context/AgendaContext";
import { estadoCita, ordenarPorFecha, fechaHora, formatoFecha, tiempoRestante } from "../services/fechas";

const grupos = [
  { id: "24h", titulo: "En las próximas 24 horas", icono: AlarmClock, clase: "urgente" },
  { id: "3d", titulo: "En los próximos 3 días", icono: BellRing, clase: "pronto" },
  { id: "despues", titulo: "Más adelante", icono: CalendarClock, clase: "despues" },
];

function grupoDe(cita) {
  const horas = (fechaHora(cita) - new Date()) / 3600000;
  if (horas <= 24) return "24h";
  if (horas <= 72) return "3d";
  return "despues";
}

function Recordatorios() {
  const { citas, getMedico, getPaciente, getEspecialidad } = useAgenda();
  const [, setTick] = useState(0);

  // Se actualiza cada minuto para recalcular el tiempo restante
  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 60000);
    return () => clearInterval(t);
  }, []);

  const proximas = ordenarPorFecha(citas.filter((c) => estadoCita(c) === "proxima"));

  if (proximas.length === 0) {
    return (
      <div>
        <div className="page-head"><h1>Recordatorios</h1></div>
        <div className="card empty">
          <Bell size={34} />
          <p>No tienes citas próximas. ¡Todo al día!</p>
          <Link to="/agendar" className="btn btn-primary btn-sm">Agendar cita</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-head">
        <h1>Recordatorios</h1>
        <p>Tus próximas citas ordenadas de la más cercana a la más lejana. No incluye citas canceladas ni pasadas.</p>
      </div>

      <div className="leyenda">
        {grupos.map((g) => <span key={g.id} className={`leyenda-item ${g.clase}`}><g.icono size={14} /> {g.titulo}</span>)}
      </div>

      {grupos.map((g) => {
        const lista = proximas.filter((c) => grupoDe(c) === g.id);
        if (lista.length === 0) return null;
        return (
          <section key={g.id}>
            <h2 className="section-title"><g.icono size={20} /> {g.titulo} ({lista.length})</h2>
            <div className="rec-lista">
              {lista.map((c) => {
                const m = getMedico(c.medicoId);
                const p = getPaciente(c.pacienteId);
                return (
                  <article key={c.id} className={`card recordatorio ${g.clase}`}>
                    <div className="rec-icono"><g.icono size={22} /></div>
                    <div className="rec-body">
                      <p className="rec-tiempo">{tiempoRestante(c)}</p>
                      <h3>{c.motivo}</h3>
                      <p>{p?.nombre} con {m?.nombre} · {getEspecialidad(m?.especialidad)?.nombre}</p>
                      <p className="muted">{formatoFecha(c.fecha)} · {c.hora} hrs · Consultorio {m?.consultorio}</p>
                      {g.id === "24h" && <p className="rec-tip"><Info size={14} /> Llega 15 minutos antes y lleva una identificación.</p>}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default Recordatorios;
