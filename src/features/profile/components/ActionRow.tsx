import { Pressable } from 'react-native';

import { sizes, useScaledSize, type ThemeColorName, type TypeRole } from '@/shared/theme';
import { Icon, IconTile, Text, type IconName } from '@/shared/ui';

// 'danger', para acciones que no se deshacen, es además un bloque propio en rojo suave.
type ActionTone = 'accent' | 'danger';

type ToneStyle = {
  container: string;
  labelRole: TypeRole;
  labelColor: ThemeColorName;
  chevronColor: ThemeColorName;
};

const toneStyles: Record<ActionTone, ToneStyle> = {
  accent: { container: '', labelRole: 'rowText', labelColor: 'ink', chevronColor: 'ink-faint' },
  danger: {
    container: 'rounded-card border-[1.5px] border-danger/30 bg-danger/5 px-md',
    labelRole: 'button',
    labelColor: 'danger',
    chevronColor: 'danger',
  },
};

type ActionRowProps = {
  icon: IconName;
  label: string;
  onPress: () => void;
  tone?: ActionTone;
  // Lleva flecha: al tocarla se abre otra pantalla.
  opensScreen?: boolean;
};

export function ActionRow({
  icon,
  label,
  onPress,
  tone = 'accent',
  opensScreen = false,
}: ActionRowProps) {
  const scaled = useScaledSize();
  const style = toneStyles[tone];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      className={`flex-row items-center py-sm active:opacity-60 ${style.container}`}
      style={{ minHeight: scaled(sizes.actionRowMinHeight), gap: scaled(sizes.rowGap) }}
    >
      <IconTile name={icon} tone={tone} size={sizes.rowTile} iconSize={sizes.rowTileIcon} />
      <Text role={style.labelRole} color={style.labelColor} className="flex-1">
        {label}
      </Text>
      {opensScreen ? (
        <Icon name="chevronRight" size={scaled(sizes.iconMd)} color={style.chevronColor} />
      ) : null}
    </Pressable>
  );
}
