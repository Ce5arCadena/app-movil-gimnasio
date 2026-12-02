import { api } from '@/core/api';
import type { AuthResult } from '@/core/session';

import type { LoginCredentials, PasswordChange, PasswordRecovery, PasswordReset } from './types';

export function login({ email, password }: LoginCredentials): Promise<AuthResult> {
  return api.request<AuthResult>('POST', '/login', {
    body: { email, password },
    authenticated: false,
  });
}

// Devuelve el mensaje de éxito del servidor, que no siempre viene.
export async function changePassword({
  current_password,
  password,
  password_confirmation,
}: PasswordChange): Promise<string | undefined> {
  const response = await api.request<{ message?: string }>('PATCH', '/me/password', {
    body: { current_password, password, password_confirmation },
  });
  return response.message;
}

export async function requestPasswordReset({
  email,
}: PasswordRecovery): Promise<string | undefined> {
  const response = await api.request<{ message?: string }>('POST', '/forgot-password', {
    body: { email },
    authenticated: false,
  });
  return response.message;
}

export async function resetPassword({
  email,
  token,
  password,
  password_confirmation,
}: PasswordReset): Promise<string | undefined> {
  const response = await api.request<{ message?: string }>('POST', '/reset-password', {
    body: { email, token, password, password_confirmation },
    authenticated: false,
  });
  return response.message;
}

export async function logout(): Promise<void> {
  await api.request('POST', '/auth/logout');
}
