import { View } from 'react-native';

import { useScaledSize, useThemeColor, type ThemeColorName } from '../theme';
import { Icon, type IconName } from './icons';
import { Text } from './Text';

export type BadgeTone =
  'success' | 'warning' | 'danger' | 'accent' | 'neutral' | 'on-pass' | 'pass-accent';

type ToneStyle = { container: string; foreground: ThemeColorName; dot: string };

// Los fondos usan clases con opacidad. "on-pass" y "pass-accent" viven sobre la cabecera del pase;
// el fondo de "on-pass" es un color fijo (rol onAccentFixed), no una clase.
const toneStyles: Record<BadgeTone, ToneStyle> = {
  success: { container: 'bg-success/15', foreground: 'success', dot: 'bg-success' },
  warning: { container: 'bg-warning/10', foreground: 'warning', dot: 'bg-warning' },
  danger: { container: 'bg-danger', foreground: 'primary-ink', dot: 'bg-primary-ink' },
  accent: {
    container: 'border-[1.5px] border-sel-border bg-sel-bg',
    foreground: 'link',
    dot: 'bg-link',
  },
  neutral: { container: 'bg-ink-soft/10', foreground: 'ink-soft', dot: 'bg-ink-soft' },
  'on-pass': { container: '', foreground: 'passBadge', dot: 'bg-success' },
  'pass-accent': { container: 'bg-accent-800', foreground: 'accent-50', dot: 'bg-accent-50' },
};

const MIN_HEIGHT = 26;
const ICON_SIZE = 14;
const BADGE_ICON_STROKE_WIDTH = 2.2;

export type BadgeProps = {
  label: string;
  tone?: BadgeTone;
  icon?: IconName;
  dot?: boolean;
};

export function Badge({ label, tone = 'neutral', icon, dot = false }: BadgeProps) {
  const scaled = useScaledSize();
  const style = toneStyles[tone];
  const fixedBackground = useThemeColor('onAccentFixed');
  const backgroundStyle = tone === 'on-pass' ? { backgroundColor: fixedBackground } : null;

  return (
    <View
      accessible
      accessibilityLabel={label}
      className={`flex-row items-center gap-xs self-start rounded-full px-sm ${style.container}`}
      style={[{ minHeight: MIN_HEIGHT }, backgroundStyle]}
    >
      {dot ? <View className={`h-1.5 w-1.5 rounded-full ${style.dot}`} /> : null}
      {icon ? (
        <Icon
          name={icon}
          size={scaled(ICON_SIZE)}
          color={style.foreground}
          strokeWidth={BADGE_ICON_STROKE_WIDTH}
        />
      ) : null}
      <Text role="label" color={style.foreground}>
        {label}
      </Text>
    </View>
  );
}
