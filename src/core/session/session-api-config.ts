import type { Dispatch } from 'react';

import type { ApiConfig, SessionEndReason } from '../api';
import type { RefreshOutcome } from './refresh-outcome';
import { renewSession } from './renew-session';
import type { SessionAction } from './session-state';
import { clearTokenQuietly, getStoredToken } from './token-storage';

// El token se borra primero (la caché al instante) y el estado cambia al momento: idempotente,
// así que N peticiones fallando a la vez dejan el mismo resultado que una.
function endSessionLocally(dispatch: Dispatch<SessionAction>, reason?: SessionEndReason) {
  void clearTokenQuietly();
  dispatch({ type: 'session-ended', reason });
}

// La renovación ya guardó o descartó el token (renew-session); aquí solo se refleja en el estado.
function reflectRenewal(dispatch: Dispatch<SessionAction>, outcome: RefreshOutcome) {
  if (outcome.result === 'rejected') {
    // Deja constancia del motivo real (p. ej. "disabled") antes de que el cliente avise "unauthorized".
    dispatch({ type: 'session-ended', reason: outcome.reason });
    return;
  }
  if (outcome.result === 'refreshed' && outcome.decision === 'must-change-password') {
    dispatch({ type: 'password-change-required' });
  }
}

export function createSessionApiConfig(dispatch: Dispatch<SessionAction>): ApiConfig {
  return {
    getToken: getStoredToken,
    refreshSession: async () => {
      const outcome = await renewSession();
      reflectRenewal(dispatch, outcome);
      return outcome.result;
    },
    onSessionEnded: (reason) => endSessionLocally(dispatch, reason),
    onPasswordChangeRequired: () => dispatch({ type: 'password-change-required' }),
  };
}
