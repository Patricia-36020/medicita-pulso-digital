# 🩺 MediCita – Agenda Médica

Proyecto final de la materia **Desarrollo de Aplicaciones Web en la Nube y Móviles**
**Equipo:** Pulso Digital · **Profesor:** Mtro. Zeus Cobián · **Calendario:** 2026B · CUCEI, Universidad de Guadalajara

- **Aplicación desplegada (Vercel):** https://medicita-pulso-digital.vercel.app
- **Repositorio:** https://github.com/Patricia-36020/medicita-pulso-digital

---

## 📌 Descripción general
**MediCita** es una aplicación web para administrar citas médicas. Permite consultar especialidades y médicos, registrar pacientes, agendar citas con validaciones, revisar el historial de citas, cancelar citas próximas y ver recordatorios de las consultas que se acercan. Todo se guarda en el navegador con LocalStorage, por lo que la información se conserva aunque se cierre o actualice la página.

## ❓ Problema que resuelve
Muchas personas y consultorios pequeños todavía organizan sus citas en papel, por mensajes o de memoria. Esto provoca citas olvidadas, horarios empalmados con el mismo médico y poca claridad sobre qué consultas ya se realizaron o se cancelaron. MediCita concentra todo en un solo lugar: quién tiene cita, con qué médico, cuándo y cuánto tiempo falta.

## 👥 Integrantes y roles
| Integrante | Rol | Responsabilidades |
|---|---|---|
| Patricia Panduro Estrada | Líder técnica y desarrollo | Creación del repositorio, generación del prompt con IA, desarrollo de las pantallas, lógica de citas y pacientes, despliegue en Vercel, README y PDF. |
| Valeria Monserrat Pineda Jiménez | Datos, documentación y evidencias | Ampliación de los datos de ejemplo, documentación en el README, video de evidencia y revisión del funcionamiento. |

## 🛠️ Tecnologías utilizadas
- **React 19** – interfaz basada en componentes
- **Vite** – entorno de desarrollo y compilación
- **React Router DOM** – navegación entre pantallas sin recargar
- **Lucide React** – iconos
- **CSS3** – diseño responsivo con Grid, Flexbox y media queries
- **LocalStorage** – persistencia de datos en el navegador
- **GitHub** – control de versiones y trabajo colaborativo
- **Vercel** – despliegue en la nube

## 🤖 Uso de Inteligencia Artificial
Herramienta utilizada: **ChatGPT**.

1. **Prompt inicial:** le pedimos a ChatGPT que generara un prompt detallado para una agenda médica llamada MediCita, indicando las pantallas (dashboard, especialidades y médicos, detalle del médico, agendar cita, mis citas, pacientes y recordatorios), el uso de React + Vite + React Router, LocalStorage, colores de salud, diseño responsivo y un pie de página con los datos del equipo.
2. **Prompt generado por ChatGPT:** devolvió un prompt completo con 12 secciones: tecnologías, paleta de colores (#2563EB, #10B981, etc.), menú lateral, requisitos de cada pantalla, validaciones (no fechas pasadas, no empalmar horarios del mismo médico, no cancelar citas pasadas), datos de ejemplo (8 especialidades, 10 médicos, 5 pacientes y 5 citas), componentes reutilizables, persistencia y configuración para Vercel.
3. **Iteración 1 (v1):** primera versión con 7 pantallas y menú superior.
4. **Iteración 2 (v2):** se compararon los requisitos del prompt contra la v1 y se agregó lo que faltaba: menú lateral, 8 especialidades y 10 médicos, búsqueda en "Mis citas", edición de pacientes, ventanas de confirmación, notificaciones, actividad reciente y tiempo restante en recordatorios.
5. **Revisión del equipo:** probamos cada flujo (agendar, cancelar, editar y eliminar pacientes) en laptop y celular y corregimos detalles visuales y de fechas.

## ✨ Funcionalidades principales
- **Inicio (dashboard):** bienvenida, próxima cita con tiempo restante, contadores (citas próximas, pacientes, médicos, citas programadas) y actividad reciente.
- **Especialidades y médicos:** 8 especialidades en tarjetas y 10 médicos con búsqueda por nombre o especialidad y filtros.
- **Detalle del médico:** descripción, días y horarios de atención, consultorio, contacto ficticio y botón para agendar con ese médico.
- **Agendar cita:** formulario con 6 campos obligatorios y validaciones: paciente registrado, médico de la especialidad elegida, sin fechas pasadas ni domingos, sin horarios pasados y sin empalmar citas del mismo médico.
- **Mis citas:** historial con pestañas (todas, próximas, pasadas, canceladas), búsqueda por paciente o médico, detalle de cada cita y cancelación con confirmación. Las canceladas se conservan en el historial.
- **Pacientes:** registro con validaciones (nombre, edad, sexo, teléfono de 10 dígitos, correo, fecha de nacimiento y dirección), búsqueda, edición y eliminación con advertencia si tiene citas próximas.
- **Recordatorios:** citas próximas ordenadas por fecha y agrupadas en *próximas 24 horas*, *próximos 3 días* y *más adelante*, con el tiempo restante.
- **Notificaciones** de éxito y **ventanas de confirmación** antes de acciones importantes.
- **Diseño responsivo** con menú lateral en computadora y menú desplegable en celular.

## 📁 Estructura del proyecto
```
medicita/
├── public/favicon.svg
├── docs/capturas/            # capturas de pantalla para este README
├── src/
│   ├── components/           # componentes reutilizables
│   │   ├── Sidebar.jsx, Navbar.jsx, Footer.jsx, Logo.jsx
│   │   ├── DashboardCard.jsx, SpecialtyCard.jsx, DoctorCard.jsx
│   │   ├── AppointmentCard.jsx, AppointmentDetail.jsx, AppointmentForm.jsx
│   │   ├── PatientCard.jsx, PatientForm.jsx
│   │   ├── SearchBar.jsx, FilterButtons.jsx, StatusBadge.jsx
│   │   ├── ConfirmModal.jsx, Avatar.jsx, EspIcono.jsx
│   ├── context/
│   │   ├── AgendaContext.jsx # estado global: pacientes, citas, médicos
│   │   └── ToastContext.jsx  # mensajes de notificación
│   ├── data/datos.js         # datos de ejemplo y datos del equipo
│   ├── hooks/useLocalStorage.js
│   ├── layouts/MainLayout.jsx
│   ├── pages/                # una pantalla por archivo
│   │   ├── Inicio.jsx, Especialidades.jsx, DetalleMedico.jsx
│   │   ├── AgendarCita.jsx, MisCitas.jsx, Pacientes.jsx
│   │   ├── Recordatorios.jsx, NoEncontrada.jsx
│   ├── services/
│   │   ├── storage.js        # funciones de LocalStorage
│   │   └── fechas.js         # fechas, estados y tiempo restante
│   ├── styles/global.css
│   ├── App.jsx               # rutas
│   └── main.jsx
├── vercel.json               # redirecciones para React Router
└── package.json
```

## ▶️ Instalación y ejecución
Requisitos: Node.js 18 o superior.

```bash
git clone https://github.com/Patricia-36020/medicita-pulso-digital.git
cd medicita-pulso-digital
npm install
npm run dev
```
Abrir http://localhost:5173 en el navegador.

Para generar la versión de producción:
```bash
npm run build
```

**Despliegue en Vercel:** importar el repositorio desde GitHub; Vercel detecta Vite automáticamente (`npm run build`, carpeta `dist`). El archivo `vercel.json` evita errores 404 al recargar rutas como `/citas`.

## 🖼️ Capturas
| Inicio | Especialidades y médicos |
|---|---|
| ![Inicio](docs/capturas/01-inicio.jpg) | ![Especialidades](docs/capturas/02-especialidades.jpg) |
| **Detalle del médico** | **Agendar cita** |
| ![Detalle](docs/capturas/03-detalle-medico.jpg) | ![Agendar](docs/capturas/04-agendar-cita.jpg) |
| **Mis citas** | **Pacientes** |
| ![Mis citas](docs/capturas/05-mis-citas.jpg) | ![Pacientes](docs/capturas/06-pacientes.jpg) |
| **Recordatorios** | |
| ![Recordatorios](docs/capturas/07-recordatorios.jpg) | |

## 📝 Conclusiones del equipo
Con este proyecto aplicamos todo lo que vimos en el semestre: componentes de React, navegación con React Router, formularios con validaciones, manejo de estado y persistencia con LocalStorage, control de versiones con GitHub y despliegue en Vercel. La IA nos ayudó a planear la aplicación y a construirla más rápido, pero también nos dimos cuenta de que hay que revisar lo que genera, comparar contra los requisitos y probar cada flujo, porque en la primera versión faltaban varias funciones que el prompt pedía. Trabajar con un repositorio compartido nos permitió llevar un historial claro de los avances de cada integrante.

### CONCLUSION VALERIA PINEDA
Este proyecto me sirvio para poder desarrollar en conjunto con la IA una aplicación en poco tiempo y con ciertos prompts, a pesar de haberse realziado la mayoria de la app con IA, es fundamental entendedr coomo funciona y lo que hay en el trasfondo de la aplicación, de eso se trata usar la IA para desarrollar y codificar, aunque lo haga todo debemos saber como y funciona y para que sirve cada cosa, y este proeycto me deja de muchas enseañanzas.

> Proyecto académico. Todos los médicos, pacientes y datos de contacto son ficticios.
