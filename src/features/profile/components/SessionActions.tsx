import { View } from 'react-native';

import { CHANGE_PASSWORD_LABEL, SIGN_OUT_LABEL } from '@/features/auth';
import { space } from '@/shared/theme';
import { Card } from '@/shared/ui';

import { ActionRow } from './ActionRow';
import { RowDivider } from './RowDivider';

type SessionActionsProps = {
  onChangePassword: () => void;
  onSignOut: () => void;
};

export function SessionActions({ onChangePassword, onSignOut }: SessionActionsProps) {
  return (
    <Card layout="rows">
      <ActionRow icon="key" label={CHANGE_PASSWORD_LABEL} onPress={onChangePassword} opensScreen />
      {/* Entre acciones el separador llega más cerca del borde que entre datos. */}
      <View style={{ marginHorizontal: -space.sm }}>
        <RowDivider />
      </View>
      <ActionRow icon="logout" label={SIGN_OUT_LABEL} onPress={onSignOut} />
    </Card>
  );
}
