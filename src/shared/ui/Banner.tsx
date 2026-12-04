import { Pressable, View } from 'react-native';

import { space, useScaledSize, type ThemeColorName } from '../theme';
import { Icon, type IconName } from './icons';
import { Text } from './Text';
import { ICON_STROKE_WIDTH } from './ui-constants';

export type BannerTone = 'info' | 'success' | 'warning' | 'danger';

type ToneStyle = {
  container: string;
  tile: string;
  icon: IconName;
  iconColor: ThemeColorName;
};

// Colores con opacidad: fondo 7 %, borde 25 % y recuadro del ícono 15 %.
const toneStyles: Record<BannerTone, ToneStyle> = {
  info: {
    container: 'border-focus/25 bg-focus/[0.07]',
    tile: 'bg-focus/15',
    icon: 'info',
    iconColor: 'link',
  },
  success: {
    container: 'border-success/25 bg-success/[0.07]',
    tile: 'bg-success/15',
    icon: 'success',
    iconColor: 'success',
  },
  warning: {
    container: 'border-warning/25 bg-warning/[0.07]',
    tile: 'bg-warning/15',
    icon: 'warning',
    iconColor: 'warning',
  },
  danger: {
    container: 'border-danger/25 bg-danger/[0.07]',
    tile: 'bg-danger/15',
    icon: 'error',
    iconColor: 'danger',
  },
};

const TILE_SIZE = 32;
const TILE_ICON_SIZE = 18;
const CLOSE_ICON_SIZE = 16;
const CLOSE_LABEL = 'Cerrar aviso';

export type BannerProps = {
  tone?: BannerTone;
  title?: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onClose?: () => void;
};

// Aviso en línea. Danger y warning se anuncian como alerta; info y success, como texto.
export function Banner({
  tone = 'info',
  title,
  message,
  actionLabel,
  onAction,
  onClose,
}: BannerProps) {
  const scaled = useScaledSize();
  const style = toneStyles[tone];
  const isAlert = tone === 'danger' || tone === 'warning';
  const tileSize = scaled(TILE_SIZE);
  const hasAction = actionLabel !== undefined && onAction !== undefined;

  return (
    <View
      accessibilityRole={isAlert ? 'alert' : 'text'}
      accessibilityLiveRegion="polite"
      className={`flex-row items-start gap-sm rounded-card border p-sm ${style.container}`}
    >
      <View
        className={`items-center justify-center rounded-md ${style.tile}`}
        style={{ width: tileSize, height: tileSize }}
      >
        <Icon
          name={style.icon}
          size={scaled(TILE_ICON_SIZE)}
          color={style.iconColor}
          strokeWidth={ICON_STROKE_WIDTH}
        />
      </View>
      <View className="flex-1 gap-xs pt-xs">
        {title ? (
          <Text role="bodySm" className="font-sans-semibold">
            {title}
          </Text>
        ) : null}
        <Text role="bodySm">{message}</Text>
        {hasAction ? (
          <Pressable
            onPress={onAction}
            hitSlop={space.sm}
            accessibilityRole="button"
            className="min-h-touch justify-center self-start rounded-md active:bg-surface-2"
          >
            <Text role="label" color="link">
              {actionLabel}
            </Text>
          </Pressable>
        ) : null}
      </View>
      {onClose ? (
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={CLOSE_LABEL}
          // El recuadro mide 32 pt: hitSlop lo lleva a un área táctil de al menos 44.
          hitSlop={space.sm}
          className="items-center justify-center rounded-md"
          style={{ width: tileSize, height: tileSize }}
        >
          <Icon
            name="close"
            size={scaled(CLOSE_ICON_SIZE)}
            color="ink-soft"
            strokeWidth={ICON_STROKE_WIDTH}
          />
        </Pressable>
      ) : null}
    </View>
  );
}
