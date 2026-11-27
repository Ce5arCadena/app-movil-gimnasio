import { toFormErrors } from '@/core/api';
import type { StartSessionResult } from '@/core/session';

import { dropOutdatedErrors, type FormState } from './form-state';
import { EMAIL_REQUIRED_MESSAGE, PASSWORD_REQUIRED_MESSAGE } from './messages';
import type { LoginCredentials, LoginErrors } from './types';

// Solo exige que haya algo escrito: el formato y la política los valida el servidor.
export function findMissingFields({ email, password }: LoginCredentials): LoginErrors {
  const errors: LoginErrors = {};
  if (email.trim() === '') {
    errors.email = EMAIL_REQUIRED_MESSAGE;
  }
  if (password === '') {
    errors.password = PASSWORD_REQUIRED_MESSAGE;
  }
  return errors;
}

// Qué errores se ven en el login. Lo obligatorio no se reclama antes del primer intento.
export function getVisibleLoginErrors(
  form: FormState<keyof LoginCredentials>,
  serverErrors: LoginErrors,
  submissionId: number,
): LoginErrors {
  return {
    ...dropOutdatedErrors(form, serverErrors, submissionId),
    ...(form.hasTriedSubmit ? findMissingFields(form.values) : {}),
  };
}

// Traduce lo que dejó el envío: una petición fallida o una sesión que la app no aceptó.
export function toLoginErrors(
  failure: Error | null,
  result: StartSessionResult | undefined,
): LoginErrors {
  if (failure !== null) {
    return toFormErrors(failure, ['email', 'password']);
  }
  if (result && !result.accepted) {
    return { general: result.message };
  }
  return {};
}
