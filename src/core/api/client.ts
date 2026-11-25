import { ApiError, isApiError } from './api-error';
import { NETWORK_ERROR_MESSAGE, TIMEOUT_ERROR_MESSAGE } from './messages';
import { readResponse } from './read-response';
import { buildHeaders, buildUrl } from './request-parts';
import type { ApiClient, ApiSuccess, GetToken, HttpMethod, RequestOptions } from './types';

export const REQUEST_TIMEOUT_MS = 15_000;

// El plazo cubre la respuesta completa: encabezados y lectura del cuerpo.
async function fetchAndRead<T>(url: string, init: RequestInit): Promise<ApiSuccess<T>> {
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, { ...init, signal: controller.signal });
    return await readResponse<T>(response);
  } catch (error) {
    if (isApiError(error)) {
      throw error;
    }
    const message = timedOut ? TIMEOUT_ERROR_MESSAGE : NETWORK_ERROR_MESSAGE;
    throw new ApiError({ status: null, message, isNetworkError: true });
  } finally {
    clearTimeout(timer);
  }
}

export function createApiClient(getToken: GetToken): ApiClient {
  async function request<T>(method: HttpMethod, path: string, options: RequestOptions = {}) {
    const { query, body, authenticated = true } = options;
    const token = authenticated ? await getToken() : null;
    return fetchAndRead<T>(buildUrl(path, query), {
      method,
      headers: buildHeaders(token),
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  }

  return { request };
}
