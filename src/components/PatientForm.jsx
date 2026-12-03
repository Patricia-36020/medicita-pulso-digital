import { useEffect, useState } from "react";
import { UserPlus, Save } from "lucide-react";
import { hoyISO, calcularEdad } from "../services/fechas";

const vacio = { nombre: "", edad: "", sexo: "", telefono: "", correo: "", fechaNacimiento: "", direccion: "" };

function validar(d) {
  const e = {};
  if (d.nombre.trim().split(" ").filter(Boolean).length < 2) e.nombre = "Escribe nombre y apellido.";
  const edad = Number(d.edad);
  if (d.edad === "" || !Number.isInteger(edad) || edad < 0 || edad > 120) e.edad = "Edad válida de 0 a 120.";
  if (!d.sexo) e.sexo = "Selecciona una opción.";
  if (!/^\d{10}$/.test(d.telefono)) e.telefono = "Debe tener 10 dígitos, sin espacios.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo)) e.correo = "Escribe un correo válido.";
  if (!d.fechaNacimiento) e.fechaNacimiento = "Selecciona la fecha de nacimiento.";
  else if (d.fechaNacimiento > hoyISO()) e.fechaNacimiento = "La fecha no puede ser futura.";
  else if (!e.edad && Math.abs(calcularEdad(d.fechaNacimiento) - edad) > 1) e.edad = "La edad no coincide con la fecha de nacimiento.";
  if (d.direccion.trim().length < 5) e.direccion = "Escribe la dirección.";
  return e;
}

function PatientForm({ pacienteEditar, onGuardar, onCancelarEdicion }) {
  const [datos, setDatos] = useState(vacio);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (pacienteEditar) {
      setDatos({ ...vacio, ...pacienteEditar, edad: String(pacienteEditar.edad ?? calcularEdad(pacienteEditar.fechaNacimiento)) });
    } else {
      setDatos(vacio);
    }
    setErrores({});
  }, [pacienteEditar]);

  const cambiar = (e) => {
    const { name, value } = e.target;
    const nuevos = { ...datos, [name]: value };
    if (name === "fechaNacimiento" && value && value <= hoyISO()) nuevos.edad = String(calcularEdad(value));
    setDatos(nuevos);
    setErrores({ ...errores, [name]: undefined });
  };

  const enviar = (ev) => {
    ev.preventDefault();
    const e = validar(datos);
    setErrores(e);
    if (Object.keys(e).length === 0) {
      const { id, ...resto } = datos;
      onGuardar({ ...resto, nombre: datos.nombre.trim(), direccion: datos.direccion.trim(), edad: Number(datos.edad) });
      if (!pacienteEditar) setDatos(vacio);
    }
  };

  const campo = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} value={datos[name]} onChange={cambiar} aria-invalid={!!errores[name]} {...props} />
      {errores[name] && <span className="error">{errores[name]}</span>}
    </div>
  );

  return (
    <form className="card form" onSubmit={enviar} noValidate>
      <h2 className="section-title">
        {pacienteEditar ? <><Save size={20} /> Editar paciente</> : <><UserPlus size={20} /> Nuevo paciente</>}
      </h2>
      {campo("nombre", "Nombre completo", { placeholder: "Nombre y apellidos" })}
      <div className="form-grid">
        {campo("fechaNacimiento", "Fecha de nacimiento", { type: "date", max: hoyISO() })}
        {campo("edad", "Edad", { type: "number", min: 0, max: 120 })}
      </div>
      <div className="field">
        <label htmlFor="sexo">Sexo</label>
        <select id="sexo" name="sexo" value={datos.sexo} onChange={cambiar} aria-invalid={!!errores.sexo}>
          <option value="">Selecciona</option>
          <option>Femenino</option>
          <option>Masculino</option>
          <option>Otro</option>
        </select>
        {errores.sexo && <span className="error">{errores.sexo}</span>}
      </div>
      <div className="form-grid">
        {campo("telefono", "Teléfono", { type: "tel", placeholder: "10 dígitos", inputMode: "numeric" })}
        {campo("correo", "Correo electrónico", { type: "email", placeholder: "correo@ejemplo.com" })}
      </div>
      {campo("direccion", "Dirección", { placeholder: "Calle, número y colonia" })}
      <div className="form-acciones">
        {pacienteEditar && <button type="button" className="btn btn-outline" onClick={onCancelarEdicion}>Cancelar</button>}
        <button type="submit" className="btn btn-primary">
          {pacienteEditar ? <><Save size={18} /> Guardar cambios</> : <><UserPlus size={18} /> Registrar paciente</>}
        </button>
      </div>
    </form>
  );
}

export default PatientForm;
