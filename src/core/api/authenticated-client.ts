import { createApiClient } from './client';
import {
  createRefreshNetworkError,
  isAccessDisabled,
  isPasswordChangeRequired,
  isUnauthorized,
} from './session-rules';
import { createSharedRefresh } from './shared-refresh';
import type { ApiClient, ApiConfig, HttpMethod, RequestOptions } from './types';

export function createAuthenticatedClient(config: ApiConfig): ApiClient {
  const { getToken, onSessionEnded, onPasswordChangeRequired } = config;
  const refresh = createSharedRefresh(config.refreshSession);

  // Cada intento usa un cliente base con el token fijo, para saber con cuál falló.
  function send<T>(
    method: HttpMethod,
    path: string,
    options: RequestOptions,
    token: string | null,
  ) {
    return createApiClient(async () => token).request<T>(method, path, options);
  }

  async function sendApplyingAccessRules<T>(
    method: HttpMethod,
    path: string,
    options: RequestOptions,
    token: string | null,
  ) {
    try {
      return await send<T>(method, path, options, token);
    } catch (error) {
      if (isPasswordChangeRequired(error)) {
        onPasswordChangeRequired();
      } else if (isAccessDisabled(error)) {
        onSessionEnded('disabled');
      }
      throw error;
    }
  }

  async function retryWithNewToken<T>(method: HttpMethod, path: string, options: RequestOptions) {
    const newToken = await getToken();
    try {
      return await sendApplyingAccessRules<T>(method, path, options, newToken);
    } catch (error) {
      if (isUnauthorized(error)) {
        onSessionEnded('unauthorized');
      }
      throw error;
    }
  }

  async function recoverFromUnauthorized<T>(
    method: HttpMethod,
    path: string,
    options: RequestOptions,
    usedToken: string | null,
    originalError: Error,
  ) {
    const currentToken = await getToken();
    if (currentToken === null) {
      throw originalError;
    }
    // Otra petición ya renovó mientras esta esperaba: basta con repetir.
    if (currentToken !== usedToken) {
      return retryWithNewToken<T>(method, path, options);
    }

    const result = await refresh();
    if (result === 'network-error') {
      throw createRefreshNetworkError();
    }
    if (result === 'rejected') {
      onSessionEnded('unauthorized');
      throw originalError;
    }
    return retryWithNewToken<T>(method, path, options);
  }

  async function request<T>(method: HttpMethod, path: string, options: RequestOptions = {}) {
    if (options.authenticated === false) {
      return send<T>(method, path, options, null);
    }

    const token = await getToken();
    try {
      return await sendApplyingAccessRules<T>(method, path, options, token);
    } catch (error) {
      if (!isUnauthorized(error)) {
        throw error;
      }
      return recoverFromUnauthorized<T>(method, path, options, token, error);
    }
  }

  return { request };
}
