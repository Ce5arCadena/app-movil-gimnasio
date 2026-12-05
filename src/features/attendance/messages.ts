export const ATTENDANCE_TITLE = 'Asistencia de hoy';
export const CHECK_IN_LABEL = 'Marcar entrada';
export const CHECK_OUT_LABEL = 'Marcar salida';
// Palabras cortas del botón flotante; las etiquetas largas de arriba son para el lector de pantalla.
export const CHECK_IN_WORD = 'Entrar';
export const CHECK_OUT_WORD = 'Salir';
export const MARKING_LABEL = 'Registrando tu asistencia';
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
export const SCREEN_TITLE = 'Asistencia';
export const PREVIOUS_MONTH_LABEL = 'Mes anterior';
export const NEXT_MONTH_LABEL = 'Mes siguiente';
export const NO_CHECK_OUT_MESSAGE = 'Sin salida registrada';
export const NO_ATTENDANCE_MESSAGE = 'No tienes asistencias este mes.';
export const MONTH_LOAD_ERROR_MESSAGE = 'No pudimos cargar tu asistencia del mes.';
export const VISIT_WORD = 'visita';
export const VISITS_WORD = 'visitas';
export const DAY_ATTENDED_LABEL = 'asistió';
export const DAY_TODAY_LABEL = 'hoy';
export const LEGEND_ATTENDED_LABEL = 'Con asistencia';
export const LEGEND_TODAY_LABEL = 'Hoy';
export const DAYS_LIST_TITLE = 'Días con asistencia';
export const INSIDE_LABEL = 'Dentro';
export const LOADING_MONTH_LABEL = 'Cargando tu asistencia del mes';

export function inMonthLabel(monthLabel: string): string {
  return `en ${monthLabel}`;
}

// Semana de lunes a domingo.
export const WEEKDAY_LABELS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];
