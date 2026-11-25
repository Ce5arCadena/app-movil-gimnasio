import { TextInput, View, type TextInputProps } from 'react-native';

import { useThemeColor } from '../theme';
import { Text } from './Text';

export type TextFieldProps = Omit<TextInputProps, 'style' | 'placeholderTextColor'> & {
  label: string;
  error?: string;
  helperText?: string;
};

export function TextField({ label, error, helperText, ...inputProps }: TextFieldProps) {
  const placeholderColor = useThemeColor('ink-faint');
  const borderClass = error ? 'border-danger' : 'border-border';

  return (
    <View className="gap-xs">
      <Text variant="label">{label}</Text>
      <TextInput
        {...inputProps}
        placeholderTextColor={placeholderColor}
        accessibilityLabel={label}
        accessibilityHint={error}
        className={`min-h-touch rounded-md border bg-surface px-md font-sans text-base text-ink ${borderClass}`}
      />
      {error ? (
        <View accessibilityRole="alert" accessibilityLiveRegion="polite">
          <Text variant="error">{error}</Text>
        </View>
      ) : null}
      {helperText ? <Text variant="caption">{helperText}</Text> : null}
    </View>
  );
}
