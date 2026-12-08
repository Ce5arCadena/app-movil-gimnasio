import { Pressable, View } from 'react-native';

import { formatDate } from '@/shared/lib';
import { sizes, useScaledSize } from '@/shared/theme';
import { ErrorMessage, Icon, Text } from '@/shared/ui';

import { DATE_FIELD_HINT, DATE_FIELD_LABEL } from '../messages';

export type DateFieldProps = {
  // 'AAAA-MM-DD'
  date: string;
  error?: string;
  onPress: () => void;
};

// Parece un campo, pero la fecha se elige en el selector y no se escribe.
export function DateField({ date, error, onPress }: DateFieldProps) {
  const scaled = useScaledSize();
  const hasError = error !== undefined;
  const formattedDate = formatDate(date);

  return (
    <View className="gap-xs">
      <Text role="label" color="ink-soft">
        {DATE_FIELD_LABEL}
      </Text>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${DATE_FIELD_LABEL}, ${formattedDate}`}
        accessibilityHint={DATE_FIELD_HINT}
        className={`flex-row items-center gap-sm rounded-field border-[1.5px] bg-surface px-md active:opacity-70 ${hasError ? 'border-danger' : 'border-border'}`}
        style={{ minHeight: scaled(sizes.fieldMinHeight) }}
      >
        <Icon name="date" size={scaled(sizes.iconLg)} color={hasError ? 'danger' : 'ink-faint'} />
        <Text role="input" tabular className="flex-1">
          {formattedDate}
        </Text>
        <Icon name="chevronDown" size={scaled(sizes.iconLg)} color="ink-faint" />
      </Pressable>
      {hasError ? <ErrorMessage message={error} /> : null}
    </View>
  );
}
