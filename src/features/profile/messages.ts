import { FORGOT_PASSWORD_LINK_LABEL } from '@/features/auth';

export const LOADING_PROFILE_LABEL = 'Cargando tu perfil';
export const PROFILE_LOAD_ERROR_TITLE = 'No pudimos cargar tu perfil';
export const PROFILE_LOAD_ERROR_MESSAGE = 'Inténtalo de nuevo.';
export const PROFILE_STALE_MESSAGE =
  'No pudimos actualizar tu perfil; lo que ves puede estar desactualizado.';

export const NAME_LABEL = 'Nombre';
export const PHONE_LABEL = 'Teléfono';
export const JOIN_DATE_LABEL = 'Fecha de ingreso';
export const INITIAL_WEIGHT_LABEL = 'Peso inicial';
export const HEIGHT_LABEL = 'Estatura';
export const GYM_LABEL = 'Gimnasio';
export const UNREGISTERED_VALUE = 'Sin registrar';

export const SIGN_OUT_TITLE = '¿Cerrar sesión?';
export const SIGN_OUT_EXPLANATION = 'Tendrás que volver a entrar con tu correo y contraseña.';

export const RELEASE_ACCESS_LABEL = 'Liberar mi acceso';
export const RELEASE_BACK_LABEL = 'Perfil';
export const RELEASING_LABEL = 'Liberando…';
export const RELEASE_PASSWORD_LABEL = 'Tu contraseña actual';
export const RELEASE_PASSWORD_PLACEHOLDER = 'Para confirmar';
export const FORGOTTEN_PASSWORD_REMINDER = `¿No la recuerdas? Usa “${FORGOT_PASSWORD_LINK_LABEL}” desde el inicio de sesión antes de continuar.`;

export function describeRelease(gymName: string): string {
  return `Dejarás de usar la app con ${gymName}. Te pediremos tu contraseña.`;
}

// Texto del contrato (2.4).
export function warnAboutRelease(gymName: string): string {
  return `Dejarás de tener acceso a la app de ${gymName}. Tu historial se conserva allí. Podrás vincular tu cuenta a otro gimnasio. Te enviaremos un correo de aviso.`;
}
