import { INITIAL_AI_TOOLS } from '@/constants/catalog';
import { apiRequest } from '@/services/api/client';
import type { AITool, AdvisorAnswer, TaskCategoryId } from '@/types/domain/tool';

export interface GetToolsParams {
  category?: TaskCategoryId;
  query?: string;
}

export async function getTools(params: GetToolsParams = {}): Promise<AITool[]> {
  const searchParams = new URLSearchParams();
  if (params.category) {
    searchParams.set('category', params.category);
  }
  if (params.query?.trim()) {
    searchParams.set('q', params.query.trim());
  }

  const queryString = searchParams.toString();
  const path = queryString ? `/tools?${queryString}` : '/tools';

  try {
    const response = await apiRequest<AITool[]>(path);
    return response.data;
  } catch {
    return [...INITIAL_AI_TOOLS];
  }
}

export async function getToolById(toolId: string): Promise<AITool | undefined> {
  try {
    const response = await apiRequest<AITool>(`/tools/${encodeURIComponent(toolId)}`);
    return response.data;
  } catch {
    return INITIAL_AI_TOOLS.find((tool) => tool.id === toolId);
  }
}

export async function recommendTools(answer: AdvisorAnswer): Promise<AITool[]> {
  try {
    const response = await apiRequest<AITool[]>('/advisor/recommendations', {
      method: 'POST',
      body: JSON.stringify(answer),
    });
    return response.data;
  } catch {
    return [...INITIAL_AI_TOOLS];
  }
}
