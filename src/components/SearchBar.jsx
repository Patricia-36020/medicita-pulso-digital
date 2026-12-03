import { Search, X } from "lucide-react";

function SearchBar({ valor, onCambio, placeholder }) {
  return (
    <div className="search">
      <Search size={18} />
      <input type="search" value={valor} onChange={(e) => onCambio(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
      {valor && (
        <button type="button" onClick={() => onCambio("")} aria-label="Limpiar búsqueda"><X size={16} /></button>
      )}
    </div>
  );
}

export default SearchBar;
