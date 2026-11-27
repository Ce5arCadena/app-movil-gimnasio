import { getFirstFieldError, isApiError } from './api-error';
import { UNEXPECTED_ERROR_MESSAGE } from './messages';

type GeneralError = {
  // Error que no pertenece a ningún campo del formulario.
  general?: string;
};

export type FormErrors<TField extends string> = Partial<Record<TField, string>> & GeneralError;

export function hasFormErrors(errors: object): boolean {
  return Object.keys(errors).length > 0;
}

// TypeScript no acepta un literal `{ general }` mientras el nombre de los campos es genérico.
function withGeneralError<TErrors extends object>(errors: TErrors, general: string) {
  return { ...errors, general };
}

// Reparte el fallo de un envío: cada error 422 va a su campo y, si ninguno es de este
// formulario, se muestra el mensaje general.
export function toFormErrors<TField extends string>(
  failure: Error,
  fields: readonly TField[],
): FormErrors<TField> {
  const fieldErrors: Partial<Record<TField, string>> = {};
  if (!isApiError(failure)) {
    return withGeneralError(fieldErrors, UNEXPECTED_ERROR_MESSAGE);
  }
  for (const field of fields) {
    const message = getFirstFieldError(failure.fieldErrors, field);
    if (message !== undefined) {
      fieldErrors[field] = message;
    }
  }
  if (!hasFormErrors(fieldErrors)) {
    return withGeneralError(fieldErrors, failure.message);
  }
  return fieldErrors;
}
