// Avatar ficticio con las iniciales del nombre
function Avatar({ nombre, color = "#2563eb", size = "md" }) {
  const palabras = nombre.replace(/^(Dra?\.)\s+/, "").split(" ");
  const iniciales = (palabras[0][0] + (palabras[1]?.[0] || "")).toUpperCase();
  return (
    <span className={`avatar avatar-${size}`} style={{ background: color }} aria-hidden="true">
      {iniciales}
    </span>
  );
}

export default Avatar;
