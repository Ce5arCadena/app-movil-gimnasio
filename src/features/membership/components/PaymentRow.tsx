import { View } from 'react-native';

import { formatAmount, formatDate } from '@/shared/lib';
import { IconTile, Text } from '@/shared/ui';

import type { MembershipPayment } from '../types';

const PAYMENT_TILE_SIZE = 28;

export type PaymentRowProps = {
  payment: MembershipPayment;
};

export function PaymentRow({ payment }: PaymentRowProps) {
  return (
    <View className="flex-row items-center gap-sm py-xs">
      <IconTile name="money" tone="neutral" size={PAYMENT_TILE_SIZE} />
      <View className="flex-1">
        <Text role="bodySm" tabular>
          {`${formatAmount(payment.amount)} · ${formatDate(payment.paid_at)}`}
        </Text>
      </View>
    </View>
  );
}
