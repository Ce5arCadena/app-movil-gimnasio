import { QueryClient } from '@tanstack/react-query';

import { isApiError } from '../api';

const MAX_RETRIES = 1;
const FIRST_SERVER_ERROR_STATUS = 500;

// Por defecto TanStack reintenta 3 veces cualquier fallo, también un 4xx o un 429, que no se arreglan
// repitiendo (el 401 ya lo resuelve el cliente HTTP). Solo vale la pena repetir una vez lo que puede
// ser pasajero: sin respuesta (red caída, espera agotada o renovación no disponible) y los 5xx.
function shouldRetry(failureCount: number, error: Error): boolean {
  if (failureCount >= MAX_RETRIES || !isApiError(error)) {
    return false;
  }
  return error.status === null || error.status >= FIRST_SERVER_ERROR_STATUS;
}

export const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: shouldRetry } },
});
