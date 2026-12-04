import { useState } from 'react';
import { Pressable } from 'react-native';

import { sizes, space, useScaledSize } from '../theme';
import { Icon, type IconName } from './icons';
import { TextField, type TextFieldProps } from './TextField';

const SHOW_LABEL = 'Mostrar contraseña';
const HIDE_LABEL = 'Ocultar contraseña';

export type PasswordFieldProps = Omit<
  TextFieldProps,
  'secureTextEntry' | 'autoCapitalize' | 'autoCorrect' | 'trailing' | 'icon'
> & {
  icon?: IconName;
};

// Campo de contraseña: oculto al aparecer y cada uno decide por separado si se muestra.
export function PasswordField({ icon = 'lock', ...props }: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <TextField
      {...props}
      icon={icon}
      secureTextEntry={!isVisible}
      // También con el texto a la vista: el teclado no debe cambiar mayúsculas ni palabras.
      autoCapitalize="none"
      autoCorrect={false}
      trailing={
        <VisibilityToggle
          isVisible={isVisible}
          onPress={() => setIsVisible((current) => !current)}
        />
      }
    />
  );
}

type VisibilityToggleProps = {
  isVisible: boolean;
  onPress: () => void;
};

// Para que pulsarlo no cierre el teclado, un contenedor con scroll debe usar
// keyboardShouldPersistTaps="handled".
function VisibilityToggle({ isVisible, onPress }: VisibilityToggleProps) {
  const scaled = useScaledSize();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={isVisible ? HIDE_LABEL : SHOW_LABEL}
      hitSlop={space.xs}
      className="min-h-touch min-w-touch items-center justify-center rounded-md active:bg-surface-2"
    >
      <Icon name={isVisible ? 'eyeOff' : 'eye'} size={scaled(sizes.iconLg)} color="ink-soft" />
    </Pressable>
  );
}
