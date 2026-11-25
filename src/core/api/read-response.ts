import { ApiError } from './api-error';
import { INVALID_RESPONSE_MESSAGE, RATE_LIMIT_MESSAGE } from './messages';
import type { ApiSuccess, FieldErrors } from './types';

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// Si leer el texto falla (red caída), el error sube; solo un JSON inválido se tolera.
async function readJson(response: Response): Promise<unknown> {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function toFieldErrors(value: unknown): FieldErrors {
  if (!isRecord(value)) {
    return {};
  }
  // Sin prototipo: una clave '__proto__' del servidor queda como dato y no toca el prototipo.
  const fieldErrors: FieldErrors = Object.create(null);
  for (const [field, messages] of Object.entries(value)) {
    if (Array.isArray(messages)) {
      fieldErrors[field] = messages.filter((item): item is string => typeof item === 'string');
    }
  }
  return fieldErrors;
}

function toApiError(status: number, body: unknown): ApiError {
  if (status === 429) {
    return new ApiError({ status, message: RATE_LIMIT_MESSAGE });
  }
  if (!isRecord(body) || typeof body.message !== 'string') {
    return new ApiError({ status, message: INVALID_RESPONSE_MESSAGE });
  }
  return new ApiError({
    status,
    message: body.message,
    code: typeof body.code === 'string' ? body.code : undefined,
    fieldErrors: toFieldErrors(body.errors),
  });
}

function isSuccessBody<T>(body: unknown): body is ApiSuccess<T> {
  return isRecord(body) && body.status === 'success';
}

export async function readResponse<T>(response: Response): Promise<ApiSuccess<T>> {
  const body = await readJson(response);
  if (!response.ok) {
    throw toApiError(response.status, body);
  }
  if (!isSuccessBody<T>(body)) {
    throw new ApiError({ status: response.status, message: INVALID_RESPONSE_MESSAGE });
  }
  return body;
}
