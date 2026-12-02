import type { NativeIntent } from 'expo-router';

import { toResetPasswordRoute } from '@/features/auth';

// Expo Router pasa por aquí el enlace que abre la app, y los que llegan después, antes de leerlos.
export const redirectSystemPath: NativeIntent['redirectSystemPath'] = ({ path }) =>
  toResetPasswordRoute(path);
