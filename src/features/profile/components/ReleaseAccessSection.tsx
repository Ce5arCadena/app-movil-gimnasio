import { View } from 'react-native';

import { Text } from '@/shared/ui';

import { describeRelease, RELEASE_ACCESS_LABEL } from '../messages';
import { ActionRow } from './ActionRow';

type ReleaseAccessSectionProps = {
  gymName: string;
  onRelease: () => void;
};

// Al final y con aire sobre ella, para que no se toque por error al buscar "Cerrar sesión".
export function ReleaseAccessSection({ gymName, onRelease }: ReleaseAccessSectionProps) {
  return (
    <View className="gap-sm pt-md">
      <ActionRow
        icon="unlink"
        label={RELEASE_ACCESS_LABEL}
        onPress={onRelease}
        tone="danger"
        opensScreen
      />
      <Text role="caption" color="ink-soft" className="px-md">
        {describeRelease(gymName)}
      </Text>
    </View>
  );
}
