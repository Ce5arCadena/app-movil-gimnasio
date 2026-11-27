import { api } from '@/core/api';
import type { AuthResult } from '@/core/session';

import type { LoginCredentials } from './types';

export function login({ email, password }: LoginCredentials): Promise<AuthResult> {
  return api.request<AuthResult>('POST', '/login', {
    body: { email, password },
    authenticated: false,
  });
}

export async function logout(): Promise<void> {
  await api.request('POST', '/auth/logout');
}
