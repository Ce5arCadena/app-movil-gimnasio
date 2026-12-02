import { api, type ApiSuccess } from '@/core/api';

import type { Membership, MembershipPage } from './types';

// null cuando el socio nunca ha tenido una membresía.
export async function getCurrentMembership(): Promise<Membership | null> {
  const response = await api.request<ApiSuccess<Membership | null>>('GET', '/me/membership');
  return response.data;
}

// Del más reciente al más antiguo, de 15 en 15. Una página más allá del final llega con la lista vacía.
export async function getMembershipPage(page: number): Promise<MembershipPage> {
  const response = await api.request<ApiSuccess<MembershipPage>>('GET', '/me/memberships', {
    query: { page },
  });
  return response.data;
}
