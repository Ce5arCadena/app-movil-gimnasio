import { toFormErrors } from '@/core/api';

import { findMissingEmail } from './email-errors';
import { dropOutdatedErrors, type FormState } from './form-state';
import type { PasswordRecovery, PasswordRecoveryErrors } from './types';

// Qué errores se ven al pedir el enlace. Lo obligatorio no se reclama antes del primer intento.
export function getVisiblePasswordRecoveryErrors(
  form: FormState<keyof PasswordRecovery>,
  serverErrors: PasswordRecoveryErrors,
  submissionId: number,
): PasswordRecoveryErrors {
  return {
    ...dropOutdatedErrors(form, serverErrors, submissionId),
    ...(form.hasTriedSubmit ? findMissingEmail(form.values) : {}),
  };
}

export function toPasswordRecoveryErrors(failure: Error | null): PasswordRecoveryErrors {
  if (failure === null) {
    return {};
  }
  return toFormErrors(failure, ['email']);
}
