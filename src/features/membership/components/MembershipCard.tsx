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
      <Text role="sectionTitle">{membership.plan.name}</Text>
      <Text role="bodySm" color="ink-soft">
        {STATUS_LABELS[membership.status]}
      </Text>
      <Text role="body">{describeDays(membership)}</Text>
      <Text role="bodySm" color="ink-soft">
        {formatDate(membership.start_date)} al {formatDate(membership.end_date)}
      </Text>
      <MembershipBalance membership={membership} />
      <PaymentList payments={membership.payments} />
    </Card>
  );
}
