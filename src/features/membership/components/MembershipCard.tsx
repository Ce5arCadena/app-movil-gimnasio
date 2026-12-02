import { formatDate } from '@/shared/lib';
import { Card, Text } from '@/shared/ui';

import { describeDays } from '../describe-days';
import { STATUS_LABELS } from '../messages';
import type { Membership } from '../types';
import { MembershipBalance } from './MembershipBalance';
import { PaymentList } from './PaymentList';

export type MembershipCardProps = {
  membership: Membership;
};

// Dibuja una membresía con su saldo y sus pagos. La usan el inicio y, más adelante, el historial.
export function MembershipCard({ membership }: MembershipCardProps) {
  return (
    <Card>
      <Text variant="heading">{membership.plan.name}</Text>
      <Text variant="caption">{STATUS_LABELS[membership.status]}</Text>
      <Text variant="body">{describeDays(membership)}</Text>
      <Text variant="caption">
        {formatDate(membership.start_date)} al {formatDate(membership.end_date)}
      </Text>
      <MembershipBalance membership={membership} />
      <PaymentList payments={membership.payments} />
    </Card>
  );
}
