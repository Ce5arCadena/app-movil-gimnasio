import { useRouter } from 'expo-router';

import { Button, Card, ScrollScreen, Text } from '@/shared/ui';

import { ForgotPasswordForm } from '../components/ForgotPasswordForm';
import { useForgotPassword } from '../hooks/useForgotPassword';
import {
  FORGOT_PASSWORD_EXPLANATION,
  FORGOT_PASSWORD_TITLE,
  GO_TO_SIGN_IN_LABEL,
} from '../messages';

export function ForgotPasswordScreen() {
  const router = useRouter();
  const { submit, serverErrors, submissionId, isSuccess, successMessage, isSubmitting } =
    useForgotPassword();

  return (
    <ScrollScreen>
      <Text variant="title">{FORGOT_PASSWORD_TITLE}</Text>
      {isSuccess ? (
        <Card>
          <Text>{successMessage}</Text>
        </Card>
      ) : (
        <>
          <Text>{FORGOT_PASSWORD_EXPLANATION}</Text>
          <ForgotPasswordForm
            serverErrors={serverErrors}
            submissionId={submissionId}
            isSubmitting={isSubmitting}
            onSubmit={submit}
          />
        </>
      )}
      {/* dismissTo y no back: puede que el login no esté debajo de esta pantalla. */}
      <Button
        label={GO_TO_SIGN_IN_LABEL}
        onPress={() => router.dismissTo('/login')}
        variant="secondary"
      />
    </ScrollScreen>
  );
}
