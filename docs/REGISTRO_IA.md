# Registro de Uso de IA – Aidea

Este documento registra las interacciones principales con herramientas de IA generativa durante la definición de la arquitectura y base funcional de **Aidea**, detallando qué se solicitó, qué se aceptó y qué se modificó manualmente.

---

## Bitácora de iteraciones

### 1. Diseño de la estructura inicial de `src/` y contratos de tipos

- **Qué se pidió a la IA:** Diseñar la organización de carpetas dentro de `src/` para Aidea (Expo + React Native + TypeScript) y definir las interfaces base de herramientas IA, _prompts_ y respuestas HTTP.
- **Qué generó:** Una estructura por capas con subcarpetas (`types/domain`, `types/api`, `types/ui`, `theme`, `constants`, `services/api`, `services/endpoints`, `components`, `screens`, `features`, `hooks`) y archivos `index.ts` de reexportación en cada directorio.
- **Qué se aceptó:** La separación por capas técnicas, las interfaces estrictas en `src/types/` y los tokens centralizados en `src/theme/tokens.ts`.
- **Qué se corrigió y por qué:**
  - Se eliminaron las carpetas vacías (`features/`, `hooks/`, `app/`) porque aún no tenían código real y añadían ruido al repositorio.
  - Se borraron los archivos _barrel_ (`index.ts`) de `theme/`, `constants/`, `services/` y `types/` para evitar capas de indirección innecesarias en una base inicial y facilitar la lectura directa de rutas.

### 2. Cliente HTTP y servicios iniciales (`tools.service.ts` y `prompts.service.ts`)

- **Qué se pidió a la IA:** Implementar el cliente `fetch` base con variables de entorno y los servicios iniciales para consultar herramientas y analizar _prompts_.
- **Qué generó:** Un cliente HTTP con `AbortController` y _timeout_ (`client.ts`), junto con servicios que incluían lógica extensa de filtrado y análisis simulado (_fallback_) dentro de `services/endpoints/`.
- **Qué se aceptó:** El cliente base `apiRequest` con normalización de errores (`ApiClientError`) y lectura de `EXPO_PUBLIC_API_URL` y `EXPO_PUBLIC_API_TIMEOUT`.
- **Qué se corrigió y por qué:**
  - Se recortó la lógica _fallback_ extensa dentro de `tools.service.ts` y `prompts.service.ts` para no mezclar reglas de negocio simuladas dentro de la capa de acceso a red y evitar sobreingeniería en la fase base.
  - Se actualizaron las importaciones de `@/types` a rutas directas (`@/types/domain/tool`, `@/types/api/common`) tras eliminar `src/types/index.ts`.

### 3. Componentes reutilizables, pantallas base y navegación en `App.tsx`

- **Qué se pidió a la IA:** Crear al menos dos componentes reutilizables (`TaskCategoryCard` y `AppButton`), tres pantallas navegables (`HomeScreen`, `ToolsListScreen`, `AboutScreen`) y configurar la entrada global en `App.tsx`.
- **Qué generó:** Los dos componentes apoyados en `src/theme/tokens.ts`, las tres pantallas tipadas con `NativeStackScreenProps` y `App.tsx` con `SafeAreaProvider`, `NavigationContainer` y `StatusBar`.
- **Qué se aceptó:** La estructura de navegación en pila (`NativeStackNavigator`), el filtrado por categoría entre `Home` y `ToolsList` y la aplicación coherente de tokens visuales y de accesibilidad.
- **Qué se corrigió y por qué:**
  - En `App.tsx`, TypeScript reportó un error en `<StatusBar backgroundColor={palette.background} />` porque la versión actual de `expo-status-bar` (compatible con modo _edge-to-edge_) no admite `backgroundColor` en `StatusBarProps`. Se eliminó esa prop y se trasladó el color de fondo al contenedor `SafeAreaProvider`.

### 4. Documentación técnica de arquitectura y revisión

- **Qué se pidió a la IA:** Estructurar `docs/ARQUITECTURA.md` y `docs/REGISTRO_IA.md` siguiendo los requisitos de la Fase 5.
- **Qué generó:** El esquema completo del árbol del repositorio, la descripción de archivos raíz y carpetas de `src/`, la tabla de revisión del esqueleto y esta bitácora.
- **Qué se aceptó y ajustó:** Se verificó que el árbol documentado coincidiera exactamente con los archivos existentes en el repositorio tras las limpiezas realizadas en fases anteriores.
