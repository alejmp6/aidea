# Arquitectura Técnica de Aidea

## 1. Enfoque arquitectónico

Para **Aidea** se ha adoptado una **arquitectura por capas técnicas** dentro de `src/`. Esta decisión responde a tres criterios:

- **Separación de responsabilidades:** Las vistas (`screens/`) y piezas visuales (`components/`) no contienen llamadas HTTP ni definiciones de modelos, apoyándose en `services/`, `constants/` y `types/`.
- **Mantenibilidad y escalabilidad controlada:** Facilita incorporar en fases posteriores el recomendador guiado, el refinador de _prompts_ y los recursos multimedia sin mezclar lógica de negocio con estilos.
- **Consistencia de interfaz y accesibilidad:** Todos los colores, tipografías, espaciados y tamaños mínimos táctiles parten de un único origen (`src/theme/tokens.ts`), alineado con los requisitos de **PMDM** y **DI**.

---

## 2. Árbol del proyecto

```text
aidea/
├── docs/
│   ├── ARQUITECTURA.md            # Documentación técnica, árbol y revisión del esqueleto
│   └── REGISTRO_IA.md             # Trazabilidad de uso de IA, decisiones y correcciones
├── src/
│   ├── components/                # Componentes de interfaz reutilizables
│   │   ├── AppButton.tsx          # Botón accesible con variantes primary y secondary
│   │   └── TaskCategoryCard.tsx   # Tarjeta interactiva para selección de categorías de tarea
│   ├── constants/                 # Datos estáticos, categorías y catálogo base
│   │   ├── catalog.ts             # Catálogo inicial de herramientas IA verificadas
│   │   └── tasks.ts               # Categorías cotidianas, etiquetas y límites de prompts
│   ├── screens/                   # Pantallas principales de la navegación
│   │   ├── AboutScreen.tsx        # Información general y propósito de Aidea
│   │   ├── HomeScreen.tsx         # Pantalla inicial con selector de tareas y accesos
│   │   └── ToolsListScreen.tsx    # Listado de herramientas filtrable por categoría
│   ├── services/                  # Comunicación externa y acceso a datos
│   │   ├── api/
│   │   │   └── client.ts          # Cliente HTTP base (fetch, timeout y control de errores)
│   │   └── endpoints/
│   │       ├── prompts.service.ts # Servicio para envío y refinado de prompts
│   │       └── tools.service.ts   # Servicio para consulta y recomendación de herramientas
│   ├── theme/                     # Sistema de diseño global
│   │   └── tokens.ts              # Paleta, tipografía, espaciados, radios y accesibilidad
│   └── types/                     # Contratos de datos en TypeScript
│       ├── api/
│       │   └── common.ts          # Tipos estándar de respuesta, error y paginación HTTP
│       ├── domain/
│       │   ├── prompt.ts          # Modelos de borrador, diagnóstico y mejora de prompts
│       │   └── tool.ts            # Modelos de herramienta IA, categorías y perfil de consulta
│       └── ui/
│           └── navigation.ts      # Tipado de parámetros de rutas y estados asíncronos
├── .env.example                   # Plantilla pública de variables de entorno (versionada)
├── .env.local                     # Variables locales de desarrollo (excluida en .gitignore)
├── .gitignore                     # Exclusión de dependencias, cachés y archivos sensibles
├── .prettierignore                # Archivos y carpetas excluidos del formateo automático
├── .prettierrc                    # Reglas de formateo automático de código
├── AGENTS.md                      # Instrucciones y convenciones del proyecto para asistentes IA
├── app.json                       # Configuración de Expo (nombre, slug, versión, iconos y splash)
├── App.tsx                        # Componente raíz, proveedores globales y navegación Stack
├── eslint.config.js               # Reglas de análisis estático y calidad de código
├── index.ts                       # Punto de entrada de Expo que registra el componente raíz App
├── LICENSE                        # Licencia del repositorio
├── package-lock.json              # Árbol exacto de versiones de dependencias instaladas
├── package.json                   # Dependencias, scripts de verificación y metadatos del proyecto
├── README.md                      # Presentación general, alcance e instrucciones de arranque
└── tsconfig.json                  # Configuración estricta de TypeScript y alias @/* -> ./src/*
```
