import { createApiClient } from '../api';
import { decideAuth, type AuthResult } from './auth-result';
import { outcomeFromRefreshError, type RefreshOutcome } from './refresh-outcome';
import {
  clearTokenQuietly,
  getStoreVersion,
  getStoredToken,
  saveTokenSince,
} from './token-storage';

const REFRESH_PATH = '/auth/refresh';

const REJECTED_UNAUTHORIZED: RefreshOutcome = { result: 'rejected', reason: 'unauthorized' };

// El token nuevo se guarda antes de devolver "refreshed": el anterior ya quedó invalidado.
// Si el almacén cambió durante la espera (p. ej. el usuario cerró sesión), el token nuevo se descarta:
// el resultado es "rechazada" para que nadie reabra la sesión. El estado ya lo decidió quien la cerró.
async function acceptRenewedSession(
  result: AuthResult,
  versionAtStart: number,
): Promise<RefreshOutcome> {
  const decision = decideAuth(result);
  if (decision === 'rejected') {
    await clearTokenQuietly();
    return REJECTED_UNAUTHORIZED;
  }
  try {
    const saved = await saveTokenSince(versionAtStart, result.token);
    if (!saved) {
      return REJECTED_UNAUTHORIZED;
    }
  } catch {
    // Sin poder guardar el token nuevo, el viejo ya no sirve: la sesión no se puede sostener.
    await clearTokenQuietly();
    return REJECTED_UNAUTHORIZED;
  }
  return { result: 'refreshed', decision };
}

// Usa el cliente base (no `api`) para que un 401 aquí no dispare otra renovación.
async function requestRenewal(): Promise<RefreshOutcome> {
  const versionAtStart = getStoreVersion();
  try {
    const client = createApiClient(getStoredToken);
    const response = await client.request<AuthResult>('POST', REFRESH_PATH);
    return await acceptRenewedSession(response.data, versionAtStart);
  } catch (error) {
    const outcome = outcomeFromRefreshError(error);
    if (outcome.result === 'rejected') {
      await clearTokenQuietly();
    }
    return outcome;
  }
}

let inFlight: Promise<RefreshOutcome> | null = null;

// Una sola renovación a la vez, venga del cliente de la API o del arranque: renovar invalida el
// token anterior, así que dos renovaciones simultáneas harían fallar a la segunda. No lanza nunca.
export function renewSession(): Promise<RefreshOutcome> {
  if (inFlight === null) {
    inFlight = requestRenewal().finally(() => {
      inFlight = null;
    });
  }
  return inFlight;
}
