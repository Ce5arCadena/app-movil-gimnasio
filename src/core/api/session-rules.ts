import { isApiError } from './api-error';
import { ACCESS_DISABLED_MESSAGE } from './messages';

const PASSWORD_CHANGE_REQUIRED_CODE = 'password_change_required';

export function isUnauthorized(error: unknown): boolean {
  return isApiError(error) && error.status === 401;
}

export function isPasswordChangeRequired(error: unknown): boolean {
  return isApiError(error) && error.status === 403 && error.code === PASSWORD_CHANGE_REQUIRED_CODE;
}

export function isAccessDisabled(error: unknown): boolean {
  return (
    isApiError(error) &&
    error.status === 403 &&
    error.code === undefined &&
    error.message === ACCESS_DISABLED_MESSAGE
  );
}
