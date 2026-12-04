import Svg, { Defs, G, Path, Pattern, Rect } from 'react-native-svg';

import { useThemeColor } from '@/shared/theme';

type Glyph = {
  path: string;
  x: number;
  y: number;
  scale: number;
};

// Persona levantando barra, mancuerna, pesa rusa y persona corriendo.
const GLYPHS: readonly Glyph[] = [
  {
    path: 'M12 8a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z M3 4h18 M5 2v4 M19 2v4 M7 4l2.5 5.5h5L17 4 M12 9.5V15 M12 15l-3.5 6 M12 15l3.5 6',
    x: 14,
    y: 12,
    scale: 1.5,
  },
  { path: 'M5 12h14 M7 8v8 M17 8v8 M4 10v4 M20 10v4', x: 90, y: 22, scale: 1.4 },
  {
    path: 'M9 9V8a3 3 0 0 1 6 0v1 M12 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12z',
    x: 20,
    y: 90,
    scale: 1.35,
  },
  {
    path: 'M15 6a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z M13.5 8 10 12.5l3 2.5-1.5 6 M10 12.5H6.5 M13.5 8l3 3.5h3 M13 15l-4.5 3',
    x: 92,
    y: 84,
    scale: 1.5,
  },
];

const TILE_SIZE = 150;
const TILE_ROTATION_DEG = -10;
const GLYPH_STROKE_WIDTH = 1.1;
const DEFAULT_OPACITY = 0.4;

export type GymPatternProps = {
  // Identificador del patrón SVG: debe ser único entre los patrones visibles a la vez.
  id: string;
  opacity?: number;
};

// Capa absoluta que rellena su contenedor; trazo accent-400 sobre el fondo plano del contenedor.
export function GymPattern({ id, opacity = DEFAULT_OPACITY }: GymPatternProps) {
  const stroke = useThemeColor('accent-400');

  return (
    <Svg
      style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      width="100%"
      height="100%"
      pointerEvents="none"
    >
      <Defs>
        <Pattern
          id={id}
          width={TILE_SIZE}
          height={TILE_SIZE}
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${TILE_ROTATION_DEG})`}
        >
          <G
            fill="none"
            stroke={stroke}
            strokeWidth={GLYPH_STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={opacity}
          >
            {GLYPHS.map((glyph) => (
              <Path
                key={glyph.path}
                d={glyph.path}
                transform={`translate(${glyph.x} ${glyph.y}) scale(${glyph.scale})`}
              />
            ))}
          </G>
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}
