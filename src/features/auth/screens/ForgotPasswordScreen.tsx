import { useRouter } from 'expo-router';

import { ScreenHeader, ScrollScreen } from '@/shared/ui';

import { ForgotPasswordForm } from '../components/ForgotPasswordForm';
import { ResultScreen } from '../components/ResultScreen';
import { useForgotPassword } from '../hooks/useForgotPassword';
import {
  BACK_TO_SIGN_IN_LABEL,
  FORGOT_PASSWORD_EXPLANATION,
  FORGOT_PASSWORD_TITLE,
  GO_TO_SIGN_IN_LABEL,
  RECOVERY_SENT_NOTE,
  RECOVERY_SENT_TITLE,
  USE_OTHER_EMAIL_LABEL,
} from '../messages';

export function ForgotPasswordScreen() {
  const router = useRouter();
  const { submit, serverErrors, submissionId, isSuccess, successMessage, isSubmitting, reset } =
    useForgotPassword();

  // dismissTo y no back: puede que el login no esté debajo de esta pantalla.
  function goToSignIn() {
    router.dismissTo('/login');
  }

  if (isSuccess) {
    return (
      <ResultScreen
        icon="mailSent"
        tone="accent"
        title={RECOVERY_SENT_TITLE}
        message={successMessage}
        note={RECOVERY_SENT_NOTE}
        primary={{ label: BACK_TO_SIGN_IN_LABEL, onPress: goToSignIn }}
        secondary={{ label: USE_OTHER_EMAIL_LABEL, onPress: reset }}
      />
    );
  }

  return (
    <ScrollScreen>
      <ScreenHeader
        title={FORGOT_PASSWORD_TITLE}
        subtitle={FORGOT_PASSWORD_EXPLANATION}
        backLabel={GO_TO_SIGN_IN_LABEL}
        onBack={goToSignIn}
      />
      <ForgotPasswordForm
        serverErrors={serverErrors}
        submissionId={submissionId}
        isSubmitting={isSubmitting}
        onSubmit={submit}
      />
    </ScrollScreen>
  );
}
