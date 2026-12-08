import {
  MEASUREMENT_METRICS,
  type CreateMeasurementBody,
  type MeasurementFormValues,
  type MeasurementMetric,
  type UpdateMeasurementBody,
} from './types';

export const NOTES_MAX_LENGTH = 500;

// Hasta tres cifras enteras (el máximo es 400) y una decimal, con coma o punto.
const DECIMAL_PATTERN = /^\d{0,3}([.,]\d?)?$/;
const INTEGER_PATTERN = /^\d{0,3}$/;

/** El pulso son latidos por minuto: solo enteros. */
export function isWholeNumberMetric(metric: MeasurementMetric): boolean {
  return metric === 'resting_heart_rate';
}

/**
 * Texto de un campo numérico tras escribir. Lo que no cabe (74.55, letras) no se escribe: se devuelve
 * el texto anterior. La coma se guarda como punto.
 */
export function acceptMetricInput(
  metric: MeasurementMetric,
  next: string,
  previous: string,
): string {
  const pattern = isWholeNumberMetric(metric) ? INTEGER_PATTERN : DECIMAL_PATTERN;
  if (!pattern.test(next)) {
    return previous;
  }
  return next.replace(',', '.');
}

// Un texto sin número (vacío o solo un punto) cuenta como sin medida.
export function parseMetric(text: string): number | null {
  const value = Number.parseFloat(text);
  return Number.isNaN(value) ? null : value;
}

/** Cuerpo para crear: lo vacío no se envía. */
export function buildCreateBody(form: MeasurementFormValues): CreateMeasurementBody {
  const body: CreateMeasurementBody = { measured_at: form.measured_at };
  for (const metric of MEASUREMENT_METRICS) {
    const value = parseMetric(form[metric]);
    if (value !== null) {
      body[metric] = value;
    }
  }
  const notes = form.notes.trim();
  if (notes !== '') {
    body.notes = notes;
  }
  return body;
}

/** Cuerpo para editar: lo vacío se envía como null para borrar esa medida o la nota. */
export function buildUpdateBody(form: MeasurementFormValues): UpdateMeasurementBody {
  const body: UpdateMeasurementBody = { measured_at: form.measured_at };
  for (const metric of MEASUREMENT_METRICS) {
    body[metric] = parseMetric(form[metric]);
  }
  const notes = form.notes.trim();
  body.notes = notes === '' ? null : notes;
  return body;
}
