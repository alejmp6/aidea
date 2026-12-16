import { apiRequest } from '@/services/api/client';
import type { PromptAnalysis, PromptDraft } from '@/types/domain/prompt';

export async function analyzeAndRefinePrompt(draft: PromptDraft): Promise<PromptAnalysis> {
  try {
    const response = await apiRequest<PromptAnalysis>('/prompts/refine', {
      method: 'POST',
      body: JSON.stringify(draft),
    });
    return response.data;
  } catch {
    return {
      originalPrompt: draft.rawText,
      refinedPrompt: draft.rawText.trim(),
      qualityScore: 0,
      issues: [],
      appliedImprovements: [],
    };
  }
}
