// Provisional: la siguiente unidad de T3 pone aquí el formulario de cambio de contraseña.
import { Button, Screen, Text } from '@/shared/ui';

import { useLogout } from '../hooks/useLogout';
import { CHANGE_PASSWORD_TITLE, SIGN_OUT_LABEL } from '../messages';

export function ChangePasswordScreen() {
  const { signOut, isSigningOut } = useLogout();

  return (
    <Screen>
      <Text variant="title">{CHANGE_PASSWORD_TITLE}</Text>
      <Button label={SIGN_OUT_LABEL} onPress={signOut} isLoading={isSigningOut} />
    </Screen>
  );
}
