# M10.2. JSX con React — Proyecto de Demostración para el Aula

Proyecto educativo en **React 18 + Vite** diseñado para explicar paso a paso todas las características de **JSX (JavaScript XML)** directamente desde Visual Studio Code.

- **Autor:** Andres Fernandez Benito — Desarrollo de Interfaces (2º DAM)
- **Repositorio:** https://github.com/andress256/m10-2.jsx-react-demo
- **Aplicación desplegada (Vercel):** _pendiente de despliegue — añadir aquí la URL `https://<proyecto>.vercel.app`_

## Mejoras implementadas (sprint de evolución)

| Ticket | Archivo | Mejora |
|---|---|---|
| 01 | `App.jsx`, `index.css` | Selector de tema claro/oscuro en el `<header>` (clase CSS en el contenedor principal) y `<footer>` corporativo con el año dinámico. |
| 02 | `01_SintaxisYFragmentos.jsx` | `#campo-alumno` pasa a ser un input controlado: error con `role="alert"` si tiene menos de 3 caracteres y saludo personalizado en tiempo real. |
| 03 | `02_ExpresionesYEstilos.jsx` | Calculadora fiscal con `<select>` de IVA (21 %, 10 %, 4 %), descuento del 0 al 50 % y desglose completo con 2 decimales; total en verde si hay descuento. |
| 04 | `03_RenderizadoCondicional.jsx` | Corregida la trampa del `0` (`!!notificaciones && ...`), botón "Marcar todas como leídas" deshabilitado sin avisos y mensaje de estado vacío. |
| 05 | `04_ListasYKeys.jsx` | Control de duplicados sin distinguir mayúsculas, buscador por nombre o código y contador "Mostrando X de Y módulos". |
| 06 | `05_EventosYSeguridadXSS.jsx` | Historial de los últimos 5 eventos con `.map()` y `key` única, botón "Limpiar historial" y 3 payloads XSS de prueba. |
| 07 | `06_DemoIntegradora.jsx` | Buscador por nombre combinable con "Solo aprobados", ordenación por nota (asc/desc) y nombre (A–Z), y estado vacío. |
| 08 | `06_DemoIntegradora.jsx` | Expedientes en `useState` y formulario controlado de alta (nombre obligatorio, nota 0–10, módulos separados por comas). |
| 09 | `ResumenKPIs.jsx` | Componente reutilizable con 3 KPIs (total, nota media y % de aprobados) calculados sobre la lista filtrada. |
| 10 | `06_DemoIntegradora.jsx` | Persistencia automática en `localStorage` y botón "Restablecer datos iniciales". Consola sin warnings y `npm run build` sin errores. |

## Puesta en marcha rápida (3 pasos)

1. Abre esta carpeta en **Visual Studio Code**.
2. Abre una terminal integrada (`Ctrl + ñ` o `Ctrl + \``) y ejecuta:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Se abrirá automáticamente en `http://localhost:5173`.

## Guion sugerido para la exposición en clase

Cada pestaña de la aplicación corresponde a un archivo numerado dentro de `src/components/`, con comentarios guiados (`[CLAVE EXPOSICIÓN]`):

1. `01_SintaxisYFragmentos.jsx` — Nodo raíz único, Fragmentos (`<>...</>`), cierre obligatorio, `className`, `htmlFor` y componentes en Mayúscula.
2. `02_ExpresionesYEstilos.jsx` — Llaves `{ }` (expresiones vs. sentencias), estilos en línea `style={{ }}` en `camelCase` y valores ignorados por React.
3. `03_RenderizadoCondicional.jsx` — *Early return*, operador ternario (`? :`), operador `&&` y demostración en vivo de la **trampa del `0`**.
4. `04_ListasYKeys.jsx` — Transformación de arrays con `.map()` y la importancia real de la prop `key` en el algoritmo de reconciliación.
5. `05_EventosYSeguridadXSS.jsx` — Eventos `onClick={fn}` vs. `onClick={() => fn(arg)}` y demostración práctica de protección automática contra **XSS**.
6. `06_DemoIntegradora.jsx` — Ejemplo completo integrando todas las reglas de JSX en un mini-panel de expedientes (con `ResumenKPIs.jsx`).

## Despliegue

```bash
npm run build   # genera la carpeta dist/
```

En Vercel se importa el repositorio y se detecta Vite automáticamente (Build Command: `npm run build`, Output Directory: `dist`).
