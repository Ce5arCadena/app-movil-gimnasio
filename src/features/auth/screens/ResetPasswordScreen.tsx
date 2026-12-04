import { useLocalSearchParams, usePreventRemove } from 'expo-router';

import { Button, ScrollScreen } from '@/shared/ui';

import { PasswordFormIntro } from '../components/PasswordFormIntro';
import { ResetLinkProblem } from '../components/ResetLinkProblem';
import { ResetPasswordForm } from '../components/ResetPasswordForm';
import { ResultScreen } from '../components/ResultScreen';
import { useResetPassword } from '../hooks/useResetPassword';
import { useResetPasswordExits } from '../hooks/useResetPasswordExits';
import {
  CREATE_PASSWORD_EXPLANATION,
  CREATE_PASSWORD_TITLE,
  DAMAGED_LINK_EXPLANATION,
  DAMAGED_LINK_MESSAGE,
  GO_TO_SIGN_IN_LABEL,
  PASSWORD_SAVED_TITLE,
} from '../messages';
import { readResetLink } from '../reset-link';
import type { LinkProblem, ResetLink } from '../types';

const DAMAGED_LINK: LinkProblem = {
  kind: 'damaged',
  message: DAMAGED_LINK_MESSAGE,
  explanation: DAMAGED_LINK_EXPLANATION,
};

export function ResetPasswordScreen() {
  const link = readResetLink(useLocalSearchParams());
  const { leave, goToForgotPassword, isSigningOut } = useResetPasswordExits();

  if (!link) {
    return (
      <ResetLinkProblem
        problem={DAMAGED_LINK}
        onForgotPassword={goToForgotPassword}
        leave={leave}
        isSigningOut={isSigningOut}
      />
    );
  }
  // Otro enlace puede abrirse sobre esta misma pantalla: con la clave empieza de cero.
  return <ResetPasswordAttempt key={link.token} link={link} />;
}

// Crear la contraseña con un enlace concreto: el formulario y su resultado.
function ResetPasswordAttempt({ link }: { link: ResetLink }) {
  const {
    submit,
    serverErrors,
    linkProblem,
    submissionId,
    isSuccess,
    successMessage,
    isSubmitting,
  } = useResetPassword(link);
  const { leave, goToSignIn, goToForgotPassword, isSigningOut } = useResetPasswordExits();
  // Quien sale a mitad del envío no se entera del resultado.
  usePreventRemove(isSubmitting);

  if (linkProblem) {
    return (
      <ResetLinkProblem
        problem={linkProblem}
        onForgotPassword={goToForgotPassword}
        leave={leave}
        isSigningOut={isSigningOut}
      />
    );
  }
  if (isSuccess) {
    return (
      <ResultScreen
        icon="check"
        tone="success"
        title={PASSWORD_SAVED_TITLE}
        message={successMessage}
        primary={{ label: GO_TO_SIGN_IN_LABEL, onPress: goToSignIn, isLoading: isSigningOut }}
      />
    );
  }
  return (
    <ScrollScreen>
      <PasswordFormIntro title={CREATE_PASSWORD_TITLE} subtitle={CREATE_PASSWORD_EXPLANATION} />
      <ResetPasswordForm
        serverErrors={serverErrors}
        submissionId={submissionId}
        isSubmitting={isSubmitting}
        onSubmit={submit}
      />
      <Button {...leave} variant="ghost" disabled={isSubmitting} />
    </ScrollScreen>
  );
}
