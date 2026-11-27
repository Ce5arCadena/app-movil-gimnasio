import { useState } from 'react';
import { Pressable, Text } from 'react-native';

import { TextField, type TextFieldProps } from './TextField';

const SHOW_LABEL = 'Mostrar';
const HIDE_LABEL = 'Ocultar';

export type PasswordFieldProps = Omit<
  TextFieldProps,
  'secureTextEntry' | 'autoCapitalize' | 'autoCorrect' | 'accessory'
>;

// Campo de contraseña: oculto al aparecer y cada uno decide por separado si se muestra.
export function PasswordField(props: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <TextField
      {...props}
      secureTextEntry={!isVisible}
      // También con el texto a la vista: el teclado no debe cambiar mayúsculas ni palabras.
      autoCapitalize="none"
      autoCorrect={false}
      accessory={
        <VisibilityToggle
          fieldLabel={props.label}
          isVisible={isVisible}
          onPress={() => setIsVisible((current) => !current)}
        />
      }
    />
  );
}

type VisibilityToggleProps = {
  fieldLabel: string;
  isVisible: boolean;
  onPress: () => void;
};

// Para que pulsarlo no cierre el teclado, un contenedor con scroll debe usar
// keyboardShouldPersistTaps="handled".
function VisibilityToggle({ fieldLabel, isVisible, onPress }: VisibilityToggleProps) {
  const actionLabel = isVisible ? HIDE_LABEL : SHOW_LABEL;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      // Nombra el campo porque puede haber varios controles iguales en la pantalla.
      accessibilityLabel={`${actionLabel} ${fieldLabel}`}
      className="min-h-touch min-w-touch items-center justify-center px-sm"
    >
      <Text className="font-sans-medium text-sm text-link">{actionLabel}</Text>
    </Pressable>
  );
}
