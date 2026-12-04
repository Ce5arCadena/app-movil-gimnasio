import { View } from 'react-native';

import { initials } from '../lib';
import { sizes, useScaledSize, useThemeColor, type ColorToken } from '../theme';
import { Text } from './Text';

export type AvatarSize = 'sm' | 'md' | 'lg';

// Tres combinaciones de fondo y letras con contraste de al menos 5:1.
type Palette = { background: ColorToken; foreground: ColorToken };

const DEFAULT_PALETTE: Palette = { background: 'accent-200', foreground: 'accent-800' };

const palettes: Palette[] = [
  DEFAULT_PALETTE,
  { background: 'accent-800', foreground: 'accent-50' },
  { background: 'accent-50', foreground: 'accent-800' },
];

const diameters: Record<AvatarSize, number> = {
  sm: sizes.avatarSm,
  md: sizes.avatarMd,
  lg: sizes.avatarLg,
};

const fontSizes: Record<AvatarSize, number> = { sm: 13, md: 15, lg: 34 };
const INITIALS_LINE_HEIGHT_RATIO = 1.2;
const RING_WIDTH = 2;

// El mismo nombre siempre da el mismo color.
function paletteIndex(name: string): number {
  const sum = [...name].reduce((total, char) => total + char.charCodeAt(0), 0);
  return sum % palettes.length;
}

export type AvatarProps = {
  name: string;
  size?: AvatarSize;
};

export function Avatar({ name, size = 'md' }: AvatarProps) {
  const scaled = useScaledSize();
  const palette = palettes[paletteIndex(name)] ?? DEFAULT_PALETTE;
  const background = useThemeColor(palette.background);
  const diameter = scaled(diameters[size]);
  const fontSize = scaled(fontSizes[size]);

  const disc = (
    <View
      className="h-full w-full items-center justify-center rounded-full"
      style={{ backgroundColor: background }}
    >
      <Text
        role="metric"
        color={palette.foreground}
        accessibilityLabel={name}
        style={{
          fontSize,
          lineHeight: fontSize * INITIALS_LINE_HEIGHT_RATIO,
          letterSpacing: 0,
        }}
      >
        {initials(name)}
      </Text>
    </View>
  );

  const box = { width: diameter, height: diameter };

  if (size === 'sm') {
    return <View style={box}>{disc}</View>;
  }
  if (size === 'md') {
    return (
      <View className="rounded-full border-focus p-0.5" style={[box, { borderWidth: RING_WIDTH }]}>
        <View className="flex-1 rounded-full border-bg" style={{ borderWidth: RING_WIDTH }}>
          {disc}
        </View>
      </View>
    );
  }
  return (
    <View className="rounded-full bg-border p-0.5" style={box}>
      <View className="flex-1 rounded-full bg-bg p-1">{disc}</View>
    </View>
  );
}
