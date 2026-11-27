import type { ReactNode, Ref } from 'react';
import { TextInput, View, type TextInputInstance, type TextInputProps } from 'react-native';

import { useThemeColor } from '../theme';
import { ErrorMessage } from './ErrorMessage';
import { Text } from './Text';

export type TextFieldProps = Omit<TextInputProps, 'style' | 'placeholderTextColor'> & {
  label: string;
  error?: string;
  helperText?: string;
  // Control junto a la caja de texto, por ejemplo el de mostrar la contraseña.
  accessory?: ReactNode;
  // Para pasar el foco a este campo desde el teclado.
  ref?: Ref<TextInputInstance>;
};

export function TextField({ label, error, helperText, accessory, ...inputProps }: TextFieldProps) {
  const placeholderColor = useThemeColor('ink-faint');
  const borderClass = error ? 'border-danger' : 'border-border';

  return (
    <View className="gap-xs">
      <Text variant="label">{label}</Text>
      <View className="flex-row items-center gap-sm">
        <TextInput
          {...inputProps}
          placeholderTextColor={placeholderColor}
          accessibilityLabel={label}
          accessibilityHint={error}
          className={`min-h-touch flex-1 rounded-md border bg-surface px-md font-sans text-base text-ink ${borderClass}`}
        />
        {accessory}
      </View>
      {error ? <ErrorMessage message={error} /> : null}
      {helperText ? <Text variant="caption">{helperText}</Text> : null}
    </View>
  );
}
