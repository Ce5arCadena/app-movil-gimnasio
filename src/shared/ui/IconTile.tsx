import { View } from 'react-native';

import { useScaledSize, type ThemeColorName } from '../theme';
import { Icon, type IconName } from './icons';

export type IconTileTone = 'accent' | 'success' | 'warning' | 'danger' | 'neutral' | 'info';

const toneStyles: Record<IconTileTone, { background: string; icon: ThemeColorName }> = {
  accent: { background: 'bg-sel-bg', icon: 'link' },
  success: { background: 'bg-success/15', icon: 'success' },
  warning: { background: 'bg-warning/15', icon: 'warning' },
  danger: { background: 'bg-danger/10', icon: 'danger' },
  neutral: { background: 'bg-surface-2', icon: 'ink-soft' },
  info: { background: 'bg-surface-2', icon: 'focus' },
};

const DEFAULT_SIZE = 56;
// Radio proporcional al lado: esquinas redondeadas parecidas en cualquier tamaño.
const RADIUS_DIVISOR = 3.1;
const ICON_RATIO = 0.46;
const TILE_ICON_STROKE_WIDTH = 1.8;

export type IconTileProps = {
  name: IconName;
  tone?: IconTileTone;
  // Lado base en puntos; se escala según la pantalla.
  size?: number;
  // Lado base del ícono; sin él, proporcional al recuadro.
  iconSize?: number;
};

export function IconTile({ name, tone = 'accent', size = DEFAULT_SIZE, iconSize }: IconTileProps) {
  const scaled = useScaledSize();
  const side = scaled(size);
  const styles = toneStyles[tone];
  const glyphSize = iconSize === undefined ? Math.round(side * ICON_RATIO) : scaled(iconSize);

  return (
    <View
      className={`items-center justify-center ${styles.background}`}
      style={{ width: side, height: side, borderRadius: side / RADIUS_DIVISOR }}
    >
      <Icon name={name} size={glyphSize} color={styles.icon} strokeWidth={TILE_ICON_STROKE_WIDTH} />
    </View>
  );
}
