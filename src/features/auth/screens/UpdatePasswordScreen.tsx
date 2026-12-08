import { usePreventRemove, useRouter } from 'expo-router';

import { Banner, ScreenHeader, ScrollScreen } from '@/shared/ui';

import { ChangePasswordForm } from '../components/ChangePasswordForm';
import { useChangePassword } from '../hooks/useChangePassword';
import {
  CHANGE_PASSWORD_EXPLANATION,
  CHANGE_PASSWORD_LABEL,
  CHANGE_PASSWORD_TITLE,
  CURRENT_PASSWORD_LABEL,
  CURRENT_PASSWORD_PLACEHOLDER,
  PROFILE_LABEL,
} from '../messages';

export function UpdatePasswordScreen() {
  const router = useRouter();
  const { submit, serverErrors, submissionId, isSuccess, successMessage, isSubmitting } =
    useChangePassword();
  // Quien sale a mitad del envío no se entera del resultado. Esto bloquea toda forma de volver
  // (también el gesto de iOS y el botón de Android), pero no a las guardas si cambia la sesión.
  usePreventRemove(isSubmitting);

  function goBack() {
    // Si se abrió directamente por su dirección no hay pantalla anterior.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/profile');
    }
  }

  return (
    <ScrollScreen>
      {/* Solo se abre desde el perfil. */}
      <ScreenHeader
        title={CHANGE_PASSWORD_TITLE}
        subtitle={CHANGE_PASSWORD_EXPLANATION}
        backLabel={PROFILE_LABEL}
        onBack={goBack}
      />
      {isSuccess ? (
        <Banner tone="success" message={successMessage} />
      ) : (
        <ChangePasswordForm
          currentPasswordLabel={CURRENT_PASSWORD_LABEL}
          currentPasswordPlaceholder={CURRENT_PASSWORD_PLACEHOLDER}
          submitLabel={CHANGE_PASSWORD_LABEL}
          serverErrors={serverErrors}
          submissionId={submissionId}
          isSubmitting={isSubmitting}
          onSubmit={submit}
        />
      )}
    </ScrollScreen>
  );
}
