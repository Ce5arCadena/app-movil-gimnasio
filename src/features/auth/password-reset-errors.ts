import { isApiError, toFormErrors } from '@/core/api';

import { DAMAGED_LINK_EXPLANATION, EXPIRED_LINK_EXPLANATION } from './messages';
import type { LinkProblem, NewPasswordErrors } from './types';

// Con 400 la API avisa que el enlace no es válido o ya expiró (contrato 1.2).
const INVALID_LINK_STATUS = 400;

// Un fallo que reintentar no arregla, porque lo rechazado viene del enlace.
export function findLinkProblem(failure: Error | null): LinkProblem | undefined {
  if (!isApiError(failure)) {
    return undefined;
  }
  if (failure.status === INVALID_LINK_STATUS) {
    return { kind: 'expired', message: failure.message, explanation: EXPIRED_LINK_EXPLANATION };
  }
  // token y email no tienen campo en el formulario donde mostrar su error.
  const linkError = failure.fieldErrors.token?.[0] ?? failure.fieldErrors.email?.[0];
  if (linkError !== undefined) {
    return { kind: 'damaged', message: linkError, explanation: DAMAGED_LINK_EXPLANATION };
  }
  return undefined;
}

export function toPasswordResetErrors(failure: Error | null): NewPasswordErrors {
  if (failure === null) {
    return {};
  }
  return toFormErrors(failure, ['password', 'password_confirmation']);
}
