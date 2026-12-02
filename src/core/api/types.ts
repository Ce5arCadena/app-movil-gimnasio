import type { ApiError } from './api-error';

export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export type QueryParams = Record<string, string | number | undefined>;

export type FieldErrors = Record<string, string[]>;

// Forma de los endpoints de datos. login y refresh no la siguen: responden con sus campos arriba.
export type ApiSuccess<T> = {
  status: 'success';
  message: string;
  data: T;
};

export type RequestOptions = {
  query?: QueryParams;
  body?: object;
  // Por defecto true. Las rutas públicas (login, forgot/reset-password, access-requests) pasan false.
  authenticated?: boolean;
};

export type GetToken = () => Promise<string | null>;

export type ApiClient = {
  // TBody es el cuerpo completo de la respuesta, p. ej. ApiSuccess<Membership>.
  request: <TBody>(method: HttpMethod, path: string, options?: RequestOptions) => Promise<TBody>;
};

export type RefreshResult =
  | { result: 'refreshed' }
  | { result: 'rejected' }
  // No se pudo renovar, pero la sesión sigue en pie. `error` es lo que recibe quien hizo la petición.
  | { result: 'unavailable'; error: ApiError };

export type SessionEndReason = 'unauthorized' | 'disabled';

// Lo que la sesión le entrega al cliente: el cliente no conoce pantallas, solo avisa por estos callbacks.
export type ApiConfig = {
  getToken: GetToken;
  // Renueva el token y lo guarda donde getToken lo lea. No debe lanzar.
  refreshSession: () => Promise<RefreshResult>;
  onSessionEnded: (reason: SessionEndReason) => void;
  onPasswordChangeRequired: () => void;
};
