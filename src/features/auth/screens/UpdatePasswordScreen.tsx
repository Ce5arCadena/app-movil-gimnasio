import { useRouter } from 'expo-router';

import { Button, Card, ScrollScreen, Text } from '@/shared/ui';

import { ChangePasswordForm } from '../components/ChangePasswordForm';
import { useChangePassword } from '../hooks/useChangePassword';
import { CHANGE_PASSWORD_TITLE, GO_BACK_LABEL } from '../messages';

export function UpdatePasswordScreen() {
  const router = useRouter();
  const { submit, serverErrors, submissionId, successMessage, isSubmitting } = useChangePassword();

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
      {successMessage ? (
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
      <Button label={GO_BACK_LABEL} onPress={goBack} variant="secondary" />
    </ScrollScreen>
  );
}
