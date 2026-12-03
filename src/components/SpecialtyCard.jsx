import EspIcono from "./EspIcono";

function SpecialtyCard({ especialidad, cantidad, activa, onClick }) {
  return (
    <button className={`card esp-card ${activa ? "activa" : ""}`} style={{ "--esp": especialidad.color }} onClick={onClick} aria-pressed={activa}>
      <span className="esp-icono"><EspIcono nombre={especialidad.icono} /></span>
      <span className="esp-nombre">{especialidad.nombre}</span>
      <span className="esp-desc">{especialidad.descripcion}</span>
      <span className="esp-cant">{cantidad} {cantidad === 1 ? "médico" : "médicos"}</span>
    </button>
  );
}

export default SpecialtyCard;
