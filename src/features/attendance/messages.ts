export const ATTENDANCE_TITLE = 'Asistencia de hoy';
export const CHECK_IN_LABEL = 'Marcar entrada';
export const CHECK_OUT_LABEL = 'Marcar salida';
export const NOT_MARKED_MESSAGE = 'Aún no marcas tu entrada hoy.';
export const NO_ACTIVE_MEMBERSHIP_MESSAGE = 'No tienes una membresía vigente.';
export const CHECKED_IN_MESSAGE = 'Entrada marcada.';
export const CHECKED_OUT_MESSAGE = 'Ya terminaste hoy.';
export const ATTENDANCE_LOAD_ERROR_MESSAGE = 'No pudimos cargar tu asistencia de hoy.';
export const ATTENDANCE_MARK_ERROR_MESSAGE = 'No pudimos registrar tu asistencia.';
export const ATTENDANCE_STALE_MESSAGE =
  'No pudimos actualizar tu asistencia; lo que ves puede estar desactualizado.';
export const CHECK_IN_TIME_LABEL = 'Entrada';
export const CHECK_OUT_TIME_LABEL = 'Salida';
export const MONTH_TITLE = 'Asistencia del mes';
export const PREVIOUS_MONTH_LABEL = 'Mes anterior';
export const NEXT_MONTH_LABEL = 'Mes siguiente';
export const NO_CHECK_OUT_MESSAGE = 'Sin salida registrada';
export const NO_ATTENDANCE_MESSAGE = 'No tienes asistencias este mes.';
export const MONTH_LOAD_ERROR_MESSAGE = 'No pudimos cargar tu asistencia del mes.';
export const ONE_VISIT_LABEL = '1 visita';
export const DAY_ATTENDED_LABEL = 'asistió';
export const DAY_TODAY_LABEL = 'hoy';

export function manyVisitsLabel(visits: number): string {
  return `${visits} visitas`;
}

// Semana de lunes a domingo.
export const WEEKDAY_LABELS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];
