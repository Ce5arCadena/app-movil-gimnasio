import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from '@expo-google-fonts/poppins';

// Nombre con el que se registra cada archivo de fuente.
export const fontFamily = {
  sans: 'Poppins_400Regular',
  'sans-medium': 'Poppins_500Medium',
  'sans-semibold': 'Poppins_600SemiBold',
  'sans-bold': 'Poppins_700Bold',
} as const;

export const fontFiles = {
  [fontFamily.sans]: Poppins_400Regular,
  [fontFamily['sans-medium']]: Poppins_500Medium,
  [fontFamily['sans-semibold']]: Poppins_600SemiBold,
  [fontFamily['sans-bold']]: Poppins_700Bold,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
} as const;
