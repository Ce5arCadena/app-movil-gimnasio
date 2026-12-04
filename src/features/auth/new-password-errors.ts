import { getBrokenPasswordRules, PASSWORD_MISMATCH_MESSAGE, passwordsMatch } from '@/shared/lib';

import { dropOutdatedErrors, type FormState } from './form-state';
import { CONFIRMATION_REQUIRED_MESSAGE, NEW_PASSWORD_REQUIRED_MESSAGE } from './messages';
import type { NewPassword, NewPasswordErrors } from './types';

export function findMissingNewPassword({
  password,
  password_confirmation,
}: NewPassword): NewPasswordErrors {
  const errors: NewPasswordErrors = {};
  if (password === '') {
    errors.password = NEW_PASSWORD_REQUIRED_MESSAGE;
  }
  if (password_confirmation === '') {
    errors.password_confirmation = CONFIRMATION_REQUIRED_MESSAGE;
  }
  return errors;
}

// Solo juzgan lo ya escrito; los campos vacíos son cosa de findMissingNewPassword.
function findWeakPassword({ password }: NewPassword): NewPasswordErrors {
  const brokenRule = getBrokenPasswordRules(password)[0];
  if (password !== '' && brokenRule) {
    return { password: brokenRule.message };
  }
  return {};
}

function findMismatch({ password, password_confirmation }: NewPassword): NewPasswordErrors {
  if (password_confirmation !== '' && !passwordsMatch(password, password_confirmation)) {
    return { password_confirmation: PASSWORD_MISMATCH_MESSAGE };
  }
  return {};
}

// Avisa antes de enviar; el servidor vuelve a validar.
export function validateNewPassword(newPassword: NewPassword): NewPasswordErrors {
  return {
    ...findMissingNewPassword(newPassword),
    ...findWeakPassword(newPassword),
    ...findMismatch(newPassword),
  };
}

// Lo escrito que se juzga al momento. Las reglas de la contraseña las va marcando la lista de
// requisitos mientras se escribe; el campo solo las nombra cuando un envío las incumple.
export function findInvalidNewPassword(
  newPassword: NewPassword,
  hasTriedSubmit: boolean,
): NewPasswordErrors {
  return {
    ...(hasTriedSubmit ? findWeakPassword(newPassword) : {}),
    ...findMismatch(newPassword),
  };
}

// Qué errores se ven al crear la contraseña. Lo escrito se juzga al momento; lo obligatorio
// no se reclama antes del primer intento.
export function getVisibleNewPasswordErrors(
  form: FormState<keyof NewPassword>,
  serverErrors: NewPasswordErrors,
  submissionId: number,
): NewPasswordErrors {
  return {
    ...dropOutdatedErrors(form, serverErrors, submissionId),
    ...(form.hasTriedSubmit ? findMissingNewPassword(form.values) : {}),
    ...findInvalidNewPassword(form.values, form.hasTriedSubmit),
  };
}
