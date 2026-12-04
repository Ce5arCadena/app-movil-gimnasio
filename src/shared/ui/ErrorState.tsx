import { View } from 'react-native';

import { Button } from './Button';
import { IconTile } from './IconTile';
import { STATE_TILE_SIZE, stateLayoutClass, type StateLayout } from './state-layout';
import { Text } from './Text';
import { RETRY_LABEL } from './ui-constants';

const DEFAULT_TITLE = 'No pudimos cargar la información';

export type ErrorStateProps = {
  message: string;
  onRetry: () => void;
  title?: string;
  layout?: StateLayout;
};

export function ErrorState({
  message,
  onRetry,
  title = DEFAULT_TITLE,
  layout = 'screen',
}: ErrorStateProps) {
  return (
    <View accessibilityRole="alert" className={stateLayoutClass[layout]}>
      <IconTile name="offline" tone="danger" size={STATE_TILE_SIZE} />
      <Text role="sectionTitle" style={{ textAlign: 'center' }}>
        {title}
      </Text>
      <Text role="bodySm" color="ink-soft" style={{ textAlign: 'center' }}>
        {message}
      </Text>
      {/* Sin argumentos: onRetry no debe recibir el evento táctil. */}
      <Button
        label={RETRY_LABEL}
        onPress={() => onRetry()}
        variant="secondary"
        size="sm"
        fullWidth={false}
      />
    </View>
  );
}
