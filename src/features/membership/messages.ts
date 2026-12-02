import type { MembershipStatus } from './types';

export const STATUS_LABELS: Record<MembershipStatus, string> = {
  active: 'Activa',
  upcoming: 'Próxima',
  expired: 'Vencida',
};

export const EXPIRES_TODAY_MESSAGE = 'Vence hoy';
export const TOTAL_LABEL = 'Total';
export const PAID_LABEL = 'Pagado';
export const PENDING_LABEL = 'Debes';
export const FULLY_PAID_MESSAGE = 'Pagada por completo';
export const PAYMENTS_TITLE = 'Pagos';
export const NO_PAYMENTS_MESSAGE = 'Aún no hay pagos registrados.';
export const NO_MEMBERSHIPS_MESSAGE = 'Aún no tienes membresías. Consulta en tu gimnasio.';
export const HISTORY_TITLE = 'Historial de membresías';
export const HISTORY_LOAD_ERROR_MESSAGE = 'No pudimos cargar tu historial.';
export const LOAD_MORE_ERROR_MESSAGE = 'No pudimos cargar más membresías.';
export const BACK_LABEL = 'Volver';
