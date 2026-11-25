import { createAuthenticatedClient } from './authenticated-client';
import { API_NOT_CONFIGURED_MESSAGE } from './messages';
import type { ApiClient, ApiConfig, HttpMethod, RequestOptions } from './types';

let configuredClient: ApiClient | null = null;

// La sesión la llama una vez al arrancar, antes de cualquier petición.
export function configureApi(config: ApiConfig): void {
  configuredClient = createAuthenticatedClient(config);
}

async function request<T>(method: HttpMethod, path: string, options?: RequestOptions) {
  if (configuredClient === null) {
    throw new Error(API_NOT_CONFIGURED_MESSAGE);
  }
  return configuredClient.request<T>(method, path, options);
}

export const api: ApiClient = { request };
