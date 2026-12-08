import type { ChartMeasure, MeasurementMetric, MeasurementRange } from './types';

export const MEASUREMENTS_LOAD_ERROR_MESSAGE = 'No pudimos cargar tus medidas.';
export const MEASUREMENT_DELETE_ERROR_MESSAGE = 'No pudimos eliminar tu medida.';

export const METRIC_LABELS: Record<MeasurementMetric, string> = {
  weight_kg: 'Peso',
  resting_heart_rate: 'Pulso',
  body_fat_percent: 'Grasa',
  waist_cm: 'Cintura',
  chest_cm: 'Pecho',
  hips_cm: 'Cadera',
  arm_cm: 'Brazo',
  thigh_cm: 'Muslo',
};

export const METRIC_UNITS: Record<MeasurementMetric, string> = {
  weight_kg: 'kg',
  resting_heart_rate: 'lpm',
  body_fat_percent: '%',
  waist_cm: 'cm',
  chest_cm: 'cm',
  hips_cm: 'cm',
  arm_cm: 'cm',
  thigh_cm: 'cm',
};

export const CHART_MEASURE_LABELS: Record<ChartMeasure, string> = {
  weight: METRIC_LABELS.weight_kg,
  pulse: METRIC_LABELS.resting_heart_rate,
  fat: METRIC_LABELS.body_fat_percent,
};

export const RANGE_LABELS: Record<MeasurementRange, string> = {
  '3m': '3 meses',
  '6m': '6 meses',
  '12m': '12 meses',
  all: 'Todo',
};

export const SCREEN_TITLE = 'Medidas';
export const MEASUREMENTS_LOAD_ERROR_TITLE = 'No pudimos cargar tus medidas';
export const MEASUREMENTS_STALE_MESSAGE =
  'No pudimos actualizar tus medidas; lo que ves puede estar desactualizado.';
export const LOADING_MEASUREMENTS_LABEL = 'Cargando tus medidas';

export const EMPTY_TITLE = 'Aún no tienes medidas';
export const EMPTY_MESSAGE =
  'Registra tu primera toma para ver tu peso, pulsaciones y grasa en el tiempo.';
export const EMPTY_ACTION_LABEL = 'Registrar mi primera medida';
export const ADD_MEASUREMENT_LABEL = 'Agregar medida';

export const MEASURE_SELECTOR_LABEL = 'Medida de la gráfica';
export const LAST_RECORD_LABEL = 'Último registro';
export const NO_VALUE_TEXT = '—';
export const NO_RANGE_DATA_MESSAGE = 'Sin datos en este rango';

export const TAKES_TITLE = 'Tomas';
export const NO_TAKES_IN_RANGE_MESSAGE = 'No hay tomas en este rango.';
export const SOURCE_MEMBER_LABEL = 'Tuya';
export const SOURCE_ADMIN_LABEL = 'Gimnasio';

export const ROW_EDIT_SUFFIX = 'editar';
export const ROW_READ_ONLY_SUFFIX = 'registrada por el gimnasio';
export const NOTE_PREFIX = 'Nota';
export const CHART_SUMMARY_FALLBACK = 'El detalle de cada toma está en la lista de abajo.';

export const FORM_CREATE_TITLE = 'Nueva medida';
export const FORM_EDIT_TITLE = 'Editar medida';
export const FORM_BACK_LABEL = 'Medidas';
export const LOADING_FORM_LABEL = 'Cargando la toma';
export const FORM_LOAD_ERROR_TITLE = 'No pudimos cargar la toma';
export const FORM_LOAD_ERROR_MESSAGE = 'No pudimos cargar la toma que quieres editar.';
export const TAKE_NOT_FOUND_MESSAGE = 'Esta toma ya no existe.';
export const TAKE_READ_ONLY_MESSAGE =
  'Esta toma la registró el gimnasio y no se puede editar desde la app.';
export const BACK_TO_MEASUREMENTS_LABEL = 'Volver a Medidas';

export const DATE_FIELD_LABEL = 'Fecha de la toma';
export const DATE_FIELD_HINT = 'Toca para elegir otra fecha';
export const COMPOSITION_TITLE = 'Composición';
export const PERIMETERS_TITLE = 'Perímetros';
export const NOTES_TITLE = 'Notas';
export const NOTES_LABEL = 'Nota (opcional)';
export const NOTES_PLACEHOLDER = 'Ej.: Por la mañana';
export const NO_METRICS_MESSAGE =
  'Registra al menos una medida: peso, pulso, grasa o un perímetro.';

export const SAVE_LABEL = 'Guardar';
export const SAVING_LABEL = 'Guardando…';
export const DELETE_LABEL = 'Eliminar toma';
export const DELETE_TITLE = '¿Eliminar esta toma?';
export const DELETE_CONFIRM_LABEL = 'Eliminar';
export const DISCARD_TITLE = '¿Salir sin guardar?';
export const DISCARD_MESSAGE = 'Perderás los cambios que hiciste en esta toma.';
export const DISCARD_CONFIRM_LABEL = 'Salir sin guardar';

export function deleteMessage(date: string): string {
  return `Se borrará la toma del ${date}. No podrás recuperarla.`;
}
