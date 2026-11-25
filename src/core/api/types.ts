export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export type QueryParams = Record<string, string | number | undefined>;

export type FieldErrors = Record<string, string[]>;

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
  request: <T>(
    method: HttpMethod,
    path: string,
    options?: RequestOptions,
  ) => Promise<ApiSuccess<T>>;
};

export type RefreshResult = 'refreshed' | 'rejected' | 'network-error';

export type SessionEndReason = 'unauthorized' | 'disabled';

// Lo que la sesión le entrega al cliente: el cliente no conoce pantallas, solo avisa por estos callbacks.
export type ApiConfig = {
  getToken: GetToken;
  // Renueva el token y lo guarda donde getToken lo lea. No debe lanzar.
  refreshSession: () => Promise<RefreshResult>;
  onSessionEnded: (reason: SessionEndReason) => void;
  onPasswordChangeRequired: () => void;
};
