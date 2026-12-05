import { View } from 'react-native';

import { formatDate } from '@/shared/lib';
import { Badge, GymPattern, Text } from '@/shared/ui';

import { describeDays } from '../describe-days';
import { STATUS_LABELS } from '../messages';
import type { Membership } from '../types';
import { PassDays } from './PassDays';
import { PASS_LOOKS } from './pass-looks';

export type PassHeaderProps = {
  membership: Membership;
};

// Parte de arriba del pase: plan, estado, días y vigencia. Es un solo grupo para el lector de pantalla.
export function PassHeader({ membership }: PassHeaderProps) {
  const look = PASS_LOOKS[membership.status];
  const statusLabel = STATUS_LABELS[membership.status];
  const daysText = describeDays(membership);
  const validity = `${formatDate(membership.start_date)} al ${formatDate(membership.end_date)}`;

  return (
    <View
      accessible
      accessibilityLabel={`Membresía ${membership.plan.name}, ${statusLabel}, ${daysText}, ${validity}`}
      className={`gap-sm overflow-hidden px-lg py-md ${look.background}`}
    >
      {look.patternOpacity === null ? null : (
        <GymPattern id={`pass-pattern-${membership.id}`} opacity={look.patternOpacity} />
      )}
      <View className="flex-row flex-wrap items-start justify-between gap-md">
        <View className="flex-1">
          <Text role="overline" uppercase color={look.soft}>
            {membership.plan.name}
          </Text>
        </View>
        <Badge label={statusLabel} tone={look.badgeTone} dot />
      </View>
      <PassDays text={daysText} strongColor={look.strong} digitsColor={look.digits} />
      <Text role="label" tabular color={look.soft}>
        {validity}
      </Text>
    </View>
  );
}
