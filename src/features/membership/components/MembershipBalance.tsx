import { Text } from '@/shared/ui';

import { FULLY_PAID_MESSAGE, PAID_LABEL, PENDING_LABEL, TOTAL_LABEL } from '../messages';
import type { Membership } from '../types';
import { AmountRow } from './AmountRow';

export type MembershipBalanceProps = {
  membership: Membership;
};

export function MembershipBalance({ membership }: MembershipBalanceProps) {
  return (
    <>
      <AmountRow label={TOTAL_LABEL} amount={membership.total_amount} />
      <AmountRow label={PAID_LABEL} amount={membership.paid_amount} />
      {membership.payment_status === 'pending' ? (
        <AmountRow label={PENDING_LABEL} amount={membership.pending_amount} />
      ) : (
        <Text role="bodySm" color="ink-soft">
          {FULLY_PAID_MESSAGE}
        </Text>
      )}
    </>
  );
}
