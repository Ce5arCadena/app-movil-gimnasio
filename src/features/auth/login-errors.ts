import { getFirstFieldError, isApiError } from '@/core/api';
import type { StartSessionResult } from '@/core/session';

import {
  EMAIL_REQUIRED_MESSAGE,
  PASSWORD_REQUIRED_MESSAGE,
  UNEXPECTED_ERROR_MESSAGE,
} from './messages';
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

function errorsFromFailure(failure: Error): LoginErrors {
  if (!isApiError(failure)) {
    return { general: UNEXPECTED_ERROR_MESSAGE };
  }
  const email = getFirstFieldError(failure.fieldErrors, 'email');
  const password = getFirstFieldError(failure.fieldErrors, 'password');
  if (email || password) {
    return { email, password };
  }
  return { general: failure.message };
}

// Traduce lo que dejó el envío: una petición fallida o una sesión que la app no aceptó.
export function toLoginErrors(
  failure: Error | null,
  result: StartSessionResult | undefined,
): LoginErrors {
  if (failure !== null) {
    return errorsFromFailure(failure);
  }
  if (result && !result.accepted) {
    return { general: result.message };
  }
  return {};
}
