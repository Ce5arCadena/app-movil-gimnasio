import { api, type ApiSuccess } from '@/core/api';
import type { AuthResult } from '@/core/session';

import type { LoginCredentials, PasswordChange } from './types';

export function login({ email, password }: LoginCredentials): Promise<AuthResult> {
  return api.request<AuthResult>('POST', '/login', {
    body: { email, password },
    authenticated: false,
  });
}

// Devuelve el mensaje de éxito del servidor.
export async function changePassword({
  current_password,
  password,
  password_confirmation,
}: PasswordChange): Promise<string> {
  const response = await api.request<Pick<ApiSuccess<never>, 'message'>>('PATCH', '/me/password', {
    body: { current_password, password, password_confirmation },
  });
  return response.message;
}

export async function logout(): Promise<void> {
  await api.request('POST', '/auth/logout');
}
