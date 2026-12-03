import { useState } from "react";
import { Link } from "react-router-dom";
import AppointmentCard from "../components/AppointmentCard";
import AppointmentDetail from "../components/AppointmentDetail";
import ConfirmModal from "../components/ConfirmModal";
import SearchBar from "../components/SearchBar";
import FilterButtons from "../components/FilterButtons";
import { useAgenda } from "../context/AgendaContext";
import { useToast } from "../context/ToastContext";
import { estadoCita, ordenarPorFecha, formatoFecha } from "../services/fechas";

const quitarAcentos = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function MisCitas() {
  const { citas, cancelarCita, getMedico, getPaciente } = useAgenda();
  const toast = useToast();
  const [filtro, setFiltro] = useState("todas");
  const [busqueda, setBusqueda] = useState("");
  const [detalle, setDetalle] = useState(null);
  const [aCancelar, setACancelar] = useState(null);

  const contar = (id) => (id === "todas" ? citas.length : citas.filter((c) => estadoCita(c) === id).length);
  const opciones = [
    { id: "todas", texto: "Todas", cantidad: contar("todas") },
    { id: "proxima", texto: "Próximas", cantidad: contar("proxima") },
    { id: "pasada", texto: "Pasadas", cantidad: contar("pasada") },
    { id: "cancelada", texto: "Canceladas", cantidad: contar("cancelada") },
  ];

  const lista = ordenarPorFecha(
    citas.filter((c) => {
      const texto = quitarAcentos((getPaciente(c.pacienteId)?.nombre || "") + " " + (getMedico(c.medicoId)?.nombre || ""));
      return (filtro === "todas" || estadoCita(c) === filtro) && texto.includes(quitarAcentos(busqueda));
    }),
    filtro !== "proxima"
  );

  const confirmarCancelacion = () => {
    cancelarCita(aCancelar.id);
    toast("La cita se canceló y se conserva en el historial.");
    setACancelar(null);
  };

  return (
    <div>
      <div className="page-head">
        <h1>Mis citas</h1>
        <p>Consulta el historial, busca por paciente o médico y cancela las citas próximas.</p>
      </div>

      <SearchBar valor={busqueda} onCambio={setBusqueda} placeholder="Buscar por paciente o médico..." />
      <FilterButtons opciones={opciones} activo={filtro} onCambio={setFiltro} />

      {lista.length === 0 ? (
        <div className="card empty">
          <p>No hay citas que coincidan.</p>
          <Link to="/agendar" className="btn btn-primary btn-sm">Agendar cita</Link>
        </div>
      ) : (
        <div className="citas-grid">
          {lista.map((c) => <AppointmentCard key={c.id} cita={c} onDetalle={setDetalle} onCancelar={setACancelar} />)}
        </div>
      )}

      <AppointmentDetail cita={detalle} onCerrar={() => setDetalle(null)} />
      <ConfirmModal
        abierto={!!aCancelar}
        titulo="¿Cancelar esta cita?"
        mensaje={aCancelar && `${aCancelar.motivo} · ${getPaciente(aCancelar.pacienteId)?.nombre} con ${getMedico(aCancelar.medicoId)?.nombre} el ${formatoFecha(aCancelar.fecha)} a las ${aCancelar.hora} hrs.`}
        textoConfirmar="Sí, cancelar cita"
        onConfirmar={confirmarCancelacion}
        onCancelar={() => setACancelar(null)}
      />
    </div>
  );
}

export default MisCitas;
