export type MembershipStatus = 'active' | 'upcoming' | 'expired';

export type PaymentStatus = 'paid' | 'pending';

export type MembershipPayment = {
  id: number;
  amount: number;
  // AAAA-MM-DD
  paid_at: string;
};

// Según el estado, el servidor envía un solo campo de días.
type StatusDays =
  | { status: 'active'; days_remaining: number }
  | { status: 'upcoming'; days_until_start: number }
  | { status: 'expired'; days_since_expired: number };

export type Membership = StatusDays & {
  id: number;
  // AAAA-MM-DD
  start_date: string;
  end_date: string;
  total_amount: number;
  paid_amount: number;
  pending_amount: number;
  payment_status: PaymentStatus;
  // El precio pactado al contratar, no el actual del plan.
  plan: { name: string; price: number };
  // Del más reciente al más antiguo.
  payments: MembershipPayment[];
};

// Una página del historial. Laravel la entrega dentro de `data`, con su propia lista en `data.data`.
export type MembershipPage = {
  current_page: number;
  last_page: number;
  total: number;
  data: Membership[];
};
