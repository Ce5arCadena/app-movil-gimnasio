import type { FieldErrors } from './types';

type ApiErrorParams = {
  // null cuando no hubo respuesta (red caída o espera agotada).
  status: number | null;
  message: string;
  code?: string;
  fieldErrors?: FieldErrors;
  isNetworkError?: boolean;
};

export class ApiError extends Error {
  readonly status: number | null;
  readonly code: string | undefined;
  readonly fieldErrors: FieldErrors;
  readonly isNetworkError: boolean;

  constructor({ status, message, code, fieldErrors = {}, isNetworkError = false }: ApiErrorParams) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
    this.isNetworkError = isNetworkError;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError || (error instanceof Error && error.name === 'ApiError');
}

export function getFirstFieldError(fieldErrors: FieldErrors, field: string): string | undefined {
  return fieldErrors[field]?.[0];
}
