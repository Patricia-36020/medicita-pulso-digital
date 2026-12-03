// Utilidades de fechas y estados de citas

export function hoyISO() {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

export function fechaHora(cita) {
  const [a, m, d] = cita.fecha.split("-").map(Number);
  const [h, min] = cita.hora.split(":").map(Number);
  return new Date(a, m - 1, d, h, min);
}

// Estado que se muestra: proxima, pasada o cancelada
export function estadoCita(cita) {
  if (cita.estado === "cancelada") return "cancelada";
  return fechaHora(cita) > new Date() ? "proxima" : "pasada";
}

export function ordenarPorFecha(citas, desc = false) {
  return [...citas].sort((a, b) => (desc ? fechaHora(b) - fechaHora(a) : fechaHora(a) - fechaHora(b)));
}

export function formatoFecha(iso) {
  const [a, m, d] = iso.split("-").map(Number);
  const texto = new Date(a, m - 1, d).toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function tiempoRestante(cita) {
  const ms = fechaHora(cita) - new Date();
  if (ms <= 0) return "Ya pasó";
  const horas = Math.floor(ms / 3600000);
  if (horas < 1) return `Faltan ${Math.max(1, Math.floor(ms / 60000))} minutos`;
  if (horas < 24) return `Faltan ${horas} ${horas === 1 ? "hora" : "horas"}`;
  const dias = Math.floor(horas / 24);
  const resto = horas % 24;
  return `Faltan ${dias} ${dias === 1 ? "día" : "días"}${resto ? ` y ${resto} h` : ""}`;
}

export function calcularEdad(fechaNacimiento) {
  const [a, m, d] = fechaNacimiento.split("-").map(Number);
  const hoy = new Date();
  let edad = hoy.getFullYear() - a;
  if (hoy.getMonth() + 1 < m || (hoy.getMonth() + 1 === m && hoy.getDate() < d)) edad--;
  return edad;
}
