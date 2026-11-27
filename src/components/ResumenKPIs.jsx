// ============================================================================
// Ticket 09: COMPONENTE REUTILIZABLE DE CUADRO DE MANDO (KPIs)
// ----------------------------------------------------------------------------
// Recibe la lista de alumnos por props y calcula los indicadores en cada
// renderizado. Como no guarda estado propio, se actualiza automáticamente
// cuando el padre añade alumnos o aplica filtros.
// ============================================================================

function TarjetaKPI({ titulo, valor, detalle, color }) {
  return (
    <div className="box kpi-card" style={{ borderTop: `4px solid ${color}` }}>
      <p className="kpi-titulo">{titulo}</p>
      <p className="kpi-valor" style={{ color }}>
        {valor}
      </p>
      <p className="kpi-detalle">{detalle}</p>
    </div>
  );
}

export default function ResumenKPIs({ alumnos = [] }) {
  const total = alumnos.length;
  const aprobados = alumnos.filter((a) => a.nota >= 5).length;
  const notaMedia = total > 0 ? alumnos.reduce((suma, a) => suma + a.nota, 0) / total : 0;
  const porcentajeAprobados = total > 0 ? (aprobados / total) * 100 : 0;

  return (
    <div className="kpi-grid" aria-label="Resumen de indicadores">
      <TarjetaKPI
        titulo="Total de alumnos"
        valor={total}
        detalle={total === 1 ? '1 expediente visible' : `${total} expedientes visibles`}
        color="var(--primary)"
      />
      <TarjetaKPI
        titulo="Nota media del grupo"
        valor={total > 0 ? notaMedia.toFixed(2) : '—'}
        detalle="Sobre 10 puntos"
        color={notaMedia >= 5 ? 'var(--green)' : 'var(--amber)'}
      />
      <TarjetaKPI
        titulo="Porcentaje de aprobados"
        valor={`${porcentajeAprobados.toFixed(2)} %`}
        detalle={`${aprobados} de ${total} con nota ≥ 5`}
        color={porcentajeAprobados >= 50 ? 'var(--green)' : 'var(--red)'}
      />
    </div>
  );
}
