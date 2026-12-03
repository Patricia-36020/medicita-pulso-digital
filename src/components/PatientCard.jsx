import { Phone, Mail, MapPin, Cake, Pencil, Trash2 } from "lucide-react";
import Avatar from "./Avatar";
import { calcularEdad } from "../services/fechas";

function PatientCard({ paciente, totalCitas, onEditar, onEliminar }) {
  const edad = paciente.edad ?? calcularEdad(paciente.fechaNacimiento);
  return (
    <article className="card paciente">
      <div className="paciente-top">
        <Avatar nombre={paciente.nombre} color={paciente.sexo === "Femenino" ? "#ec4899" : "#2563eb"} size="sm" />
        <div className="paciente-nombre">
          <h3>{paciente.nombre}</h3>
          <p className="muted">{edad} años · {paciente.sexo} · {totalCitas} {totalCitas === 1 ? "cita" : "citas"}</p>
        </div>
        <div className="paciente-btns">
          <button className="icon-btn editar" onClick={() => onEditar(paciente)} aria-label={`Editar a ${paciente.nombre}`}><Pencil size={16} /></button>
          <button className="icon-btn borrar" onClick={() => onEliminar(paciente)} aria-label={`Eliminar a ${paciente.nombre}`}><Trash2 size={16} /></button>
        </div>
      </div>
      <ul className="paciente-datos">
        <li><Phone size={15} /> {paciente.telefono}</li>
        <li><Mail size={15} /> {paciente.correo}</li>
        <li><Cake size={15} /> {paciente.fechaNacimiento.split("-").reverse().join("/")}</li>
        <li><MapPin size={15} /> {paciente.direccion}</li>
      </ul>
    </article>
  );
}

export default PatientCard;
