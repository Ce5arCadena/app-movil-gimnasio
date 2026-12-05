import type { MembershipStatus } from './types';

export const STATUS_LABELS: Record<MembershipStatus, string> = {
  active: 'Activa',
  upcoming: 'Próxima',
  expired: 'Vencida',
};

export const EXPIRES_TODAY_MESSAGE = 'Vence hoy';
export const PAID_LABEL = 'Pagado';
export const OF_LABEL = 'de';
export const PENDING_LABEL = 'Debes';
export const FULLY_PAID_MESSAGE = 'Pagada por completo';
export const NO_PAYMENTS_MESSAGE = 'Aún no hay pagos registrados.';
export const NO_MEMBERSHIPS_MESSAGE = 'Aún no tienes membresías. Consulta en tu gimnasio.';
export const HISTORY_TITLE = 'Historial de membresías';
export const HISTORY_LOAD_ERROR_MESSAGE = 'No pudimos cargar tu historial.';
export const LOAD_MORE_ERROR_MESSAGE = 'No pudimos cargar más membresías.';
export const LOADING_MORE_MESSAGE = 'Cargando más…';
export const NO_MORE_MEMBERSHIPS_MESSAGE = 'No hay más membresías';
export const LOADING_MEMBERSHIP_LABEL = 'Cargando membresía';
export const HOME_LABEL = 'Inicio';
