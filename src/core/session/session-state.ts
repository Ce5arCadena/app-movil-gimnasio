import type { SessionEndReason } from '../api';
import type { AcceptedDecision } from './auth-result';
import {
  ACCESS_ALREADY_RELEASED_NOTICE,
  ACCESS_DISABLED_NOTICE,
  ACCESS_RELEASED_NOTICE,
} from './messages';

// Las de la API las detecta el cliente HTTP; las otras vienen de "Liberar mi acceso".
export type SignOutReason = SessionEndReason | 'released' | 'already-released';

// Lo que el login explica cuando la sesión no terminó con un simple "Cerrar sesión".
type SignedOutNotice = { tone: 'info' | 'success' | 'warning'; message: string };

const SIGNED_OUT_NOTICES: Partial<Record<SignOutReason, SignedOutNotice>> = {
  disabled: { tone: 'warning', message: ACCESS_DISABLED_NOTICE },
  released: { tone: 'success', message: ACCESS_RELEASED_NOTICE },
  'already-released': { tone: 'info', message: ACCESS_ALREADY_RELEASED_NOTICE },
};

export type SessionState =
  | { status: 'loading' }
  // El arranque no pudo contactar al servidor: la sesión se conserva y se ofrece reintentar.
  | { status: 'connection-error'; message: string }
  | { status: 'signed-out'; notice?: SignedOutNotice }
  | { status: 'must-change-password' }
  | { status: 'signed-in' };

export type SessionAction =
  | { type: 'session-started'; status: AcceptedDecision }
  // Resultado del arranque: solo cuenta si la app sigue en "loading" (nada más ocurrió mientras tanto).
  | { type: 'restore-succeeded'; status: AcceptedDecision }
  | { type: 'restore-rejected'; reason?: SessionEndReason }
  | { type: 'session-ended'; reason?: SignOutReason }
  | { type: 'password-changed' }
  | { type: 'password-change-required' }
  | { type: 'connection-failed'; message: string }
  | { type: 'restore-retried' };

// La app arranca en "loading": hasta restaurar la sesión no se sabe si hay una válida guardada.
export const initialSessionState: SessionState = { status: 'loading' };

function signedOutBecause(reason: SignOutReason | undefined): SessionState {
  if (reason === undefined) {
    return { status: 'signed-out' };
  }
  return { status: 'signed-out', notice: SIGNED_OUT_NOTICES[reason] };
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
      // Salvo "released": otra petición en curso puede recibir "disabled" justo por esa liberación.
      if (state.status === 'signed-out' && action.reason !== 'released') {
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
