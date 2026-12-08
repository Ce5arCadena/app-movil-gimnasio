import { View } from 'react-native';

import type { FormErrors } from '@/core/api';
import { Banner, Button, PasswordField, Text } from '@/shared/ui';

import {
  FORGOTTEN_PASSWORD_REMINDER,
  RELEASE_ACCESS_LABEL,
  RELEASE_PASSWORD_LABEL,
  RELEASE_PASSWORD_PLACEHOLDER,
  RELEASING_LABEL,
} from '../messages';

type ReleaseAccessFormProps = {
  password: string;
  errors: FormErrors<'password'>;
  isReleasing: boolean;
  onChangePassword: (value: string) => void;
  onSubmit: () => void;
};

export function ReleaseAccessForm({
  password,
  errors,
  isReleasing,
  onChangePassword,
  onSubmit,
}: ReleaseAccessFormProps) {
  return (
    <>
      {errors.general ? <Banner tone="danger" message={errors.general} /> : null}
      <View className="gap-sm">
        {/* La tecla "listo" solo cierra el teclado: una acción irreversible se pide con su botón. */}
        <PasswordField
          label={RELEASE_PASSWORD_LABEL}
          placeholder={RELEASE_PASSWORD_PLACEHOLDER}
          value={password}
          onChangeText={onChangePassword}
          error={errors.password}
          disabled={isReleasing}
          autoComplete="current-password"
          textContentType="password"
          returnKeyType="done"
        />
        <Text role="label" color="ink-soft">
          {FORGOTTEN_PASSWORD_REMINDER}
        </Text>
      </View>
      {/* Al fondo de la pantalla cuando sobra espacio; si no, sigue al contenido en el scroll. */}
      <View className="mt-auto">
        <Button
          label={RELEASE_ACCESS_LABEL}
          loadingLabel={RELEASING_LABEL}
          variant="danger-solid"
          isLoading={isReleasing}
          onPress={onSubmit}
        />
      </View>
    </>
  );
}
