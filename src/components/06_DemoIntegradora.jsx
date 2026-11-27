import { useEffect, useRef, useState } from 'react';
import ResumenKPIs from './ResumenKPIs.jsx';

// ============================================================================
// [CLAVE EXPOSICIÓN 6] DEMO INTEGRADORA DE TODAS LAS CARACTERÍSTICAS DE JSX
// ----------------------------------------------------------------------------
// Este componente reúne en un caso real de aula:
// - Fragmentos (<>...</>) y atributos camelCase (className, onClick, onChange)
// - Expresiones JS { } y estilos en línea dinámicos style={{ }}
// - Renderizado condicional (ternario + && booleano seguro)
// - Listas con .map() y key única estable
// - Comunicación mediante props y composición de componentes
// ============================================================================

// Datos iniciales: a partir del Ticket 08 son el valor inicial del estado `expedientes`
const EXPEDIENTES_INICIALES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

// Ticket 07: criterios de ordenación disponibles
const ORDENACIONES = [
  { id: 'nota-desc', etiqueta: 'Nota (mayor a menor)', comparar: (a, b) => b.nota - a.nota },
  { id: 'nota-asc', etiqueta: 'Nota (menor a mayor)', comparar: (a, b) => a.nota - b.nota },
  { id: 'nombre-asc', etiqueta: 'Nombre (A–Z)', comparar: (a, b) => a.nombre.localeCompare(b.nombre, 'es') }
];

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? '#38bdf8' : 'var(--border)',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${alumno.nota})` : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod) => (
            <span key={`${alumno.id}-${mod}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onSeleccionar(alumno)}>
          {seleccionado ? 'Expediente seleccionado' : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

// Ticket 10: clave de persistencia en localStorage
const CLAVE_STORAGE = 'm10-2-expedientes';

// Carga inicial segura: si no hay datos o están corruptos, usamos los iniciales
function cargarExpedientes() {
  try {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    if (!guardado) return EXPEDIENTES_INICIALES;
    const datos = JSON.parse(guardado);
    const valido =
      Array.isArray(datos) &&
      datos.every(
        (a) => a && typeof a.id === 'number' && typeof a.nombre === 'string' &&
          typeof a.nota === 'number' && Array.isArray(a.modulos)
      );
    return valido ? datos : EXPEDIENTES_INICIALES;
  } catch {
    return EXPEDIENTES_INICIALES;
  }
}

const FORMULARIO_VACIO = { nombre: '', nota: '', modulos: '' };

export default function DemoIntegradora() {
  // Ticket 08: el array constante pasa a ser un estado gestionado con useState
  // Ticket 10: inicialización perezosa leyendo de localStorage (solo en el primer render)
  const [expedientes, setExpedientes] = useState(cargarExpedientes);
  const omitirGuardado = useRef(false);
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [errorFormulario, setErrorFormulario] = useState('');
  const [soloAprobados, setSoloAprobados] = useState(false);
  const [seleccionado, setSeleccionado] = useState(null);
  // Ticket 07: buscador por nombre y criterio de ordenación
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('nota-desc');

  // Ticket 10: guardado automático cada vez que cambia la lista de expedientes
  useEffect(() => {
    if (omitirGuardado.current) {
      // Tras "Restablecer" no volvemos a escribir la clave que acabamos de borrar
      omitirGuardado.current = false;
      return;
    }
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(expedientes));
    } catch {
      // Almacenamiento no disponible (modo privado, cuota llena...): la app sigue funcionando
    }
  }, [expedientes]);

  const restablecerDatos = () => {
    localStorage.removeItem(CLAVE_STORAGE);
    omitirGuardado.current = true;
    setExpedientes([...EXPEDIENTES_INICIALES]); // nueva referencia: garantiza que el efecto se ejecute
    setSeleccionado(null);
  };

  const termino = busqueda.trim().toLowerCase();
  const criterio = ORDENACIONES.find((o) => o.id === orden);

  // Filtros combinables (solo aprobados + texto) y ordenación sobre una copia
  const listaFiltrada = expedientes
    .filter((a) => !soloAprobados || a.nota >= 5)
    .filter((a) => a.nombre.toLowerCase().includes(termino))
    .sort(criterio.comparar);

  // Ticket 08: formulario controlado (un único manejador para todos los campos)
  const cambiarCampo = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
    if (errorFormulario) setErrorFormulario('');
  };

  const darDeAlta = (e) => {
    e.preventDefault();
    const nombre = formulario.nombre.trim();
    const nota = Number(formulario.nota);

    if (!nombre) {
      setErrorFormulario('El nombre completo es obligatorio.');
      return;
    }
    if (formulario.nota === '' || Number.isNaN(nota) || nota < 0 || nota > 10) {
      setErrorFormulario('La nota debe ser un número entre 0 y 10.');
      return;
    }

    const modulos = [
      ...new Set(
        formulario.modulos
          .split(',')
          .map((m) => m.trim().toUpperCase())
          .filter(Boolean)
      )
    ];

    // id único: el mayor id existente + 1
    const nuevoId = expedientes.reduce((max, a) => Math.max(max, a.id), 100) + 1;

    setExpedientes((prev) => [...prev, { id: nuevoId, nombre, nota, modulos }]);
    setFormulario(FORMULARIO_VACIO);
    setErrorFormulario('');
  };

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición de componentes reutilizables aplicando todas las reglas de JSX.
        </p>

        <div className="btn-row" style={{ marginBottom: '1rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSoloAprobados((prev) => !prev)}
          >
            {soloAprobados ? 'Mostrar todos los alumnos' : 'Filtrar solo aprobados (>= 5)'}
          </button>

          {/* Ticket 10: vuelve a los 3 expedientes originales */}
          <button type="button" className="btn btn-danger" onClick={restablecerDatos}>
            Restablecer datos iniciales
          </button>

          {seleccionado && (
            <span className="pill">
              Seleccionado: {seleccionado.nombre} (ID #{seleccionado.id})
            </span>
          )}
        </div>

        {/* Ticket 09: cuadro de mando calculado sobre la lista actual (con filtros aplicados) */}
        <ResumenKPIs alumnos={listaFiltrada} />

        {/* Ticket 07: buscador y selector de ordenación */}
        <div className="grid-2" style={{ marginBottom: '1rem' }}>
          <div>
            <label htmlFor="buscar-expediente">Buscar alumno por nombre:</label>
            <input
              id="buscar-expediente"
              type="search"
              className="input"
              placeholder="Ej.: Lucía"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="ordenar-expedientes">Ordenar por:</label>
            <select
              id="ordenar-expedientes"
              className="input"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
            >
              {ORDENACIONES.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.etiqueta}
                </option>
              ))}
            </select>
          </div>
        </div>

        {listaFiltrada.length === 0 && (
          <p className="box box-warn" role="status">
            No se encontraron expedientes con esos criterios
          </p>
        )}

        <div className="grid-2">
          {listaFiltrada.map((alumno) => (
            <TarjetaExpediente
              key={alumno.id}
              alumno={alumno}
              seleccionado={seleccionado?.id === alumno.id}
              onSeleccionar={setSeleccionado}
            />
          ))}
        </div>

        {/* Ticket 08: alta dinámica de nuevos expedientes */}
        <form className="box" onSubmit={darDeAlta} style={{ marginTop: '1.25rem' }} noValidate>
          <h3 style={{ marginTop: 0 }}>Alta de nuevo expediente</h3>
          <div className="grid-2">
            <div>
              <label htmlFor="alta-nombre">Nombre completo *</label>
              <input
                id="alta-nombre"
                name="nombre"
                type="text"
                className="input"
                placeholder="Ej.: Elena Martínez"
                value={formulario.nombre}
                onChange={cambiarCampo}
                required
              />
            </div>
            <div>
              <label htmlFor="alta-nota">Nota (0 - 10) *</label>
              <input
                id="alta-nota"
                name="nota"
                type="number"
                className="input"
                min={0}
                max={10}
                step={0.1}
                placeholder="Ej.: 7.5"
                value={formulario.nota}
                onChange={cambiarCampo}
                required
              />
            </div>
          </div>
          <label htmlFor="alta-modulos" style={{ display: 'block', marginTop: '0.75rem' }}>
            Módulos (separados por comas)
          </label>
          <input
            id="alta-modulos"
            name="modulos"
            type="text"
            className="input"
            placeholder="Ej.: DI, PSP, AD"
            value={formulario.modulos}
            onChange={cambiarCampo}
          />

          {errorFormulario && (
            <p role="alert" style={{ color: 'var(--fail-text)', fontWeight: 600, marginTop: '0.6rem' }}>
              {errorFormulario}
            </p>
          )}

          <div className="btn-row">
            <button type="submit" className="btn">Dar de alta expediente</button>
          </div>
        </form>

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/06_DemoIntegradora.jsx</code>
        </p>
      </section>
    </>
  );
}
