import { useState } from 'react';

// ============================================================================
// [CLAVE EXPOSICIÓN 2] EXPRESIONES JAVASCRIPT { } Y ESTILOS EN LÍNEA
// ----------------------------------------------------------------------------
// 1. Dentro de { } solo caben EXPRESIONES (algo que produce un valor):
//    variables, cálculos, llamadas a funciones, template literals, ternarios.
// 2. NO caben SENTENCIAS (if, for, while, switch). Esas se resuelven fuera
//    del `return` o con expresiones equivalentes.
// 3. `style={{ ... }}` lleva DOBLE LLAVE:
//    - Llave exterior: abre expresión JSX.
//    - Llave interior: define un objeto literal de JavaScript.
//    - Propiedades CSS en camelCase: `backgroundColor`, `fontSize`, `borderRadius`.
// 4. React IGNORA en pantalla: true, false, null y undefined.
// ============================================================================

const formatearEuros = (cantidad) => `${cantidad.toFixed(2)} €`;

// Ticket 03: tipos impositivos de IVA disponibles
const TIPOS_IVA = [
  { id: 'general', etiqueta: 'General (21%)', valor: 0.21 },
  { id: 'reducido', etiqueta: 'Reducido (10%)', valor: 0.1 },
  { id: 'superreducido', etiqueta: 'Superreducido (4%)', valor: 0.04 }
];

const DESCUENTO_MAX = 50;

export default function ExpresionesYEstilos() {
  const [precioBase, setPrecioBase] = useState(100);
  const [colorDestacado, setColorDestacado] = useState('#38bdf8');
  const IVA = 0.21;

  // Ticket 03: tipo de IVA seleccionado y descuento comercial (0-50 %)
  const [tipoIva, setTipoIva] = useState('general');
  const [descuento, setDescuento] = useState(0);

  const ivaSeleccionado = TIPOS_IVA.find((t) => t.id === tipoIva);
  const importeDescontado = precioBase * (descuento / 100);
  const baseImponible = precioBase - importeDescontado;
  const cuotaIva = baseImponible * ivaSeleccionado.valor;
  const totalFinal = baseImponible + cuotaIva;

  // Limitamos el descuento al rango permitido [0, 50]
  const cambiarDescuento = (valor) => {
    const numero = Number(valor) || 0;
    setDescuento(Math.min(DESCUENTO_MAX, Math.max(0, numero)));
  };

  // Objeto de estilos dinámico en JavaScript
  const estiloTarjetaDinamica = {
    backgroundColor: 'var(--surface-alt)',
    border: `2px solid ${colorDestacado}`,
    borderRadius: '10px',
    padding: '1rem',
    transition: 'border-color 0.2s ease'
  };

  return (
    <section className="card">
      <h2>2. Expresiones JavaScript &#123; &#125; y Estilos en Línea</h2>
      <p className="subtitle">
        Las llaves son una ventana directa a JavaScript dentro del marcado JSX.
      </p>

      <div className="grid-2">
        <div className="box">
          <h3>Expresiones evaluadas en tiempo real</h3>
          <label htmlFor="precio-input">Precio base (€):</label>
          <input
            id="precio-input"
            type="number"
            className="input"
            value={precioBase}
            onChange={(e) => setPrecioBase(Number(e.target.value) || 0)}
          />

          <ul className="list">
            <li className="list-item">
              <span>Operación matemática directa:</span>
              <strong>{precioBase * IVA} € (IVA 21%)</strong>
            </li>
            <li className="list-item">
              <span>Llamada a función:</span>
              <strong>{formatearEuros(precioBase * (1 + IVA))}</strong>
            </li>
            <li className="list-item">
              <span>Valores ignorados (true/false/null):</span>
              <strong>[{true}{false}{null}{undefined}] (vacío)</strong>
            </li>
          </ul>
        </div>

        <div style={estiloTarjetaDinamica}>
          <h3 style={{ color: colorDestacado, marginTop: 0 }}>
            Estilos en línea con style=&#123;&#123; camelCase &#125;&#125;
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-soft)' }}>
            El borde y el título de este recuadro se calculan dinámicamente desde un objeto
            JavaScript usando <code className="code-inline">border</code> y <code className="code-inline">color</code>.
          </p>

          <div className="btn-row">
            <button type="button" className="btn" onClick={() => setColorDestacado('#38bdf8')}>
              Azul Cyan
            </button>
            <button type="button" className="btn" style={{ backgroundColor: '#059669' }} onClick={() => setColorDestacado('#10b981')}>
              Verde Esmeralda
            </button>
            <button type="button" className="btn" style={{ backgroundColor: '#d97706' }} onClick={() => setColorDestacado('#f59e0b')}>
              Ámbar
            </button>
          </div>
        </div>
      </div>

      {/* Ticket 03: calculadora fiscal con IVA dinámico y descuentos */}
      <div className="box" style={{ marginTop: '1rem' }}>
        <h3 style={{ marginTop: 0 }}>Calculadora fiscal: IVA dinámico y descuentos</h3>
        <div className="grid-2">
          <div>
            <label htmlFor="tipo-iva">Tipo de IVA:</label>
            <select
              id="tipo-iva"
              className="input"
              value={tipoIva}
              onChange={(e) => setTipoIva(e.target.value)}
            >
              {TIPOS_IVA.map((tipo) => (
                <option key={tipo.id} value={tipo.id}>
                  {tipo.etiqueta}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="descuento-input">Descuento (%) entre 0 y {DESCUENTO_MAX}:</label>
            <input
              id="descuento-input"
              type="number"
              className="input"
              min={0}
              max={DESCUENTO_MAX}
              step={1}
              value={descuento}
              onChange={(e) => cambiarDescuento(e.target.value)}
            />
          </div>
        </div>

        <ul className="list">
          <li className="list-item">
            <span>Precio Base:</span>
            <strong>{formatearEuros(precioBase)}</strong>
          </li>
          <li className="list-item">
            <span>Importe Descontado ({descuento}%):</span>
            <strong>- {formatearEuros(importeDescontado)}</strong>
          </li>
          <li className="list-item">
            <span>Base Imponible:</span>
            <strong>{formatearEuros(baseImponible)}</strong>
          </li>
          <li className="list-item">
            <span>Cuota de IVA ({ivaSeleccionado.etiqueta}):</span>
            <strong>{formatearEuros(cuotaIva)}</strong>
          </li>
          <li className="list-item">
            <span>Total Final:</span>
            <strong
              style={
                descuento > 0
                  ? { color: '#10b981', fontSize: '1.15rem' }
                  : { fontSize: '1.15rem' }
              }
            >
              {formatearEuros(totalFinal)}
            </strong>
          </li>
        </ul>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/02_ExpresionesYEstilos.jsx</code>
      </p>
    </section>
  );
}
