import { api, type ApiSuccess } from '@/core/api';

import type { Membership } from './types';

// null cuando el socio nunca ha tenido una membresía.
export async function getCurrentMembership(): Promise<Membership | null> {
  const response = await api.request<ApiSuccess<Membership | null>>('GET', '/me/membership');
  return response.data;
}
