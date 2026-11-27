import type { SessionEndReason } from '../api';
import type { AcceptedDecision } from './auth-result';
import { ACCESS_DISABLED_NOTICE } from './messages';

export type SessionState =
  | { status: 'loading' }
  // El arranque no pudo contactar al servidor: la sesión se conserva y se ofrece reintentar.
  | { status: 'connection-error'; message: string }
  // `notice` solo existe cuando la sesión se cerró porque el gimnasio deshabilitó al socio.
  | { status: 'signed-out'; notice?: string }
  | { status: 'must-change-password' }
  | { status: 'signed-in' };

export type SessionAction =
  | { type: 'session-started'; status: AcceptedDecision }
  // Resultado del arranque: solo cuenta si la app sigue en "loading" (nada más ocurrió mientras tanto).
  | { type: 'restore-succeeded'; status: AcceptedDecision }
  | { type: 'restore-rejected'; reason?: SessionEndReason }
  | { type: 'session-ended'; reason?: SessionEndReason }
  | { type: 'password-changed' }
  | { type: 'password-change-required' }
  | { type: 'connection-failed'; message: string }
  | { type: 'restore-retried' };

// La app arranca en "loading": hasta restaurar la sesión no se sabe si hay una válida guardada.
export const initialSessionState: SessionState = { status: 'loading' };

function signedOutBecause(reason: SessionEndReason | undefined): SessionState {
  if (reason === 'disabled') {
    return { status: 'signed-out', notice: ACCESS_DISABLED_NOTICE };
  }
  return { status: 'signed-out' };
}

export function sessionReducer(state: SessionState, action: SessionAction): SessionState {
  switch (action.type) {
    case 'session-started':
      // Un inicio de sesión exitoso descarta cualquier aviso anterior.
      return { status: action.status };
    case 'restore-succeeded':
      if (state.status === 'loading') {
        return { status: action.status };
      }
      return state;
    case 'restore-rejected':
      if (state.status === 'loading') {
        return signedOutBecause(action.reason);
      }
      return state;
    case 'session-ended':
      // Idempotente: con varias peticiones fallando a la vez, la primera causa manda y su aviso
      // no se pisa (ni se pierde un "disabled" por un "unauthorized" que llegue después).
      if (state.status === 'signed-out') {
        return state;
      }
      return signedOutBecause(action.reason);
    case 'password-changed':
      // El servidor ya confirmó el cambio; solo tiene sentido si se estaba obligado a hacerlo.
      if (state.status === 'must-change-password') {
        return { status: 'signed-in' };
      }
      return state;
    case 'password-change-required':
      if (state.status === 'signed-in') {
        return { status: 'must-change-password' };
      }
      return state;
    case 'connection-failed':
      if (state.status === 'loading') {
        return { status: 'connection-error', message: action.message };
      }
      return state;
    case 'restore-retried':
      if (state.status === 'connection-error') {
        return { status: 'loading' };
      }
      return state;
  }
}
