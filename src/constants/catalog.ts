import type { AITool } from '@/types/domain/tool';

export const INITIAL_AI_TOOLS: readonly AITool[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    tagline: 'Asistente conversacional versátil para texto, ideas y estudio',
    description:
      'Permite redactar, resumir, resolver dudas paso a paso y estructurar información mediante conversaciones en lenguaje natural.',
    categories: ['writing', 'study-research', 'productivity'],
    pricing: 'freemium',
    difficulty: 'beginner',
    verifiedUrl: 'https://chatgpt.com/',
    supportsSpanish: true,
    requiresRegistration: true,
    strengths: [
      'Respuesta conversacional fácil de iterar',
      'Útil para resúmenes, borradores y explicaciones guiadas',
      'Buen rendimiento en español',
    ],
    media: {
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
      audioGuideText:
        'ChatGPT es una herramienta versátil para redactar textos, estudiar y resolver dudas paso a paso.',
    },
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    tagline: 'Búsqueda asistida con respuestas resumidas y enlaces a fuentes',
    description:
      'Facilita consultar información actual y verificar referencias mediante respuestas estructuradas con citas de origen.',
    categories: ['study-research', 'productivity'],
    pricing: 'freemium',
    difficulty: 'beginner',
    verifiedUrl: 'https://www.perplexity.ai/',
    supportsSpanish: true,
    requiresRegistration: false,
    strengths: [
      'Incluye enlaces a fuentes para contrastar datos',
      'Reduce el tiempo de búsqueda inicial sobre un tema',
    ],
    media: {
      logoUrl: 'https://www.perplexity.ai/favicon.ico',
      audioGuideText:
        'Perplexity ayuda a investigar temas y consultar fuentes de forma rápida y estructurada.',
    },
  },
  {
    id: 'canva-magic-studio',
    name: 'Canva (Magic Studio)',
    tagline: 'Creación y edición visual guiada para piezas sencillas',
    description:
      'Integra funciones asistidas para generar imágenes, adaptar formatos y diseñar presentaciones o carteles sin partir de cero.',
    categories: ['image', 'productivity'],
    pricing: 'freemium',
    difficulty: 'beginner',
    verifiedUrl: 'https://www.canva.com/',
    supportsSpanish: true,
    requiresRegistration: true,
    strengths: [
      'Interfaz visual muy accesible para usuarios no técnicos',
      'Plantillas listas para redes, documentos y presentaciones',
    ],
    media: {
      logoUrl: 'https://www.canva.com/favicon.ico',
      audioGuideText:
        'Canva permite crear imágenes y diseños sencillos mediante plantillas y funciones asistidas.',
    },
  },
] as const;
