// Provisional: T4 pone aquí la pantalla de inicio.
import { SIGN_OUT_LABEL, useLogout } from '@/features/auth';
import { Button, Screen, Text } from '@/shared/ui';

export function HomeScreen() {
  const { signOut, isSigningOut } = useLogout();

  return (
    <Screen>
      <Text variant="title">Sesión iniciada</Text>
      <Button label={SIGN_OUT_LABEL} onPress={signOut} isLoading={isSigningOut} />
    </Screen>
  );
}
