const estados = {
  proxima: { texto: "Próxima", clase: "estado-proxima" },
  pasada: { texto: "Realizada", clase: "estado-pasada" },
  cancelada: { texto: "Cancelada", clase: "estado-cancelada" },
};

function StatusBadge({ estado }) {
  const e = estados[estado];
  return <span className={`estado ${e.clase}`}>{e.texto}</span>;
}

export default StatusBadge;
