import { isAccessDisabled, isApiError, type SessionEndReason } from '../api';
import type { AcceptedDecision } from './auth-result';
import type { SessionAction } from './session-state';

export type RefreshOutcome =
  | { result: 'refreshed'; decision: AcceptedDecision }
  | { result: 'rejected'; reason: SessionEndReason }
  | { result: 'network-error' };

const UNAUTHORIZED_STATUS = 401;
const FORBIDDEN_STATUS = 403;

// Solo un 401/403 prueba que la sesión terminó. Cualquier otro fallo (sin red, 5xx, respuesta
// inesperada) no dice nada sobre la sesión, así que no la cierra: se trata como error de conexión.
export function outcomeFromRefreshError(error: unknown): RefreshOutcome {
  if (!isApiError(error) || error.isNetworkError) {
    return { result: 'network-error' };
  }
  if (isAccessDisabled(error)) {
    return { result: 'rejected', reason: 'disabled' };
  }
  if (error.status === UNAUTHORIZED_STATUS || error.status === FORBIDDEN_STATUS) {
    return { result: 'rejected', reason: 'unauthorized' };
  }
  return { result: 'network-error' };
}

// Qué le pasa al estado cuando la renovación de arranque termina.
export function actionFromRestore(outcome: RefreshOutcome): SessionAction {
  switch (outcome.result) {
    case 'refreshed':
      return { type: 'restore-succeeded', status: outcome.decision };
    case 'rejected':
      return { type: 'restore-rejected', reason: outcome.reason };
    case 'network-error':
      return { type: 'connection-failed' };
  }
}
