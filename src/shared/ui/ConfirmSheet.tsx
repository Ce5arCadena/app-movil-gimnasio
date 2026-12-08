import type { ReactNode } from 'react';
import { View } from 'react-native';

import { BottomSheet } from './BottomSheet';
import { Button } from './Button';
import type { IconName } from './icons';
import { IconTile } from './IconTile';
import { Text } from './Text';
import { CANCEL_LABEL } from './ui-constants';

const LOADING_LABEL = 'Un momento…';
const TILE_SIZE = 48;

export type ConfirmSheetProps = {
  visible: boolean;
  icon: IconName;
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
  // Contenido opcional entre el mensaje y los botones, por ejemplo un campo.
  children?: ReactNode;
};

// Hoja inferior para confirmar una acción destructiva: botón destructivo arriba y "Cancelar" debajo.
export function ConfirmSheet({
  visible,
  icon,
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
  isLoading = false,
  children,
}: ConfirmSheetProps) {
  // Mientras la acción está en curso no se puede cerrar la hoja.
  function requestClose() {
    if (!isLoading) {
      onCancel();
    }
  }

  return (
    <BottomSheet visible={visible} onClose={requestClose} isDismissable={!isLoading}>
      <View className="flex-row items-start gap-md">
        <IconTile name={icon} tone="danger" size={TILE_SIZE} />
        <View className="flex-1 gap-xs">
          <Text role="cardTitle">{title}</Text>
          <Text role="bodySm" color="ink-soft">
            {message}
          </Text>
        </View>
      </View>
      {children}
      <View className="gap-sm">
        <Button
          label={confirmLabel}
          variant="danger-solid"
          isLoading={isLoading}
          loadingLabel={LOADING_LABEL}
          onPress={onConfirm}
        />
        <Button label={CANCEL_LABEL} variant="secondary" disabled={isLoading} onPress={onCancel} />
      </View>
    </BottomSheet>
  );
}
