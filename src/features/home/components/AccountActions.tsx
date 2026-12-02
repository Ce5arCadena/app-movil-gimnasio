// Provisional: T8 (perfil) reemplaza estos botones.
import { useRouter } from 'expo-router';

import { CHANGE_PASSWORD_LABEL, SIGN_OUT_LABEL, useLogout } from '@/features/auth';
import { Button } from '@/shared/ui';

export function AccountActions() {
  const router = useRouter();
  const { signOut, isSigningOut } = useLogout();

  return (
    <>
      {/* navigate, a diferencia de push, no apila otra copia con dos toques seguidos. */}
      <Button
        label={CHANGE_PASSWORD_LABEL}
        onPress={() => router.navigate('/update-password')}
        variant="secondary"
      />
      <Button label={SIGN_OUT_LABEL} onPress={signOut} isLoading={isSigningOut} />
    </>
  );
}
