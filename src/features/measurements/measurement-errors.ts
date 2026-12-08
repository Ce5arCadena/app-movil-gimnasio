import { isApiError, toFormErrors, type FormErrors } from '@/core/api';

import { MEASUREMENT_METRICS } from './types';

// 'measurements' es el error de "al menos una medida", que no pertenece a un solo campo.
export const MEASUREMENT_ERROR_FIELDS = [
  'measured_at',
  ...MEASUREMENT_METRICS,
  'notes',
  'measurements',
] as const;

export type MeasurementErrorField = (typeof MEASUREMENT_ERROR_FIELDS)[number];

export type MeasurementErrors = FormErrors<MeasurementErrorField>;

/** Reparte el fallo de un envío entre los campos del formulario; sin fallo no hay errores. */
export function toMeasurementErrors(failure: Error | null): MeasurementErrors {
  if (failure === null) {
    return {};
  }
  return toFormErrors(failure, MEASUREMENT_ERROR_FIELDS);
}

const NOT_FOUND_STATUS = 404;

/** Una toma que ya no existe o que no es del socio (por ejemplo, la registró el gimnasio). */
export function isNotFoundError(failure: Error): boolean {
  return isApiError(failure) && failure.status === NOT_FOUND_STATUS;
}

/**
 * Un error del servidor habla de lo que se envió: deja de valer cuando se modifica su campo,
 * y el general, cuando se modifica cualquiera.
 */
export function dropEditedErrors(
  errors: MeasurementErrors,
  editedFields: ReadonlySet<MeasurementErrorField>,
): MeasurementErrors {
  if (editedFields.size === 0) {
    return errors;
  }
  const remaining: MeasurementErrors = { ...errors };
  delete remaining.general;
  for (const field of editedFields) {
    delete remaining[field];
  }
  return remaining;
}
