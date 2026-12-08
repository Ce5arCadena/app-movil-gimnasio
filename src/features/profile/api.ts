import { api, type ApiSuccess } from '@/core/api';

import type { Profile } from './types';

export async function getProfile(): Promise<Profile> {
  const response = await api.request<ApiSuccess<Profile>>('GET', '/me/profile');
  return response.data;
}

export async function releaseAccess(password: string): Promise<void> {
  await api.request('POST', '/me/release-access', { body: { password } });
}
