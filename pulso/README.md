# Pulso · Seguimiento de entrenamientos 🏋️

---

## Tecnologías

| Área | Herramienta |
|---|---|
| UI | React 18 + Vite 5 + Tailwind CSS 4 |
| Navegación | React Router 6 (`HashRouter`) |
| Backend mock | MSW 2 (Mock Service Worker) |
| Pruebas unitarias | Jest 29 + React Testing Library + MSW (`msw/node`) |
| Pruebas E2E | Cypress 14 |
| Linting | ESLint 9 (reglas de React Hooks y Jest) |

## Instalación

```bash
npm install
npm run dev          # http://localhost:5173
```

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera `dist/` para producción |
| `npm run preview` | Sirve el build en http://localhost:4173 |
| `npm test` | Pruebas unitarias (Jest) |
| `npm run test:coverage` | Pruebas unitarias + informe de cobertura (`coverage/index.html`) |
| `npm run lint` | Revisa el código con ESLint |
| `npm run cy:open` | Abre Cypress en modo interactivo (antes ejecuta `npm run build` y `npm run preview`) |
| `npm run test:e2e` | Build + servidor + Cypress en modo consola, todo automático |
| `npm run deploy` | Publica `dist/` en la rama `gh-pages` |

---

### API REST

```http
GET api/entrenamientos?categoria=Fuerza&q=texto
GET api/categorias
```

```json
{ "total": 1, "data": [{ "id": "core-abdomen", "titulo": "Core de acero", "categoria": "Core",
  "duracionMin": 25, "nivel": "Intermedio", "cantidadEjercicios": 5 }] }
```

### API GraphQL

```graphql
query DetalleEntrenamiento($id: ID!) {
  entrenamiento(id: $id) {
    titulo objetivo equipamiento caloriasTotales
    ejercicios { nombre musculo series repeticiones duracionSeg descansoSeg calorias }
  }
}
```

## Vistas (React Router)

| Ruta | Vista |
|---|---|
| `/#/` | Listado con buscador y filtro por categoría (REST) |
| `/#/entrenamientos/:id` | Detalle con ejercicios, progreso de la sesión y registro (GraphQL) |
| `/#/mi-plan` | Plan del usuario: sesiones, tiempo y calorías acumuladas |
| `*` | Página 404 |

## Estructura

```
src/
├── api/              # Clientes REST y GraphQL + consulta
├── mocks/            # Backend simulado (datos, handlers, worker y server)
├── hooks/            # useAsync, useEntrenamientos, useCategorias, useDetalleEntrenamiento
├── context/          # PlanContext: plan del usuario (persistido en localStorage)
├── components/
│   ├── layout/       # Layout, Navbar, Footer, Logo
│   ├── ui/           # Estados (carga/error/vacío), BadgeCategoria, Estadistica
│   └── entrenamientos/  # Card, Lista, Filtro, Buscador, ListaEjercicios
├── pages/            # Entrenamientos, EntrenamientoDetalle, MiPlan, NoEncontrado
├── utils/            # Formatos de duración, volumen, fechas
├── __tests__/        # Pruebas unitarias (misma estructura que src)
├── setupTests.js     # jest-dom + ciclo de vida del servidor MSW
├── App.jsx / Rutas.jsx
cypress/
├── e2e/              # 4 archivos de pruebas E2E (10 casos)
└── support/          # Comandos personalizados (abrir, esperarListado, abrirEntrenamiento)
```

---

## Pruebas unitarias (Jest + React Testing Library + MSW)

**Configuración** (`jest.config.js`):
- `testEnvironment: 'jest-fixed-jsdom'`: es jsdom con `fetch`, `Request` y `Response` de Node, que MSW 2 necesita.
- Babel (`babel.config.cjs`) transforma JSX y también las dependencias de MSW que solo se publican como ESM.
- `setupTests.js` inicia el servidor MSW con `onUnhandledRequest: 'error'`. Así cualquier llamada a un endpoint no simulado hace fallar la prueba. Después de cada prueba se reinician los handlers y se limpia `localStorage`.
- **Umbral mínimo** (`coverageThreshold`): 90% en sentencias, funciones y líneas, y 80% en ramas. Si la cobertura baja de ese umbral, `npm run test:coverage` falla.

**Qué se prueba** (14 archivos, 74 pruebas):

| Capa | Archivo | Qué verifica |
|---|---|---|
| Utilidades | `utils/formato.test.js` | Formatos de duración, segundos, volumen, plural, fecha y estilos |
| API REST | `api/restClient.test.js` | Listado, envío de filtros como query params, filtrado sin tildes y error 500 |
| API GraphQL | `api/graphqlClient.test.js` | Ejercicios y calorías, entrenamiento inexistente, `errors` de GraphQL y error HTTP |
| Hooks | `hooks/useAsync.test.jsx` | Carga, error, reintento, cancelación con AbortController y desmontaje |
| Hooks | `hooks/useEntrenamientos.test.jsx` | Los tres hooks de datos contra MSW |
| Estado global | `context/PlanContext.test.jsx` | Agregar, quitar, registrar, resumen, persistencia, datos corruptos y storage bloqueado |
| Componentes | `components/*.test.jsx` | Tarjeta, filtros, buscador controlado, estados y checklist de ejercicios con barra de progreso |
| Vistas | `pages/*.test.jsx` | Flujos completos con datos de MSW: filtros en la URL, debounce, error y reintento, detalle, plan y 404 |
| Navegación | `App.test.jsx` | HashRouter, menú principal, menú móvil y 404 |

Los handlers se sobrescriben dentro de cada prueba con `server.use(...)` para simular errores del backend:

```js
server.use(http.get('*/api/entrenamientos', () => new HttpResponse(null, { status: 500 }), { once: true }))
```

**Resultado de cobertura** (`npm run test:coverage`):

```
Statements   : 100% ( 223/223 )
Branches     : 99.26% ( 135/136 )
Functions    : 100% ( 100/100 )
Lines        : 100% ( 177/177 )
```

Fuera de la medición quedan `src/main.jsx` (punto de entrada que arranca el Service Worker en el navegador) y `src/mocks/**` (el backend simulado, que es infraestructura de pruebas y no código de la app).

## Pruebas E2E (Cypress)

Corren contra el **build de producción** (`vite preview`), es decir, el mismo sitio que se publica en GitHub Pages.

| Archivo | Flujo del usuario | Casos |
|---|---|---|
| `1-listado.cy.js` | Explorar el listado, filtrar por categoría y buscar | 3 |
| `2-detalle.cy.js` | Abrir un entrenamiento, ver ejercicios y calorías, y marcar la sesión completa | 2 |
| `3-mi-plan.cy.js` | Registrar sesiones, verlas en Mi plan, recargar la página y quitar del plan | 2 |
| `4-navegacion.cy.js` | Menú, botón atrás, enlace directo, 404 y menú móvil | 3 |

```bash
npm run test:e2e      # todo automático
# o en modo visual:
npm run build && npm run preview     # terminal 1
npm run cy:open                      # terminal 2 → E2E Testing → Chrome → elegir un spec
```

## Linting (ESLint)

`eslint.config.js` aplica las reglas recomendadas de JavaScript, de React Hooks (dependencias de `useEffect`) y de Jest en los archivos de prueba. También define los globales de Cypress para las pruebas E2E.

```bash
npm run lint
```

```bash
npm run build
```