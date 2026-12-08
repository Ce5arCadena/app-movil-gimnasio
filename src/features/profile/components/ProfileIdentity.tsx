import { View } from 'react-native';

import { Avatar, Text } from '@/shared/ui';

type ProfileIdentityProps = {
  name: string;
  email: string;
};

export function ProfileIdentity({ name, email }: ProfileIdentityProps) {
  return (
    <View className="items-center gap-xs pt-sm">
      {/* El avatar repite el nombre: se oculta para que el lector no lo diga dos veces. */}
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Avatar name={name} size="lg" />
      </View>
      <Text
        role="identityName"
        accessibilityRole="header"
        className="mt-sm"
        style={{ textAlign: 'center' }}
        numberOfLines={2}
      >
        {name}
      </Text>
      <Text
        role="bodySm"
        color="ink-soft"
        style={{ textAlign: 'center' }}
        numberOfLines={1}
        ellipsizeMode="middle"
      >
        {email}
      </Text>
    </View>
  );
}
