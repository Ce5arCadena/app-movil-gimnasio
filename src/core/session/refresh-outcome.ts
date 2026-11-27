import { isAccessDisabled, isApiError, type SessionEndReason } from '../api';
import type { AcceptedDecision } from './auth-result';
import { SERVER_UNAVAILABLE_MESSAGE } from './messages';
import type { SessionAction } from './session-state';

export type RefreshOutcome =
  | { result: 'refreshed'; decision: AcceptedDecision }
  | { result: 'rejected'; reason: SessionEndReason }
  // `message` es lo que se le dice al socio si esto ocurre al arrancar.
  | { result: 'network-error'; message: string };

const UNAUTHORIZED_STATUS = 401;
const FORBIDDEN_STATUS = 403;
const TOO_MANY_REQUESTS_STATUS = 429;

// El mensaje del error solo es fiel si falló la red o si hay que esperar (429).
function connectionErrorMessage(error: unknown): string {
  if (isApiError(error) && (error.isNetworkError || error.status === TOO_MANY_REQUESTS_STATUS)) {
    return error.message;
  }
  return SERVER_UNAVAILABLE_MESSAGE;
}

// Solo un 401/403 prueba que la sesión terminó. Cualquier otro fallo (sin red, 5xx, respuesta
// inesperada) no dice nada sobre la sesión, así que no la cierra: se trata como error de conexión.
export function outcomeFromRefreshError(error: unknown): RefreshOutcome {
  const connectionError: RefreshOutcome = {
    result: 'network-error',
    message: connectionErrorMessage(error),
  };
  if (!isApiError(error) || error.isNetworkError) {
    return connectionError;
  }
  if (isAccessDisabled(error)) {
    return { result: 'rejected', reason: 'disabled' };
  }
  if (error.status === UNAUTHORIZED_STATUS || error.status === FORBIDDEN_STATUS) {
    return { result: 'rejected', reason: 'unauthorized' };
  }
  return connectionError;
}

// Qué le pasa al estado cuando la renovación de arranque termina.
export function actionFromRestore(outcome: RefreshOutcome): SessionAction {
  switch (outcome.result) {
    case 'refreshed':
      return { type: 'restore-succeeded', status: outcome.decision };
    case 'rejected':
      return { type: 'restore-rejected', reason: outcome.reason };
    case 'network-error':
      return { type: 'connection-failed', message: outcome.message };
  }
}
