import { parseMetric } from './measurement-input';
import { MEASUREMENT_METRICS, type Measurement, type MeasurementFormValues } from './types';

const FORM_FIELDS = [...MEASUREMENT_METRICS, 'measured_at', 'notes'] as const;

/** Formulario sin medidas, con la fecha de la toma. */
export function createEmptyForm(date: string): MeasurementFormValues {
  return {
    measured_at: date,
    weight_kg: '',
    resting_heart_rate: '',
    body_fat_percent: '',
    waist_cm: '',
    chest_cm: '',
    hips_cm: '',
    arm_cm: '',
    thigh_cm: '',
    notes: '',
  };
}

/** Los valores de una toma como texto del formulario: 74.5 -> "74.5"; lo que no tiene medida, vacío. */
export function toFormValues(measurement: Measurement): MeasurementFormValues {
  const values = createEmptyForm(measurement.measured_at);
  for (const metric of MEASUREMENT_METRICS) {
    const value = measurement[metric];
    if (value !== null) {
      values[metric] = String(value);
    }
  }
  values.notes = measurement.notes ?? '';
  return values;
}

/** Una toma sin ninguna medida no se puede guardar; las notas solas y un punto suelto no cuentan. */
export function hasAnyMetric(values: MeasurementFormValues): boolean {
  return MEASUREMENT_METRICS.some((metric) => parseMetric(values[metric]) !== null);
}

export function hasFormChanges(
  initial: MeasurementFormValues,
  current: MeasurementFormValues,
): boolean {
  return FORM_FIELDS.some((field) => initial[field] !== current[field]);
}
