import { useSession } from '@/core/session';
import { RETRY_LABEL } from '@/shared/ui';

import { ResultScreen } from '../components/ResultScreen';
import { CONNECTION_ERROR_TITLE, GO_TO_SIGN_IN_LABEL } from '../messages';

type ConnectionErrorScreenProps = {
  message: string;
};

export function ConnectionErrorScreen({ message }: ConnectionErrorScreenProps) {
  const { retryRestore, endSession } = useSession();

  return (
    <ResultScreen
      icon="offline"
      tone="danger"
      title={CONNECTION_ERROR_TITLE}
      message={message}
      // Al reintentar, la sesión vuelve a "cargando" y se ve SessionLoadingScreen.
      primary={{ label: RETRY_LABEL, onPress: retryRestore }}
      // Salida por si el fallo no se resuelve reintentando.
      secondary={{ label: GO_TO_SIGN_IN_LABEL, onPress: () => void endSession() }}
    />
  );
}
