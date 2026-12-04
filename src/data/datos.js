// Datos de ejemplo (ficticios) para la app MediCita
// Se cargan solo la primera vez, cuando LocalStorage todavía no tiene información.

export const equipo = {
  proyecto: "MediCita – Agenda Médica",
  nombre: "Pulso Digital",
  integrantes: ["Patricia Panduro Estrada", "Valeria Monserrat Pineda Jiménez"],
  materia: "Desarrollo de Aplicaciones Web en la Nube y Móviles",
  profesor: "Mtro. Zeus Cobián",
  calendario: "2026B",
};

export const especialidadesIniciales = [
  { id: "general", nombre: "Medicina general", icono: "Stethoscope", color: "#2563eb", descripcion: "Consultas de primer contacto, chequeos y enfermedades comunes." },
  { id: "cardiologia", nombre: "Cardiología", icono: "HeartPulse", color: "#ef4444", descripcion: "Diagnóstico y control de enfermedades del corazón." },
  { id: "dermatologia", nombre: "Dermatología", icono: "Sparkles", color: "#f59e0b", descripcion: "Cuidado de la piel, cabello y uñas." },
  { id: "pediatria", nombre: "Pediatría", icono: "Baby", color: "#0ea5e9", descripcion: "Atención médica para bebés, niños y adolescentes." },
  { id: "ginecologia", nombre: "Ginecología", icono: "Flower2", color: "#ec4899", descripcion: "Salud de la mujer y control prenatal." },
  { id: "oftalmologia", nombre: "Oftalmología", icono: "Eye", color: "#8b5cf6", descripcion: "Revisión de la vista y enfermedades de los ojos." },
  { id: "traumatologia", nombre: "Traumatología", icono: "Bone", color: "#64748b", descripcion: "Lesiones de huesos, músculos y articulaciones." },
  { id: "odontologia", nombre: "Odontología", icono: "Smile", color: "#10b981", descripcion: "Salud dental: limpiezas, resinas y revisiones." },
];

const manana = ["09:00", "10:00", "11:00", "12:00", "13:00"];
const tarde = ["16:00", "17:00", "18:00", "19:00"];

export const medicosIniciales = [
  { id: "m1", nombre: "Dra. Laura Méndez Ríos", especialidad: "general", dias: "Lunes a viernes", horarios: [...manana, ...tarde], consultorio: "101", telefono: "33 1000 0101", correo: "laura.mendez@medicita.mx", descripcion: "Médica general con 12 años de experiencia en atención integral para adultos y seguimiento de tratamientos." },
  { id: "m2", nombre: "Dr. Carlos Ruiz Domínguez", especialidad: "general", dias: "Lunes a sábado", horarios: tarde, consultorio: "102", telefono: "33 1000 0102", correo: "carlos.ruiz@medicita.mx", descripcion: "Consultas de primer contacto, certificados médicos y orientación preventiva." },
  { id: "m3", nombre: "Dr. Andrés Castillo Vega", especialidad: "cardiologia", dias: "Martes y jueves", horarios: ["10:00", "11:00", "12:00", "17:00", "18:00"], consultorio: "305", telefono: "33 1000 0305", correo: "andres.castillo@medicita.mx", descripcion: "Cardiólogo especialista en hipertensión, arritmias y prevención de enfermedades cardiovasculares." },
  { id: "m4", nombre: "Dra. Mariana Ortiz Luna", especialidad: "dermatologia", dias: "Lunes a jueves", horarios: manana, consultorio: "210", telefono: "33 1000 0210", correo: "mariana.ortiz@medicita.mx", descripcion: "Tratamiento de acné, alergias en la piel, manchas y revisión de lunares." },
  { id: "m5", nombre: "Dra. Sofía Navarro Gil", especialidad: "pediatria", dias: "Lunes a sábado", horarios: [...manana, ...tarde], consultorio: "201", telefono: "33 1000 0201", correo: "sofia.navarro@medicita.mx", descripcion: "Control del niño sano, vacunación y atención de enfermedades infantiles." },
  { id: "m6", nombre: "Dr. Emilio Vargas Peña", especialidad: "pediatria", dias: "Miércoles a sábado", horarios: tarde, consultorio: "202", telefono: "33 1000 0202", correo: "emilio.vargas@medicita.mx", descripcion: "Atención pediátrica general y seguimiento del crecimiento y desarrollo." },
  { id: "m7", nombre: "Dra. Paola Herrera Soto", especialidad: "ginecologia", dias: "Lunes a viernes", horarios: [...manana, ...tarde], consultorio: "220", telefono: "33 1000 0220", correo: "paola.herrera@medicita.mx", descripcion: "Consultas ginecológicas, control prenatal y estudios preventivos." },
  { id: "m8", nombre: "Dr. Ricardo Flores Ibarra", especialidad: "oftalmologia", dias: "Lunes, miércoles y viernes", horarios: manana, consultorio: "330", telefono: "33 1000 0330", correo: "ricardo.flores@medicita.mx", descripcion: "Examen de la vista, graduación de lentes y detección de glaucoma." },
  { id: "m9", nombre: "Dra. Fernanda Aguilar Cruz", especialidad: "traumatologia", dias: "Martes a sábado", horarios: [...manana, ...tarde], consultorio: "340", telefono: "33 1000 0340", correo: "fernanda.aguilar@medicita.mx", descripcion: "Atención de esguinces, fracturas, dolor de rodilla y lesiones deportivas." },
  { id: "m10", nombre: "Dr. Jorge Salinas Mora", especialidad: "odontologia", dias: "Lunes a sábado", horarios: [...manana, ...tarde], consultorio: "110", telefono: "33 1000 0110", correo: "jorge.salinas@medicita.mx", descripcion: "Limpiezas dentales, resinas, extracciones y revisión general." },
  { id: "m11", nombre: "Dr. Miguel Ángel Ramos Ortega", especialidad: "traumatologia", dias: "Lunes a viernes", horarios: tarde, consultorio: "341", telefono: "33 1000 0341", correo: "miguel.ramos@medicita.mx", descripcion: "Rehabilitación de lesiones, dolor de espalda y seguimiento de fracturas."},
];

export const pacientesIniciales = [
  { id: "p1", nombre: "Ana García López", sexo: "Femenino", fechaNacimiento: "1998-04-12", telefono: "3311223344", correo: "ana.garcia@correo.com", direccion: "Av. Revolución 1500, Guadalajara" },
  { id: "p2", nombre: "Luis Torres Ramírez", sexo: "Masculino", fechaNacimiento: "1981-09-03", telefono: "3322334455", correo: "luis.torres@correo.com", direccion: "Calle Morelos 230, Zapopan" },
  { id: "p3", nombre: "María Fernanda Ruiz", sexo: "Femenino", fechaNacimiento: "2018-01-25", telefono: "3333445566", correo: "familia.ruiz@correo.com", direccion: "Av. Patria 890, Zapopan" },
  { id: "p4", nombre: "José Martínez Herrera", sexo: "Masculino", fechaNacimiento: "1965-11-17", telefono: "3344556677", correo: "jose.martinez@correo.com", direccion: "Calle Juárez 45, Tlaquepaque" },
  { id: "p5", nombre: "Daniela Sánchez Ortiz", sexo: "Femenino", fechaNacimiento: "2002-06-30", telefono: "3355667788", correo: "daniela.sanchez@correo.com", direccion: "Av. López Mateos 2100, Guadalajara" },
];

// Fechas relativas a hoy (sin domingos) para que siempre haya citas próximas y pasadas
function diaRelativo(dias) {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  if (d.getDay() === 0) d.setDate(d.getDate() + (dias >= 0 ? 1 : -1));
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

export function crearCitasIniciales() {
  const ahora = new Date().toISOString();
  return [
    { id: "c1", pacienteId: "p1", medicoId: "m1", fecha: diaRelativo(1), hora: "10:00", motivo: "Chequeo general anual", estado: "programada", creada: ahora },
    { id: "c2", pacienteId: "p2", medicoId: "m3", fecha: diaRelativo(2), hora: "11:00", motivo: "Control de presión arterial", estado: "programada", creada: ahora },
    { id: "c3", pacienteId: "p3", medicoId: "m5", fecha: diaRelativo(6), hora: "16:00", motivo: "Vacuna y revisión de crecimiento", estado: "programada", creada: ahora },
    { id: "c4", pacienteId: "p4", medicoId: "m8", fecha: diaRelativo(-8), hora: "09:00", motivo: "Revisión de la vista", estado: "programada", creada: ahora },
    { id: "c5", pacienteId: "p5", medicoId: "m10", fecha: diaRelativo(-3), hora: "12:00", motivo: "Limpieza dental", estado: "cancelada", creada: ahora, cancelada: ahora },
  ];
}
