import { dropOutdatedErrors, type FormState } from './form-state';
import { CURRENT_PASSWORD_REQUIRED_MESSAGE } from './messages';
import {
  findInvalidNewPassword,
  findMissingNewPassword,
  validateNewPassword,
} from './new-password-errors';
import type { PasswordChange, PasswordChangeErrors } from './types';

// La contraseña actual no se valida contra la política: solo el servidor sabe si es correcta.
function findMissingCurrentPassword({ current_password }: PasswordChange): PasswordChangeErrors {
  if (current_password === '') {
    return { current_password: CURRENT_PASSWORD_REQUIRED_MESSAGE };
  }
  return {};
}

function findMissingFields(change: PasswordChange): PasswordChangeErrors {
  return { ...findMissingCurrentPassword(change), ...findMissingNewPassword(change) };
}

// Avisa antes de enviar; el servidor vuelve a validar y además compara con la actual.
export function validatePasswordChange(change: PasswordChange): PasswordChangeErrors {
  return { ...findMissingCurrentPassword(change), ...validateNewPassword(change) };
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
    ...findInvalidNewPassword(form.values, form.hasTriedSubmit),
  };
}
