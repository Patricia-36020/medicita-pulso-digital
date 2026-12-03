import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

// Modal de confirmación reutilizable
function ConfirmModal({ abierto, titulo, mensaje, textoConfirmar = "Confirmar", peligro = true, onConfirmar, onCancelar, children }) {
  useEffect(() => {
    if (!abierto) return;
    const esc = (e) => e.key === "Escape" && onCancelar();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [abierto, onCancelar]);

  if (!abierto) return null;

  return (
    <div className="modal-fondo" onClick={onCancelar}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" onClick={(e) => e.stopPropagation()}>
        {peligro && <div className="modal-icono"><AlertTriangle size={26} /></div>}
        <h2 id="modal-titulo">{titulo}</h2>
        {mensaje && <p>{mensaje}</p>}
        {children}
        <div className="modal-acciones">
          <button className="btn btn-outline" onClick={onCancelar}>Volver</button>
          {onConfirmar && (
            <button className={`btn ${peligro ? "btn-danger-solid" : "btn-primary"}`} onClick={onConfirmar}>{textoConfirmar}</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
