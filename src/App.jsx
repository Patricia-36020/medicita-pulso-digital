import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Inicio from "./pages/Inicio";
import Especialidades from "./pages/Especialidades";
import DetalleMedico from "./pages/DetalleMedico";
import AgendarCita from "./pages/AgendarCita";
import MisCitas from "./pages/MisCitas";
import Pacientes from "./pages/Pacientes";
import Recordatorios from "./pages/Recordatorios";
import NoEncontrada from "./pages/NoEncontrada";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/medicos" element={<Especialidades />} />
        <Route path="/medicos/:id" element={<DetalleMedico />} />
        <Route path="/agendar" element={<AgendarCita />} />
        <Route path="/citas" element={<MisCitas />} />
        <Route path="/pacientes" element={<Pacientes />} />
        <Route path="/recordatorios" element={<Recordatorios />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}

export default App;
