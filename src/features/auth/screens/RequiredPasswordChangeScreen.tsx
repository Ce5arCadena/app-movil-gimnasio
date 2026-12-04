import { useSession } from '@/core/session';
import { Button, ScrollScreen } from '@/shared/ui';

import { ChangePasswordForm } from '../components/ChangePasswordForm';
import { PasswordFormIntro } from '../components/PasswordFormIntro';
import { useChangePassword } from '../hooks/useChangePassword';
import { useLogout } from '../hooks/useLogout';
import {
  REQUIRED_CHANGE_EXPLANATION,
  REQUIRED_CHANGE_TITLE,
  SAVE_AND_CONTINUE_LABEL,
  SIGN_OUT_LABEL,
  TEMPORARY_PASSWORD_LABEL,
  TEMPORARY_PASSWORD_PLACEHOLDER,
} from '../messages';

export function RequiredPasswordChangeScreen() {
  const { completePasswordChange } = useSession();
  // Al cambiar el estado de la sesión, las guardas de rutas llevan a la app.
  const { submit, serverErrors, submissionId, isSubmitting } =
    useChangePassword(completePasswordChange);
  const { signOut, isSigningOut } = useLogout();

  return (
    <ScrollScreen>
      <PasswordFormIntro title={REQUIRED_CHANGE_TITLE} subtitle={REQUIRED_CHANGE_EXPLANATION} />
      <ChangePasswordForm
        currentPasswordLabel={TEMPORARY_PASSWORD_LABEL}
        currentPasswordPlaceholder={TEMPORARY_PASSWORD_PLACEHOLDER}
        submitLabel={SAVE_AND_CONTINUE_LABEL}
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
        variant="ghost"
        icon="logout"
      />
    </ScrollScreen>
  );
}
