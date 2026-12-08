import '../src/shared/theme/global.css';

import { useEffect } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { SessionQueryProvider } from '@/core/query';
import { SessionProvider, useSession } from '@/core/session';
import { ConnectionErrorScreen, SessionLoadingScreen } from '@/features/auth';
import { ThemeProvider, useAppFonts, useThemeColor } from '@/shared/theme';

SplashScreen.preventAutoHideAsync();

// Cuando una guarda falla, Expo Router redirige a la primera ruta permitida. Los grupos sin
// index no llevan _layout: la redirección apuntaría al grupo y "/(auth)" no se puede resolver.
function RootNavigator() {
  const { state } = useSession();
  const backgroundColor = useThemeColor('bg');

  if (state.status === 'loading') {
    return <SessionLoadingScreen />;
  }
  if (state.status === 'connection-error') {
    return <ConnectionErrorScreen message={state.message} />;
  }

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor } }}>
      <Stack.Protected guard={state.status === 'signed-out'}>
        <Stack.Screen name="(auth)/login" />
        <Stack.Screen name="(auth)/forgot-password" />
      </Stack.Protected>
      <Stack.Protected guard={state.status === 'signed-out' || state.status === 'signed-in'}>
        <Stack.Screen name="(auth)/reset-password" />
      </Stack.Protected>
      <Stack.Protected guard={state.status === 'must-change-password'}>
        <Stack.Screen name="(password-change)/change-password" />
      </Stack.Protected>
      <Stack.Protected guard={state.status === 'signed-in'}>
        <Stack.Screen name="(app)/(tabs)" />
        <Stack.Screen name="(app)/membership-history" />
        <Stack.Screen name="(app)/measurement-form" />
        <Stack.Screen name="(app)/update-password" />
        <Stack.Screen name="(app)/release-access" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  const fontsReady = useAppFonts();

  useEffect(() => {
    if (fontsReady) {
      SplashScreen.hideAsync();
    }
  }, [fontsReady]);

  if (!fontsReady) {
    return null;
  }

  return (
    <ThemeProvider>
      <SessionProvider>
        <SessionQueryProvider>
          <RootNavigator />
        </SessionQueryProvider>
      </SessionProvider>
    </ThemeProvider>
  );
}
