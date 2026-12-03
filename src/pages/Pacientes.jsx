import { useState } from "react";
import PatientForm from "../components/PatientForm";
import PatientCard from "../components/PatientCard";
import SearchBar from "../components/SearchBar";
import ConfirmModal from "../components/ConfirmModal";
import { useAgenda } from "../context/AgendaContext";
import { useToast } from "../context/ToastContext";
import { estadoCita } from "../services/fechas";

const quitarAcentos = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function Pacientes() {
  const { pacientes, citas, agregarPaciente, editarPaciente, eliminarPaciente, cancelarCitasDePaciente } = useAgenda();
  const toast = useToast();
  const [busqueda, setBusqueda] = useState("");
  const [editando, setEditando] = useState(null);
  const [aEliminar, setAEliminar] = useState(null);

  const lista = pacientes.filter((p) => quitarAcentos(p.nombre).includes(quitarAcentos(busqueda)));
  const citasProximas = (id) => citas.filter((c) => c.pacienteId === id && estadoCita(c) === "proxima").length;

  const guardar = (datos) => {
    if (editando) {
      editarPaciente(editando.id, datos);
      toast(`Se actualizaron los datos de ${datos.nombre}.`);
      setEditando(null);
    } else {
      agregarPaciente(datos);
      toast(`Paciente ${datos.nombre} registrado correctamente.`);
    }
  };

  const confirmarEliminar = (cancelarCitas) => {
    if (cancelarCitas) cancelarCitasDePaciente(aEliminar.id);
    eliminarPaciente(aEliminar.id);
    if (editando?.id === aEliminar.id) setEditando(null);
    toast(`Se eliminó a ${aEliminar.nombre}${cancelarCitas ? " y se cancelaron sus citas próximas" : ""}.`);
    setAEliminar(null);
  };

  const proximasDelEliminar = aEliminar ? citasProximas(aEliminar.id) : 0;

  return (
    <div>
      <div className="page-head">
        <h1>Pacientes</h1>
        <p>Registra, busca, edita o elimina pacientes.</p>
      </div>

      <div className="grid-2 pacientes-layout">
        <PatientForm pacienteEditar={editando} onGuardar={guardar} onCancelarEdicion={() => setEditando(null)} />

        <section>
          <h2 className="section-title sin-margen">Pacientes registrados ({pacientes.length})</h2>
          <SearchBar valor={busqueda} onCambio={setBusqueda} placeholder="Buscar paciente por nombre..." />
          {lista.length === 0 ? (
            <div className="card empty"><p>No se encontraron pacientes.</p></div>
          ) : (
            <div className="pacientes-lista">
              {lista.map((p) => (
                <PatientCard
                  key={p.id}
                  paciente={p}
                  totalCitas={citas.filter((c) => c.pacienteId === p.id).length}
                  onEditar={(pac) => { setEditando(pac); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  onEliminar={setAEliminar}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <ConfirmModal
        abierto={!!aEliminar}
        titulo={`¿Eliminar a ${aEliminar?.nombre}?`}
        mensaje={
          proximasDelEliminar > 0
            ? `Atención: este paciente tiene ${proximasDelEliminar} ${proximasDelEliminar === 1 ? "cita próxima" : "citas próximas"}. Para eliminarlo primero se cancelarán esas citas (quedarán en el historial).`
            : "Esta acción no se puede deshacer."
        }
        textoConfirmar={proximasDelEliminar > 0 ? "Cancelar citas y eliminar" : "Sí, eliminar"}
        onConfirmar={() => confirmarEliminar(proximasDelEliminar > 0)}
        onCancelar={() => setAEliminar(null)}
      />
    </div>
  );
}

export default Pacientes;
