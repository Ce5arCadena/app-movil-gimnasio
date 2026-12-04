import { View } from 'react-native';

import { useScaledSize, type TypeRole } from '@/shared/theme';
import { Text } from '@/shared/ui';

import { APP_NAME } from '../messages';

type BrandMarkSize = 'small' | 'large';

type BrandMarkStyle = {
  dotSize: number;
  nameRole: TypeRole;
  nameClass: string;
};

const brandMarkStyles: Record<BrandMarkSize, BrandMarkStyle> = {
  small: { dotSize: 10, nameRole: 'bodySm', nameClass: 'font-sans-semibold' },
  large: { dotSize: 16, nameRole: 'screenTitle', nameClass: '' },
};

export type BrandMarkProps = {
  size: BrandMarkSize;
};

// Marca sobre fondo accent-800: puntito y nombre del producto, en blanco fijo.
export function BrandMark({ size }: BrandMarkProps) {
  const scaled = useScaledSize();
  const style = brandMarkStyles[size];
  const dotSize = scaled(style.dotSize);

  return (
    <View className="flex-row items-center gap-sm">
      <View className="rounded-full bg-accent-200" style={{ width: dotSize, height: dotSize }} />
      <Text role={style.nameRole} color="onAccentFixed" className={style.nameClass}>
        {APP_NAME}
      </Text>
    </View>
  );
}
