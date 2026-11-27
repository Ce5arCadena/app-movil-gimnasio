export { api, configureApi } from './api';
// Cliente base sin reglas: la sesión lo usa para POST /auth/refresh sin recursión.
export { createApiClient, REQUEST_TIMEOUT_MS } from './client';
export { ApiError, getFirstFieldError, isApiError } from './api-error';
export { NETWORK_ERROR_MESSAGE } from './messages';
// Reglas de acceso que la sesión reutiliza para interpretar la respuesta de /auth/refresh.
export { isAccessDisabled } from './session-rules';
export type {
  ApiClient,
  ApiConfig,
  ApiSuccess,
  FieldErrors,
  GetToken,
  HttpMethod,
  QueryParams,
  RefreshResult,
  RequestOptions,
  SessionEndReason,
} from './types';
