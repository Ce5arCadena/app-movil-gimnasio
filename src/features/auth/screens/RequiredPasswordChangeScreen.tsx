import { useSession } from '@/core/session';
import { Button, ScrollScreen, Text } from '@/shared/ui';

import { ChangePasswordForm } from '../components/ChangePasswordForm';
import { useChangePassword } from '../hooks/useChangePassword';
import { useLogout } from '../hooks/useLogout';
import { CHANGE_PASSWORD_TITLE, REQUIRED_CHANGE_EXPLANATION, SIGN_OUT_LABEL } from '../messages';

export function RequiredPasswordChangeScreen() {
  const { completePasswordChange } = useSession();
  // Al cambiar el estado de la sesión, las guardas de rutas llevan a la app.
  const { submit, serverErrors, submissionId, isSubmitting } =
    useChangePassword(completePasswordChange);
  const { signOut, isSigningOut } = useLogout();

  return (
    <ScrollScreen>
      <Text variant="title">{CHANGE_PASSWORD_TITLE}</Text>
      <Text>{REQUIRED_CHANGE_EXPLANATION}</Text>
      <ChangePasswordForm
        serverErrors={serverErrors}
        submissionId={submissionId}
        isSubmitting={isSubmitting}
        onSubmit={submit}
      />
      {/* Salida para quien no recuerde la contraseña que le dieron. */}
      <Button
        label={SIGN_OUT_LABEL}
        onPress={signOut}
        isLoading={isSigningOut}
        variant="secondary"
      />
    </ScrollScreen>
  );
}
