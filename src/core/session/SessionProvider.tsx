import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import { configureApi } from '../api';
import { decideAuth, type AuthResult } from './auth-result';
import { NOT_MEMBER_MESSAGE, SAVE_FAILED_MESSAGE } from './messages';
import { restoreSession } from './restore-session';
import { createSessionApiConfig } from './session-api-config';
import {
  initialSessionState,
  sessionReducer,
  type SessionState,
  type SignOutReason,
} from './session-state';
import { clearTokenQuietly, saveToken } from './token-storage';

export type StartSessionResult = { accepted: true } | { accepted: false; message: string };

type SessionContextValue = {
  state: SessionState;
  startSession: (result: AuthResult) => Promise<StartSessionResult>;
  endSession: (reason?: SignOutReason) => Promise<void>;
  completePasswordChange: () => void;
  retryRestore: () => void;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(sessionReducer, initialSessionState);

  // Se configura durante el render y no en un efecto: los efectos de los hijos corren antes que los
  // del padre y podrían pedir datos con la API aún sin configurar. useMemo también se vuelve a
  // ejecutar tras una recarga en caliente, que reinicia el módulo de la API.
  // `dispatch` es estable, así que en la práctica solo se configura una vez por montaje.
  useMemo(() => configureApi(createSessionApiConfig(dispatch)), [dispatch]);

  useEffect(() => {
    void restoreSession(dispatch);
  }, []);

  const startSession = useCallback(async (result: AuthResult): Promise<StartSessionResult> => {
    const decision = decideAuth(result);
    if (decision === 'rejected') {
      // Descartar el token de forma explícita: una cuenta que no es de socio no deja nada guardado.
      await clearTokenQuietly();
      return { accepted: false, message: NOT_MEMBER_MESSAGE };
    }
    try {
      await saveToken(result.token);
    } catch {
      return { accepted: false, message: SAVE_FAILED_MESSAGE };
    }
    dispatch({ type: 'session-started', status: decision });
    return { accepted: true };
  }, []);

  const endSession = useCallback(async (reason?: SignOutReason) => {
    await clearTokenQuietly();
    dispatch({ type: 'session-ended', reason });
  }, []);

  const completePasswordChange = useCallback(() => {
    dispatch({ type: 'password-changed' });
  }, []);

  const retryRestore = useCallback(() => {
    dispatch({ type: 'restore-retried' });
    void restoreSession(dispatch);
  }, []);

  const value = useMemo(
    () => ({ state, startSession, endSession, completePasswordChange, retryRestore }),
    [state, startSession, endSession, completePasswordChange, retryRestore],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const value = useContext(SessionContext);
  if (value === null) {
    throw new Error('useSession debe usarse dentro de SessionProvider');
  }
  return value;
}
