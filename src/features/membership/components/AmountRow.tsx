import { View } from 'react-native';

import { formatAmount } from '@/shared/lib';
import { Text } from '@/shared/ui';

export type AmountRowProps = {
  label: string;
  amount: number;
};

export function AmountRow({ label, amount }: AmountRowProps) {
  return (
    <View className="flex-row items-center justify-between gap-md">
      <Text variant="caption">{label}</Text>
      <Text variant="label">{formatAmount(amount)}</Text>
    </View>
  );
}
