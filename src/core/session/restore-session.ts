import type { Dispatch } from 'react';

import { actionFromRestore } from './refresh-outcome';
import { renewSession } from './renew-session';
import type { SessionAction } from './session-state';
import { getStoredToken } from './token-storage';

// Arranque: sin token se va al login; con token se renueva (el 401 aquí lleva al login sin error).
export async function restoreSession(dispatch: Dispatch<SessionAction>): Promise<void> {
  const token = await getStoredToken();
  if (token === null) {
    dispatch({ type: 'restore-rejected' });
    return;
  }
  const outcome = await renewSession();
  dispatch(actionFromRestore(outcome));
}
