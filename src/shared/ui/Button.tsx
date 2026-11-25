import { ActivityIndicator, Pressable, Text } from 'react-native';

import { useThemeColor } from '../theme';

const variantClasses = {
  primary: { container: 'bg-primary', label: 'text-primary-ink' },
  secondary: { container: 'border border-border bg-surface', label: 'text-link' },
} as const;

export type ButtonVariant = keyof typeof variantClasses;

export type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  // Envío en curso: deshabilita el botón y evita el doble toque.
  isLoading?: boolean;
  disabled?: boolean;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  isLoading = false,
  disabled = false,
}: ButtonProps) {
  const classes = variantClasses[variant];
  const isDisabled = disabled || isLoading;
  const spinnerColor = useThemeColor(variant === 'primary' ? 'primary-ink' : 'link');
  const stateClass = isDisabled ? 'opacity-60' : '';

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: isLoading }}
      className={`min-h-touch flex-row items-center justify-center gap-sm rounded-full px-lg ${classes.container} ${stateClass}`}
    >
      {isLoading ? <ActivityIndicator color={spinnerColor} /> : null}
      <Text className={`font-sans-medium text-base ${classes.label}`}>{label}</Text>
    </Pressable>
  );
}
