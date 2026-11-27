import { useSession } from '@/core/session';
import { Button, ErrorState, Screen } from '@/shared/ui';

import { GO_TO_SIGN_IN_LABEL } from '../messages';

type ConnectionErrorScreenProps = {
  message: string;
};

export function ConnectionErrorScreen({ message }: ConnectionErrorScreenProps) {
  const { retryRestore, endSession } = useSession();

  return (
    <Screen>
      <ErrorState message={message} onRetry={retryRestore} />
      {/* Salida por si el fallo no se resuelve reintentando. */}
      <Button label={GO_TO_SIGN_IN_LABEL} onPress={() => void endSession()} variant="secondary" />
    </Screen>
  );
}
