import { useState } from "react";
import SpecialtyCard from "../components/SpecialtyCard";
import DoctorCard from "../components/DoctorCard";
import SearchBar from "../components/SearchBar";
import FilterButtons from "../components/FilterButtons";
import { useAgenda } from "../context/AgendaContext";

const quitarAcentos = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function Especialidades() {
  const { especialidades, medicos, getEspecialidad } = useAgenda();
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("todas");

  const resultado = medicos.filter((m) => {
    const texto = quitarAcentos(m.nombre + " " + getEspecialidad(m.especialidad).nombre);
    return (filtro === "todas" || m.especialidad === filtro) && texto.includes(quitarAcentos(busqueda));
  });

  const opciones = [{ id: "todas", texto: "Todas" }, ...especialidades.map((e) => ({ id: e.id, texto: e.nombre, color: e.color }))];

  return (
    <div>
      <div className="page-head">
        <h1>Especialidades y médicos</h1>
        <p>Elige una especialidad o busca a un médico por su nombre o especialidad.</p>
      </div>

      <div className="esp-grid">
        {especialidades.map((e) => (
          <SpecialtyCard
            key={e.id}
            especialidad={e}
            cantidad={medicos.filter((m) => m.especialidad === e.id).length}
            activa={filtro === e.id}
            onClick={() => setFiltro(filtro === e.id ? "todas" : e.id)}
          />
        ))}
      </div>

      <h2 className="section-title">Médicos disponibles ({resultado.length})</h2>
      <SearchBar valor={busqueda} onCambio={setBusqueda} placeholder="Buscar por nombre o especialidad..." />
      <FilterButtons opciones={opciones} activo={filtro} onCambio={setFiltro} />

      {resultado.length === 0 ? (
        <div className="card empty"><p>No se encontraron médicos con esos criterios.</p></div>
      ) : (
        <div className="doctor-grid">
          {resultado.map((m) => <DoctorCard key={m.id} medico={m} />)}
        </div>
      )}
    </div>
  );
}

export default Especialidades;
