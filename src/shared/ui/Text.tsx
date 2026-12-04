import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native';

import { getMaxFontSizeMultiplier, typeRole, useThemeColor } from '../theme';
import type { ThemeColorName, TypeRole } from '../theme';

// "role" de React Native es el rol de accesibilidad; aquí es el rol tipográfico.
export type TextProps = Omit<NativeTextProps, 'role'> & {
  role?: TypeRole;
  color?: ThemeColorName;
  // Cifras del mismo ancho: evitan que horas y montos "bailen" al cambiar.
  tabular?: boolean;
  uppercase?: boolean;
};

export function Text({
  role = 'body',
  color = 'ink',
  tabular = false,
  uppercase = false,
  style,
  ...rest
}: TextProps) {
  const resolvedColor = useThemeColor(color);

  return (
    <NativeText
      maxFontSizeMultiplier={getMaxFontSizeMultiplier(role)}
      style={[
        typeRole[role],
        { color: resolvedColor },
        tabular ? { fontVariant: ['tabular-nums'] } : null,
        uppercase ? { textTransform: 'uppercase' } : null,
        style,
      ]}
      {...rest}
    />
  );
}
