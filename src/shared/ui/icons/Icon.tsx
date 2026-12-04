import Svg, { Path } from 'react-native-svg';

import { sizes, useScaledSize, useThemeColor, type ThemeColorName } from '@/shared/theme';

import { iconPaths, type IconName } from './icon-paths';

const VIEW_BOX_SIZE = 24;
const DEFAULT_STROKE_WIDTH = 1.75;

export type IconProps = {
  name: IconName;
  // Si no se indica, usa el tamaño base de ícono ya escalado a la pantalla.
  size?: number;
  color?: ThemeColorName;
  strokeWidth?: number;
  // Solo para íconos que comunican algo por sí solos; los decorativos se ocultan al lector.
  accessibilityLabel?: string;
};

export function Icon({
  name,
  size,
  color = 'ink',
  strokeWidth = DEFAULT_STROKE_WIDTH,
  accessibilityLabel,
}: IconProps) {
  const scaled = useScaledSize();
  const stroke = useThemeColor(color);
  const finalSize = size ?? scaled(sizes.icon);

  return (
    <Svg
      width={finalSize}
      height={finalSize}
      viewBox={`0 0 ${VIEW_BOX_SIZE} ${VIEW_BOX_SIZE}`}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      accessible={accessibilityLabel !== undefined}
      accessibilityLabel={accessibilityLabel}
    >
      <Path d={iconPaths[name]} />
    </Svg>
  );
}
