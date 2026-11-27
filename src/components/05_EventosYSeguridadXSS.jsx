import { useRef, useState } from 'react';

// ============================================================================
// [CLAVE EXPOSICIÓN 5] EVENTOS EN JSX Y SEGURIDAD AUTOMÁTICA CONTRA XSS
// ----------------------------------------------------------------------------
// 1. EVENTOS:
//    - En HTML: onclick="saludar()" (cadena de texto).
//    - En JSX:  onClick={saludar}   (referencia a función en camelCase).
//    - Si necesita argumentos: onClick={() => saludar('DAM2')}.
//      ¡ERROR TÍPICO!: escribir onClick={saludar('DAM2')} ejecuta la función
//      inmediatamente al renderizar, no al hacer clic.
// 2. PREVENCIÓN DE XSS (Cross-Site Scripting):
//    - JSX escapa automáticamente cualquier cadena insertada dentro de { }.
//    - Si un atacante introduce `<script>` o `<img onerror=...>`, React lo
//      pinta como texto plano seguro sin ejecutar código JavaScript.
// ============================================================================

// Ticket 06: vectores XSS de prueba para comprobar el escapado automático de JSX
const PAYLOADS_XSS = [
  { id: 'img-onerror', etiqueta: '<img onerror>', valor: "<img src=x onerror='alert(\"XSS\")' />" },
  { id: 'script', etiqueta: '<script>', valor: '<script>alert(document.cookie)</script>' },
  { id: 'svg-onload', etiqueta: '<svg onload>', valor: '<svg onload=alert(1)><a href="javascript:alert(2)">clic</a></svg>' }
];

const MAX_EVENTOS = 5;

export default function EventosYSeguridadXSS() {
  // Ticket 06: historial de los últimos 5 eventos (cada uno con id único para la key)
  const [historial, setHistorial] = useState([]);
  const contadorId = useRef(0);
  const [entradaUsuario, setEntradaUsuario] = useState(
    "<img src=x onerror='alert(1)' />"
  );

  // Manejador sin parámetros (se pasa como referencia: onClick={manejarClickSimple})
  const registrarEvento = (descripcion) => {
    contadorId.current += 1;
    const evento = {
      id: `evt-${Date.now()}-${contadorId.current}`,
      descripcion,
      hora: new Date().toLocaleTimeString()
    };
    // El más reciente primero y nos quedamos solo con los 5 últimos
    setHistorial((prev) => [evento, ...prev].slice(0, MAX_EVENTOS));
  };

  const manejarClickSimple = () => {
    registrarEvento('Clic simple registrado');
  };

  // Manejador con parámetros (requiere función flecha: onClick={() => manejarConParametro(...)})
  const manejarConParametro = (accion) => {
    registrarEvento(`Acción ejecutada con parámetro: "${accion}"`);
  };

  return (
    <section className="card">
      <h2>5. Manejo de Eventos y Protección Nativa contra XSS</h2>
      <p className="subtitle">
        Prueba los botones de eventos y comprueba cómo JSX neutraliza automáticamente código HTML/JS malicioso.
      </p>

      <div className="grid-2">
        <div className="box box-success">
          <h3>Sintaxis de Eventos (Synthetic Events)</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-soft)' }}>
            Historial de los últimos {MAX_EVENTOS} eventos:
          </p>
          {historial.length === 0 ? (
            <p className="subtitle" style={{ margin: '0.4rem 0 0' }}>Ningún evento registrado todavía.</p>
          ) : (
            <ol className="list">
              {historial.map((evento) => (
                <li key={evento.id} className="list-item" style={{ fontSize: '0.88rem' }}>
                  <strong style={{ color: 'var(--primary)' }}>{evento.descripcion}</strong>
                  <span style={{ color: 'var(--muted)' }}>{evento.hora}</span>
                </li>
              ))}
            </ol>
          )}
          <div className="btn-row">
            {/* Referencia directa a la función */}
            <button type="button" className="btn" onClick={manejarClickSimple}>
              onClick=&#123;fn&#125;
            </button>
            {/* Función flecha para pasar argumentos sin ejecutar en el render */}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => manejarConParametro('Exportar PDF')}
            >
              onClick=&#123;() =&gt; fn(arg)&#125;
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => setHistorial([])}
              disabled={historial.length === 0}
            >
              Limpiar historial
            </button>
          </div>
        </div>

        <div className="box box-warn">
          <h3>Escapado automático contra XSS</h3>
          <label htmlFor="xss-input">Introduce HTML o un payload XSS:</label>
          <input
            id="xss-input"
            type="text"
            className="input"
            value={entradaUsuario}
            onChange={(e) => setEntradaUsuario(e.target.value)}
          />
          {/* Ticket 06: banco de pruebas XSS */}
          <div className="btn-row">
            {PAYLOADS_XSS.map((payload, i) => (
              <button
                key={payload.id}
                type="button"
                className="btn btn-secondary"
                title={payload.valor}
                onClick={() => {
                  setEntradaUsuario(payload.valor);
                  registrarEvento(`Payload XSS cargado: ${payload.etiqueta}`);
                }}
              >
                Cargar payload XSS de prueba {i + 1} ({payload.etiqueta})
              </button>
            ))}
          </div>
          <div
            style={{
              marginTop: '0.75rem',
              padding: '0.65rem',
              backgroundColor: 'var(--surface)',
              borderRadius: '8px',
              fontFamily: 'Consolas, monospace',
              fontSize: '0.85rem',
              wordBreak: 'break-all'
            }}
          >
            {/* JSX escapa automáticamente esta cadena: NO se ejecuta el script */}
            Salida renderizada segura: {entradaUsuario}
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/05_EventosYSeguridadXSS.jsx</code>
      </p>
    </section>
  );
}
