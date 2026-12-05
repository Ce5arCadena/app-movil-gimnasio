import { View } from 'react-native';

import { useElevations, useScheme } from '@/shared/theme';

import type { Membership } from '../types';
import { MembershipBalance } from './MembershipBalance';
import { PassHeader } from './PassHeader';
import { PaymentList } from './PaymentList';

export type MembershipCardProps = {
  membership: Membership;
};

// Pase de la membresía: cabecera con plan y días, línea de corte y talón con saldo y pagos.
// La sombra va en el contenedor de fuera: con overflow hidden en el mismo View, iOS la recortaría.
export function MembershipCard({ membership }: MembershipCardProps) {
  const elevations = useElevations();
  // En oscuro el pase se separa con el borde, no con la sombra.
  const borderClass = useScheme() === 'dark' ? 'border border-border' : '';

  return (
    <View className="rounded-card bg-surface" style={elevations.e2}>
      <View className={`overflow-hidden rounded-card bg-surface ${borderClass}`}>
        <PassHeader membership={membership} />
        <View className="mx-lg border-t-2 border-dashed border-border" />
        <View className="gap-md px-lg pb-md pt-md">
          <MembershipBalance membership={membership} />
          <PaymentList payments={membership.payments} />
        </View>
      </View>
    </View>
  );
}
