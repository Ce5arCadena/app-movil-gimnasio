import { View } from 'react-native';

import { Text } from '@/shared/ui';

import { NO_PAYMENTS_MESSAGE } from '../messages';
import type { MembershipPayment } from '../types';
import { PaymentRow } from './PaymentRow';

export type PaymentListProps = {
  payments: MembershipPayment[];
};

export function PaymentList({ payments }: PaymentListProps) {
  if (payments.length === 0) {
    return (
      <View className="border-t border-border pt-sm">
        <Text role="bodySm" color="ink-soft">
          {NO_PAYMENTS_MESSAGE}
        </Text>
      </View>
    );
  }

  return (
    <View className="border-t border-border pt-sm">
      {payments.map((payment) => (
        <PaymentRow key={payment.id} payment={payment} />
      ))}
    </View>
  );
}
