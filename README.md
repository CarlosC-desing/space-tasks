## Space Task Tracker (Weyland‑Yutani Edition)

Aplicación de gestión de tareas técnica y minimalista, inspirada en las interfaces industriales de la franquicia Alien (Weyland‑Yutani Corp). Diseñada como demostración práctica de **Spec‑Driven Development (SDD)** en un entorno de desarrollo asistido por IA.

---

### Metodología: Spec‑Driven Development (SDD)

Este proyecto se construyó a partir de una única fuente de verdad: `spec.md`.

- **Spec como contrato**: la especificación define visión, stack, arquitectura, diseño visual y requisitos funcionales.
- **Implementación guiada por la spec**: las decisiones de código (estructura de carpetas, hooks, componentes, estilos) derivan explícitamente de esa spec.
- **Criterios de aceptación claros**:
  - Tailwind operativo y build sin errores.
  - Estética industrial negro + verde neón, tipografía monoespaciada.
  - Crear, listar y eliminar tareas con persistencia en LocalStorage.

Este enfoque SDD facilita revisiones, cambios guiados por negocio y colaboración con herramientas de IA, manteniendo alineados diseño y código.

---

### Stack Tecnológico

- **Framework**: React + Vite (**TypeScript**).
- **Estilos**: Tailwind CSS v4 (configurado vía `@tailwindcss/postcss`).
- **Iconos**: `lucide-react`.
- **Estado y persistencia**:
  - React Hooks.
  - Almacenamiento en **LocalStorage** para persistir tareas.
- **Tooling**:
  - TypeScript `tsc -b`.
  - Vite 7 para desarrollo y build.
  - ESLint para calidad de código.

---

### Estética Industrial Weyland‑Yutani

El diseño se inspira en las UIs industriales de Weyland‑Yutani:

- **Paleta**:
  - Fondo: negro profundo `#000000` y grises oscuros.
  - Primario: verde neón “Alien” `#00ff00`.
  - Secundario: steel blue/gray `#4b5563`.
- **Tipografía**:
  - Fuentes monoespaciadas (`JetBrains Mono`, `Roboto Mono`, `monospace`) en toda la interfaz.
- **Componentes UI**:
  - Paneles con bordes definidos (sin radios exagerados), alto contraste.
  - Indicadores de estado (prioridades y contadores) con estética de consola técnica.
  - Efectos sutiles:
    - **Scanlines** superpuestos en el layout.
    - **Grid** tenue en el fondo a modo de HUD industrial.

---

### Arquitectura & Estructura de Carpetas

Basada directamente en `spec.md`:

- **Componentes** (`src/components/[ComponentName]/index.tsx`):
  - `AppShell`: layout principal con fondo industrial, grid y scanlines.
  - `TopBar`: barra superior con branding Weyland‑Yutani y contadores de tareas/nodo.
  - `TaskForm`: formulario para crear tareas con título y prioridad.
  - `TaskList`: panel técnico que lista las tareas ordenadas por prioridad y fecha.
  - `TaskRow`: fila individual con metadatos (ID corto, prioridad visual, timestamp y acción de “ABORT”).
- **Hook de dominio**:
  - `src/hooks/useTasks.ts`: maneja la lógica de:
    - Creación de tareas (título, prioridad, timestamp).
    - Ordenación por prioridad y tiempo.
    - Persistencia transparente en LocalStorage.
- **Estilos globales**:
  - `src/styles/index.css`: punto de entrada Tailwind + tokens y decoraciones industriales (scanlines, grid, selección).

---

### Funcionalidad Principal

- **Crear tareas**:
  - Campo de **título** (texto libre).
  - Selector de **prioridad**: `Low`, `Medium`, `High`.
- **Listar tareas**:
  - Panel técnico con columnas para:
    - ID abreviado.
    - Prioridad (con badges cromáticos).
    - Timestamp de creación.
    - Acción de abortar.
  - Ordenación automática por prioridad y fecha de creación.
- **Eliminar tareas**:
  - Acción **ABORT** por registro.
  - Opción de **CLEAR ALL** para vaciar el panel.
- **Persistencia**:
  - Todas las tareas se guardan automáticamente en **LocalStorage**.
  - Al recargar la página, el estado se reconstruye desde almacenamiento local.

---

### Scripts disponibles

```bash
# Desarrollo
npm run dev

# Linter
npm run lint

# Build de producción (TypeScript + Vite)
npm run build

# Previsualización de build
npm run preview
```

---

### Cómo ejecutar el proyecto en local

1. **Instalar dependencias**:

   ```bash
   npm install
   ```

2. **Entorno de desarrollo**:

   ```bash
   npm run dev
   ```

   Por defecto Vite expondrá la app en `http://localhost:5173` (o el puerto configurado).

3. **Build de producción**:

   ```bash
   npm run build
   ```

   Esto ejecuta `tsc -b` y luego `vite build`, generando la salida optimizada en `dist/`.

4. **Previsualizar la build**:

   ```bash
   npm run preview
   ```

---

### Estado del proyecto

- ✅ Tailwind CSS v4 configurado vía PostCSS.
- ✅ Estética industrial Weyland‑Yutani (negro + verde neón, mono, scanlines).
- ✅ Gestión de tareas con creación, listado y eliminación.
- ✅ Persistencia automática en LocalStorage.
- ✅ Build de producción mediante `npm run build`.

Este repositorio sirve como referencia de cómo aplicar **Spec‑Driven Development (SDD)** para alinear una interfaz de usuario fuertemente tematizada con una especificación funcional clara y un stack moderno de React + Vite + Tailwind.

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
