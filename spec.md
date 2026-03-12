# Spec: Space Task Tracker (Weyland-Yutani Edition)

## 1. Vision & Context
Una aplicación de gestión de tareas técnica y minimalista, inspirada en las interfaces industriales de la franquicia Alien (Weyland-Yutani Corp). El objetivo es demostrar la metodología SDD en un entorno de desarrollo asistido por IA.

## 2. Tech Stack
- **Framework:** React + Vite (TypeScript)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **State:** React Hooks + LocalStorage para persistencia.

## 3. Design System (Industrial Aesthetic)
- **Colors:** - Background: Black (#000000) / Dark Gray (#1a1a1a)
  - Primary: Alien Neon Green (#00ff00)
  - Secondary: Steel Blue/Gray (#4b5563)
- **Typography:** Fonts monoespaciadas (JetBrains Mono, Roboto Mono o monospace).
- **UI Elements:** Bordes afilados (rounded-none), botones de alto contraste, efectos de scanline sutiles.

## 4. Architecture & File Structure
- `src/components/[ComponentName]/index.tsx`: Componentes funcionales.
- `src/hooks/useTasks.ts`: Lógica de persistencia y estado.
- `src/styles/index.css`: Configuración de directivas Tailwind.

## 5. Functional Requirements
- **Task Management:**
  - Crear tareas con título y prioridad (Low, Medium, High).
  - Listar tareas en un panel técnico.
  - Eliminar registros (misiones abortadas).
- **Persistence:** Guardar automáticamente en LocalStorage.

## 6. Definition of Done (Criterios de Aceptación)
- [ ] La aplicación carga sin errores de dependencias (Tailwind operativo).
- [ ] El diseño refleja la estética industrial (negro y verde neón).
- [ ] Se pueden añadir y borrar tareas con éxito.