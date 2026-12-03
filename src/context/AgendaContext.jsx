import { createContext, useContext, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { borrarTodo, guardar } from "../services/storage";
import { estadoCita } from "../services/fechas";
import { especialidadesIniciales, medicosIniciales, pacientesIniciales, crearCitasIniciales } from "../data/datos";

const AgendaContext = createContext();

export function AgendaProvider({ children }) {
  // Catálogo de especialidades y médicos: se toma del archivo de datos y se respalda en LocalStorage
  const especialidades = especialidadesIniciales;
  const medicos = medicosIniciales;
  useEffect(() => {
    guardar("especialidades", especialidades);
    guardar("medicos", medicos);
  }, [especialidades, medicos]);
  const [pacientes, setPacientes] = useLocalStorage("pacientes", pacientesIniciales);
  const [citas, setCitas] = useLocalStorage("citas", crearCitasIniciales);

  // Pacientes
  const agregarPaciente = (datos) => {
    const nuevo = { ...datos, id: "p" + Date.now() };
    setPacientes((lista) => [...lista, nuevo]);
    return nuevo;
  };
  const editarPaciente = (id, datos) => setPacientes((lista) => lista.map((p) => (p.id === id ? { ...p, ...datos } : p)));
  const eliminarPaciente = (id) => setPacientes((lista) => lista.filter((p) => p.id !== id));

  // Citas
  const agendarCita = (datos) => {
    const nueva = { ...datos, id: "c" + Date.now(), estado: "programada", creada: new Date().toISOString() };
    setCitas((lista) => [...lista, nueva]);
    return nueva;
  };
  const cancelarCita = (id) =>
    setCitas((lista) => lista.map((c) => (c.id === id ? { ...c, estado: "cancelada", cancelada: new Date().toISOString() } : c)));
  const cancelarCitasDePaciente = (pacienteId) =>
    setCitas((lista) =>
      lista.map((c) => (c.pacienteId === pacienteId && estadoCita(c) === "proxima" ? { ...c, estado: "cancelada", cancelada: new Date().toISOString() } : c))
    );
  const horarioOcupado = (medicoId, fecha, hora) =>
    citas.some((c) => c.medicoId === medicoId && c.fecha === fecha && c.hora === hora && c.estado !== "cancelada");

  const restablecerDatos = () => {
    borrarTodo();
    window.location.reload();
  };

  const getMedico = (id) => medicos.find((m) => m.id === id);
  const getPaciente = (id) => pacientes.find((p) => p.id === id);
  const getEspecialidad = (id) => especialidades.find((e) => e.id === id);

  return (
    <AgendaContext.Provider
      value={{
        especialidades, medicos, pacientes, citas,
        agregarPaciente, editarPaciente, eliminarPaciente,
        agendarCita, cancelarCita, cancelarCitasDePaciente, horarioOcupado, restablecerDatos,
        getMedico, getPaciente, getEspecialidad,
      }}
    >
      {children}
    </AgendaContext.Provider>
  );
}

export const useAgenda = () => useContext(AgendaContext);
