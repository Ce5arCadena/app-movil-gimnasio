import { usePreventRemove } from 'expo-router';

import { isApiError } from '@/core/api';
import { Card, ErrorState, LoadingIndicator, ScreenHeader, ScrollScreen, Text } from '@/shared/ui';

import { ReleaseAccessForm } from '../components/ReleaseAccessForm';
import { useProfile } from '../hooks/useProfile';
import { useReleaseAccess } from '../hooks/useReleaseAccess';
import {
  LOADING_PROFILE_LABEL,
  PROFILE_LOAD_ERROR_MESSAGE,
  PROFILE_LOAD_ERROR_TITLE,
  RELEASE_ACCESS_LABEL,
  RELEASE_BACK_LABEL,
  warnAboutRelease,
} from '../messages';

export type ReleaseAccessScreenProps = {
  onBack: () => void;
};

export function ReleaseAccessScreen({ onBack }: ReleaseAccessScreenProps) {
  // El aviso nombra al gimnasio, que sale del perfil.
  const { data, error, isPending, refetch } = useProfile();
  const { password, changePassword, release, errors, isReleasing } = useReleaseAccess();
  // Quien sale a mitad del envío no se entera del resultado. Esto bloquea toda forma de volver,
  // pero no a las guardas cuando la liberación cierra la sesión.
  usePreventRemove(isReleasing);

  function renderContent() {
    if (isPending) {
      return <LoadingIndicator layout="inline" label={LOADING_PROFILE_LABEL} />;
    }
    // Ya no está cargando y no hay dato: falló.
    if (data === undefined) {
      return (
        <ErrorState
          title={PROFILE_LOAD_ERROR_TITLE}
          message={isApiError(error) ? error.message : PROFILE_LOAD_ERROR_MESSAGE}
          onRetry={refetch}
          layout="inline"
        />
      );
    }
    return (
      <>
        <Card>
          <Text role="body">{warnAboutRelease(data.gym.name)}</Text>
        </Card>
        <ReleaseAccessForm
          password={password}
          errors={errors}
          isReleasing={isReleasing}
          onChangePassword={changePassword}
          onSubmit={release}
        />
      </>
    );
  }

  return (
    <ScrollScreen>
      <ScreenHeader title={RELEASE_ACCESS_LABEL} backLabel={RELEASE_BACK_LABEL} onBack={onBack} />
      {renderContent()}
    </ScrollScreen>
  );
}
