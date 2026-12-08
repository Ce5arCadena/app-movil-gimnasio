import type { MeasurementErrors } from './measurement-errors';

export const COMPOSITION_METRICS = ['weight_kg', 'resting_heart_rate', 'body_fat_percent'] as const;
export const PERIMETER_METRICS = ['waist_cm', 'chest_cm', 'hips_cm', 'arm_cm', 'thigh_cm'] as const;

// Partes del formulario con campos, en el orden en que se ven.
export type FormSection = 'composition' | 'perimeters' | 'notes';

/**
 * La primera parte del formulario con un error de campo, o null si el error es del aviso de arriba
 * (ninguna medida, fallo general) o de la fecha, que también están al inicio.
 */
export function findFirstErrorSection(errors: MeasurementErrors): FormSection | null {
  const isAtTop =
    errors.general !== undefined ||
    errors.measurements !== undefined ||
    errors.measured_at !== undefined;
  if (isAtTop) {
    return null;
  }
  if (COMPOSITION_METRICS.some((metric) => errors[metric] !== undefined)) {
    return 'composition';
  }
  if (PERIMETER_METRICS.some((metric) => errors[metric] !== undefined)) {
    return 'perimeters';
  }
  return errors.notes === undefined ? null : 'notes';
}
