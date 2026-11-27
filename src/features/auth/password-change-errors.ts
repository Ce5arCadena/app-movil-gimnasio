import { getBrokenPasswordRules, PASSWORD_MISMATCH_MESSAGE, passwordsMatch } from '@/shared/lib';

import { dropOutdatedErrors, type FormState } from './form-state';
import {
  CONFIRMATION_REQUIRED_MESSAGE,
  CURRENT_PASSWORD_REQUIRED_MESSAGE,
  NEW_PASSWORD_REQUIRED_MESSAGE,
} from './messages';
import type { PasswordChange, PasswordChangeErrors } from './types';

function findMissingFields(change: PasswordChange): PasswordChangeErrors {
  const errors: PasswordChangeErrors = {};
  if (change.current_password === '') {
    errors.current_password = CURRENT_PASSWORD_REQUIRED_MESSAGE;
  }
  if (change.password === '') {
    errors.password = NEW_PASSWORD_REQUIRED_MESSAGE;
  }
  if (change.password_confirmation === '') {
    errors.password_confirmation = CONFIRMATION_REQUIRED_MESSAGE;
  }
  return errors;
}

// Solo juzga lo ya escrito; los campos vacíos son cosa de findMissingFields.
// La contraseña actual no se valida contra la política: solo el servidor sabe si es correcta.
function findInvalidFields({
  password,
  password_confirmation,
}: PasswordChange): PasswordChangeErrors {
  const errors: PasswordChangeErrors = {};
  const brokenRule = getBrokenPasswordRules(password)[0];
  if (password !== '' && brokenRule) {
    errors.password = brokenRule.message;
  }
  if (password_confirmation !== '' && !passwordsMatch(password, password_confirmation)) {
    errors.password_confirmation = PASSWORD_MISMATCH_MESSAGE;
  }
  return errors;
}

// Avisa antes de enviar; el servidor vuelve a validar y además compara con la actual.
export function validatePasswordChange(change: PasswordChange): PasswordChangeErrors {
  return { ...findMissingFields(change), ...findInvalidFields(change) };
}

// Qué errores se ven al cambiar la contraseña. Lo escrito se juzga al momento; lo obligatorio
// no se reclama antes del primer intento.
export function getVisiblePasswordChangeErrors(
  form: FormState<keyof PasswordChange>,
  serverErrors: PasswordChangeErrors,
  submissionId: number,
): PasswordChangeErrors {
  return {
    ...dropOutdatedErrors(form, serverErrors, submissionId),
    ...(form.hasTriedSubmit ? findMissingFields(form.values) : {}),
    ...findInvalidFields(form.values),
  };
}
