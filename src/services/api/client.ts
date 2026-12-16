import type { ApiError, ApiResponse } from '@/types/api/common';

interface ApiConfig {
  baseUrl: string;
  timeoutMs: number;
}

function getApiConfig(): ApiConfig {
  const rawUrl = process.env.EXPO_PUBLIC_API_URL?.trim() || 'https://api.ejemplo-aidea.com/v1';
  const baseUrl = rawUrl.replace(/\/+$/, '');
  const parsedTimeout = Number(process.env.EXPO_PUBLIC_API_TIMEOUT);
  const timeoutMs = Number.isFinite(parsedTimeout) && parsedTimeout > 0 ? parsedTimeout : 15000;

  return { baseUrl, timeoutMs };
}

export class ApiClientError extends Error implements ApiError {
  statusCode: number;
  code: string;
  details?: Record<string, string>;

  constructor(error: ApiError) {
    super(error.message);
    this.name = 'ApiClientError';
    this.statusCode = error.statusCode;
    this.code = error.code;
    this.details = error.details;
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<ApiResponse<T>> {
  const { baseUrl, timeoutMs } = getApiConfig();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${baseUrl}${normalizedPath}`, {
      ...init,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...init.headers,
      },
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      throw new ApiClientError({
        statusCode: response.status,
        code: payload?.code ?? `HTTP_${response.status}`,
        message: payload?.message ?? 'Error al comunicar con el servidor de Aidea.',
        details: payload?.details,
      });
    }

    if (payload && typeof payload === 'object' && 'data' in payload && 'timestamp' in payload) {
      return payload as ApiResponse<T>;
    }

    return {
      data: payload as T,
      timestamp: new Date().toISOString(),
    };
  } catch (err) {
    if (err instanceof ApiClientError) {
      throw err;
    }

    if (err instanceof Error && err.name === 'AbortError') {
      throw new ApiClientError({
        statusCode: 408,
        code: 'REQUEST_TIMEOUT',
        message: 'La petición ha tardado demasiado en responder.',
      });
    }

    throw new ApiClientError({
      statusCode: 0,
      code: 'NETWORK_ERROR',
      message: 'No se ha podido conectar con el servicio. Revisa tu conexión.',
    });
  } finally {
    clearTimeout(timeoutId);
  }
}
