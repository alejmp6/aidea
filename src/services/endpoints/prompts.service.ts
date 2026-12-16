import { apiRequest } from '@/services/api/client';
import type { PromptAnalysis, PromptDraft, PromptIssue } from '@/types';

export async function analyzeAndRefinePrompt(draft: PromptDraft): Promise<PromptAnalysis> {
  try {
    const response = await apiRequest<PromptAnalysis>('/prompts/refine', {
      method: 'POST',
      body: JSON.stringify(draft),
    });
    return response.data;
  } catch {
    return buildFallbackPromptAnalysis(draft);
  }
}

function buildFallbackPromptAnalysis(draft: PromptDraft): PromptAnalysis {
  const cleaned = draft.rawText.trim().replace(/\s+/g, ' ');
  const issues: PromptIssue[] = [];
  const improvements: string[] = [];

  if (cleaned.length < 25) {
    issues.push({
      code: 'too-short',
      label: 'Instrucción demasiado breve',
      suggestion: 'Añade qué resultado esperas y para quién es el contenido.',
    });
    improvements.push('Se ha ampliado la petición con objetivo y contexto básico.');
  }

  if (!/formato|lista|tabla|pasos|resumen|correo|esquema/i.test(cleaned)) {
    issues.push({
      code: 'no-output-format',
      label: 'Sin formato de salida indicado',
      suggestion: 'Especifica si prefieres puntos clave, un borrador, una tabla o pasos.',
    });
    improvements.push('Se ha añadido un formato de respuesta claro y estructurado.');
  }

  const contextPart = draft.targetCategory
    ? `Contexto de uso: ${draft.targetCategory}. `
    : 'Contexto: usuario sin perfil técnico. ';

  const refinedPrompt =
    `${contextPart}Tarea: ${cleaned || 'Ayúdame a resolver esta tarea paso a paso'}. ` +
    'Responde en español con un lenguaje claro, directo y organizado en puntos clave.';

  const score = Math.max(35, Math.min(95, 100 - issues.length * 22));

  return {
    originalPrompt: draft.rawText,
    refinedPrompt,
    qualityScore: score,
    issues,
    appliedImprovements:
      improvements.length > 0
        ? improvements
        : ['Se ha estandarizado la claridad y el formato de salida del prompt.'],
  };
}
