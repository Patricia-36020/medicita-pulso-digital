import { useState } from "react";
import { Link } from "react-router-dom";
import { Save } from "lucide-react";
import { useAgenda } from "../context/AgendaContext";
import { hoyISO } from "../services/fechas";

const vacio = { pacienteId: "", especialidad: "", medicoId: "", fecha: "", hora: "", motivo: "" };

function horaYaPaso(fecha, hora) {
  if (fecha !== hoyISO()) return false;
  const [h, m] = hora.split(":").map(Number);
  const ahora = new Date();
  return h * 60 + m <= ahora.getHours() * 60 + ahora.getMinutes();
}

function AppointmentForm({ medicoInicial, onGuardada, onCancelar }) {
  const { pacientes, medicos, especialidades, getMedico, getPaciente, horarioOcupado } = useAgenda();
  const [datos, setDatos] = useState({ ...vacio, especialidad: medicoInicial?.especialidad || "", medicoId: medicoInicial?.id || "" });
  const [errores, setErrores] = useState({});

  const medicosFiltrados = medicos.filter((m) => m.especialidad === datos.especialidad);
  const medicoSel = getMedico(datos.medicoId);

  const cambiar = (e) => {
    const { name, value } = e.target;
    const nuevos = { ...datos, [name]: value };
    if (name === "especialidad") { nuevos.medicoId = ""; nuevos.hora = ""; }
    if (name === "medicoId" || name === "fecha") nuevos.hora = "";
    setDatos(nuevos);
    setErrores({ ...errores, [name]: undefined });
  };

  const validar = () => {
    const e = {};
    if (!datos.pacienteId) e.pacienteId = "Selecciona un paciente.";
    else if (!getPaciente(datos.pacienteId)) e.pacienteId = "El paciente no está registrado.";
    if (!datos.especialidad) e.especialidad = "Selecciona una especialidad.";
    if (!datos.medicoId) e.medicoId = "Selecciona un médico.";
    else if (medicoSel?.especialidad !== datos.especialidad) e.medicoId = "El médico no pertenece a esa especialidad.";
    if (!datos.fecha) e.fecha = "Selecciona una fecha.";
    else if (datos.fecha < hoyISO()) e.fecha = "No se permiten fechas anteriores a hoy.";
    else if (new Date(datos.fecha + "T12:00").getDay() === 0) e.fecha = "No hay consultas en domingo.";
    if (!datos.hora) e.hora = "Selecciona un horario.";
    else if (horaYaPaso(datos.fecha, datos.hora)) e.hora = "Ese horario ya pasó.";
    else if (horarioOcupado(datos.medicoId, datos.fecha, datos.hora)) e.hora = "El médico ya tiene una cita en ese horario.";
    if (datos.motivo.trim().length < 5) e.motivo = "Describe el motivo (mínimo 5 caracteres).";
    return e;
  };

  const enviar = (ev) => {
    ev.preventDefault();
    const e = validar();
    setErrores(e);
    if (Object.keys(e).length === 0) {
      onGuardada({ pacienteId: datos.pacienteId, medicoId: datos.medicoId, fecha: datos.fecha, hora: datos.hora, motivo: datos.motivo.trim() });
    }
  };

  return (
    <form className="card form" onSubmit={enviar} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="pacienteId">1. Paciente</label>
          <select id="pacienteId" name="pacienteId" value={datos.pacienteId} onChange={cambiar} aria-invalid={!!errores.pacienteId}>
            <option value="">Selecciona un paciente registrado</option>
            {pacientes.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
          </select>
          {errores.pacienteId && <span className="error">{errores.pacienteId}</span>}
          <Link to="/pacientes" className="link-small">+ Registrar nuevo paciente</Link>
        </div>

        <div className="field">
          <label htmlFor="especialidad">2. Especialidad</label>
          <select id="especialidad" name="especialidad" value={datos.especialidad} onChange={cambiar} aria-invalid={!!errores.especialidad}>
            <option value="">Selecciona una especialidad</option>
            {especialidades.map((e) => <option key={e.id} value={e.id}>{e.nombre}</option>)}
          </select>
          {errores.especialidad && <span className="error">{errores.especialidad}</span>}
        </div>

        <div className="field">
          <label htmlFor="medicoId">3. Médico</label>
          <select id="medicoId" name="medicoId" value={datos.medicoId} onChange={cambiar} aria-invalid={!!errores.medicoId} disabled={!datos.especialidad}>
            <option value="">{datos.especialidad ? "Selecciona un médico" : "Primero elige una especialidad"}</option>
            {medicosFiltrados.map((m) => <option key={m.id} value={m.id}>{m.nombre}</option>)}
          </select>
          {errores.medicoId && <span className="error">{errores.medicoId}</span>}
          {medicoSel && <small className="muted">Atiende: {medicoSel.dias}</small>}
        </div>

        <div className="field">
          <label htmlFor="fecha">4. Fecha</label>
          <input id="fecha" type="date" name="fecha" min={hoyISO()} value={datos.fecha} onChange={cambiar} aria-invalid={!!errores.fecha} />
          {errores.fecha && <span className="error">{errores.fecha}</span>}
        </div>
      </div>

      <div className="field">
        <label>5. Hora disponible</label>
        {medicoSel && datos.fecha ? (
          <div className="horarios">
            {medicoSel.horarios.map((h) => {
              const ocupada = horarioOcupado(medicoSel.id, datos.fecha, h);
              const paso = horaYaPaso(datos.fecha, h);
              const bloqueada = ocupada || paso;
              return (
                <button
                  type="button"
                  key={h}
                  disabled={bloqueada}
                  className={`hora ${datos.hora === h ? "seleccionada" : ""} ${bloqueada ? "ocupada" : ""}`}
                  onClick={() => { setDatos({ ...datos, hora: h }); setErrores({ ...errores, hora: undefined }); }}
                  title={ocupada ? "Horario ocupado" : paso ? "Horario pasado" : "Disponible"}
                >
                  {h}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="muted">Elige un médico y una fecha para ver los horarios disponibles.</p>
        )}
        {errores.hora && <span className="error">{errores.hora}</span>}
      </div>

      <div className="field">
        <label htmlFor="motivo">6. Motivo de consulta</label>
        <textarea id="motivo" name="motivo" rows="3" placeholder="Ej. dolor de cabeza frecuente, chequeo anual..." value={datos.motivo} onChange={cambiar} aria-invalid={!!errores.motivo} />
        {errores.motivo && <span className="error">{errores.motivo}</span>}
      </div>

      <div className="form-acciones">
        <button type="button" className="btn btn-outline" onClick={onCancelar}>Cancelar</button>
        <button type="submit" className="btn btn-primary"><Save size={18} /> Guardar cita</button>
      </div>
    </form>
  );
}

export default AppointmentForm;
