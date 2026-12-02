import { ApiError, isAccessDisabled, isApiError, type SessionEndReason } from '../api';
import type { AcceptedDecision } from './auth-result';
import { SERVER_UNAVAILABLE_MESSAGE } from './messages';
import type { SessionAction } from './session-state';

export type RefreshOutcome =
  | { result: 'refreshed'; decision: AcceptedDecision }
  | { result: 'rejected'; reason: SessionEndReason }
  // El mensaje de `error` es lo que se le dice al socio, al arrancar o durante el uso.
  | { result: 'unavailable'; error: ApiError };

const UNAUTHORIZED_STATUS = 401;
const FORBIDDEN_STATUS = 403;
const TOO_MANY_REQUESTS_STATUS = 429;

// El mensaje del error solo es fiel si falló la red o si hay que esperar (429). El resto se
// reemplaza por uno neutro, sin errores por campo: hablarían de la renovación, no del formulario.
function toUnavailableError(error: unknown): ApiError {
  if (!isApiError(error)) {
    return new ApiError({ status: null, message: SERVER_UNAVAILABLE_MESSAGE });
  }
  if (error.isNetworkError || error.status === TOO_MANY_REQUESTS_STATUS) {
    return error;
  }
  return new ApiError({ status: error.status, message: SERVER_UNAVAILABLE_MESSAGE });
}

function unavailableOutcome(error: unknown): RefreshOutcome {
  return { result: 'unavailable', error: toUnavailableError(error) };
}

// Solo un 401/403 prueba que la sesión terminó. Cualquier otro fallo (sin red, 5xx, respuesta
// inesperada) no dice nada sobre la sesión, así que no la cierra: la renovación no está disponible.
export function outcomeFromRefreshError(error: unknown): RefreshOutcome {
  if (!isApiError(error) || error.isNetworkError) {
    return unavailableOutcome(error);
  }
  if (isAccessDisabled(error)) {
    return { result: 'rejected', reason: 'disabled' };
  }
  if (error.status === UNAUTHORIZED_STATUS || error.status === FORBIDDEN_STATUS) {
    return { result: 'rejected', reason: 'unauthorized' };
  }
  return unavailableOutcome(error);
}

// Qué le pasa al estado cuando la renovación de arranque termina.
export function actionFromRestore(outcome: RefreshOutcome): SessionAction {
  switch (outcome.result) {
    case 'refreshed':
      return { type: 'restore-succeeded', status: outcome.decision };
    case 'rejected':
      return { type: 'restore-rejected', reason: outcome.reason };
    case 'unavailable':
      return { type: 'connection-failed', message: outcome.error.message };
  }
}
