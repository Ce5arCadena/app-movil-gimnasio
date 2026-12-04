import { formatDate } from '@/shared/lib';
import { Text } from '@/shared/ui';

import { NO_PAYMENTS_MESSAGE, PAYMENTS_TITLE } from '../messages';
import type { MembershipPayment } from '../types';
import { AmountRow } from './AmountRow';

export type PaymentListProps = {
  payments: MembershipPayment[];
};

export function PaymentList({ payments }: PaymentListProps) {
  return (
    <>
      <Text role="label">{PAYMENTS_TITLE}</Text>
      {payments.length === 0 ? (
        <Text role="bodySm" color="ink-soft">
          {NO_PAYMENTS_MESSAGE}
        </Text>
      ) : null}
      {payments.map((payment) => (
        <AmountRow key={payment.id} label={formatDate(payment.paid_at)} amount={payment.amount} />
      ))}
    </>
  );
}
