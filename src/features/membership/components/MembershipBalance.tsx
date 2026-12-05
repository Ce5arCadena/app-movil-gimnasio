import { View } from 'react-native';

import { formatAmount } from '@/shared/lib';
import { Badge, Text } from '@/shared/ui';

import { FULLY_PAID_MESSAGE, OF_LABEL, PAID_LABEL, PENDING_LABEL } from '../messages';
import type { Membership } from '../types';

export type MembershipBalanceProps = {
  membership: Membership;
};

// Los montos y el estado de pago ya vienen del servidor: solo se muestran.
export function MembershipBalance({ membership }: MembershipBalanceProps) {
  const isPending = membership.payment_status === 'pending';

  return (
    <View className="flex-row flex-wrap items-center justify-between gap-md">
      <View>
        <Text role="caption" color="ink-soft">
          {PAID_LABEL}
        </Text>
        <Text role="sectionTitle" tabular>
          {formatAmount(membership.paid_amount)}{' '}
          <Text role="label" tabular color="ink-soft">
            {OF_LABEL} {formatAmount(membership.total_amount)}
          </Text>
        </Text>
      </View>
      {isPending ? (
        <Badge
          label={`${PENDING_LABEL} ${formatAmount(membership.pending_amount)}`}
          tone="warning"
        />
      ) : (
        <Badge label={FULLY_PAID_MESSAGE} tone="success" />
      )}
    </View>
  );
}
