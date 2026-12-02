import { usePreventRemove, useRouter } from 'expo-router';

import { Button, Card, ScrollScreen, Text } from '@/shared/ui';

import { ChangePasswordForm } from '../components/ChangePasswordForm';
import { useChangePassword } from '../hooks/useChangePassword';
import { CHANGE_PASSWORD_TITLE, GO_BACK_LABEL } from '../messages';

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
      router.replace('/');
    }
  }

  return (
    <ScrollScreen>
      <Text variant="title">{CHANGE_PASSWORD_TITLE}</Text>
      {isSuccess ? (
        <Card>
          <Text>{successMessage}</Text>
        </Card>
      ) : (
        <ChangePasswordForm
          serverErrors={serverErrors}
          submissionId={submissionId}
          isSubmitting={isSubmitting}
          onSubmit={submit}
        />
      )}
      <Button label={GO_BACK_LABEL} onPress={goBack} variant="secondary" disabled={isSubmitting} />
    </ScrollScreen>
  );
}
