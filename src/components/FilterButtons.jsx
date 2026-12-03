// Botones de filtro reutilizables (pestañas)
function FilterButtons({ opciones, activo, onCambio }) {
  return (
    <div className="tabs" role="tablist">
      {opciones.map((o) => (
        <button
          key={o.id}
          role="tab"
          aria-selected={activo === o.id}
          className={`tab ${activo === o.id ? "activo" : ""}`}
          style={o.color ? { "--tab": o.color } : undefined}
          onClick={() => onCambio(o.id)}
        >
          {o.icono}
          {o.texto}
          {o.cantidad !== undefined && <span className="tab-count">{o.cantidad}</span>}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
