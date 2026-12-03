// Funciones de almacenamiento en LocalStorage (separadas de los componentes visuales)

const PREFIJO = "medicita-";

export function leer(clave, valorInicial) {
  try {
    const dato = localStorage.getItem(PREFIJO + clave);
    return dato ? JSON.parse(dato) : valorInicial;
  } catch {
    return valorInicial;
  }
}

export function guardar(clave, valor) {
  try {
    localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
  } catch {
    // Si el navegador no permite guardar, la app sigue funcionando en memoria
  }
}

export function borrarTodo() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIJO))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    /* sin almacenamiento */
  }
}
