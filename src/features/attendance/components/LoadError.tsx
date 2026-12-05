import { isApiError } from '@/core/api';
import { ErrorState, type StateLayout } from '@/shared/ui';

export type LoadErrorProps = {
  error: unknown;
  fallbackMessage: string;
  onRetry: () => void;
  layout?: StateLayout;
};

// Muestra el mensaje del servidor si lo hay; si no, uno propio.
export function LoadError({ error, fallbackMessage, onRetry, layout }: LoadErrorProps) {
  const message = isApiError(error) ? error.message : fallbackMessage;
  return <ErrorState message={message} onRetry={onRetry} layout={layout} />;
}
