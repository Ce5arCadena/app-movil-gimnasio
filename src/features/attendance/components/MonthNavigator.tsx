import { View } from 'react-native';

import { Button, Text } from '@/shared/ui';

import { NEXT_MONTH_LABEL, PREVIOUS_MONTH_LABEL } from '../messages';

export type MonthNavigatorProps = {
  label: string;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
};

export function MonthNavigator({ label, canGoNext, onPrevious, onNext }: MonthNavigatorProps) {
  return (
    <View className="gap-sm">
      <Text role="sectionTitle">{label}</Text>
      <View className="flex-row gap-sm">
        <Button label={PREVIOUS_MONTH_LABEL} onPress={onPrevious} variant="secondary" />
        <Button
          label={NEXT_MONTH_LABEL}
          onPress={onNext}
          variant="secondary"
          disabled={!canGoNext}
        />
      </View>
    </View>
  );
}
