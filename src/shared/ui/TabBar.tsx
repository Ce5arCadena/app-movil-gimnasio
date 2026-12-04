import { useEffect, useState } from 'react';
import { Pressable, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  radius,
  sizes,
  space,
  useElevations,
  useMotion,
  useScaledSize,
  useScheme,
  useThemeRole,
} from '../theme';
import { Icon, type IconName } from './icons';
import { Text } from './Text';

const TAB_ICON_SIZE = 23;
const ACTIVE_STROKE_WIDTH = 2.1;
const INACTIVE_STROKE_WIDTH = 1.75;
// Aire entre el borde de la cápsula y el indicador de la pestaña activa.
const CAPSULE_INSET = 5;
const SELECTION_BORDER_WIDTH = 1.5;

export type TabBarItem = {
  key: string;
  label: string;
  icon: IconName;
};

export type TabBarProps = {
  items: TabBarItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

// Barra flotante de cápsula. No sabe de rutas: dibuja las pestañas y avisa cuál se toca.
export function TabBar({ items, activeIndex, onSelect }: TabBarProps) {
  const elevations = useElevations();
  const motion = useMotion();
  const scaled = useScaledSize();
  const isDark = useScheme() === 'dark';
  const { bottom: bottomInset } = useSafeAreaInsets();
  const selectionBackground = useThemeRole('selBg');
  const selectionBorder = useThemeRole('selBorder');

  const [rowWidth, setRowWidth] = useState(0);
  const indicatorX = useSharedValue(0);
  const itemWidth = rowWidth / items.length;

  // El resorte se lanza desde JS (respeta "reducir movimiento"), así que no puede ir dentro de un
  // worklet derivado: se dispara cuando cambia la pestaña activa o el ancho medido.
  useEffect(() => {
    indicatorX.set(motion.slide(activeIndex * itemWidth));
    // motion se crea en cada render: solo su `reduce` debe relanzar el resorte.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, itemWidth, indicatorX, motion.reduce]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
  }));

  function handleLayout(event: LayoutChangeEvent) {
    setRowWidth(event.nativeEvent.layout.width);
  }

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: 'absolute',
        left: space.md,
        right: space.md,
        bottom: bottomInset + scaled(sizes.tabBarGap),
      }}
    >
      <View
        accessibilityRole="tablist"
        className={`rounded-full border-[1.5px] bg-surface ${isDark ? 'border-border' : 'border-transparent'}`}
        style={[{ height: scaled(sizes.tabBarHeight), padding: CAPSULE_INSET }, elevations.tab]}
      >
        <View className="flex-1 flex-row" onLayout={handleLayout}>
          {rowWidth > 0 ? (
            <Animated.View
              pointerEvents="none"
              style={[
                {
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: 0,
                  width: itemWidth,
                  borderRadius: radius.full,
                  backgroundColor: selectionBackground,
                  borderColor: selectionBorder,
                  borderWidth: SELECTION_BORDER_WIDTH,
                },
                indicatorStyle,
              ]}
            />
          ) : null}
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            const color = isActive ? 'link' : 'ink-faint';
            return (
              <Pressable
                key={item.key}
                onPress={() => onSelect(index)}
                accessibilityRole="tab"
                accessibilityLabel={item.label}
                accessibilityState={{ selected: isActive }}
                className="min-h-touch flex-1 items-center justify-center gap-0.5 active:scale-95"
              >
                <Icon
                  name={item.icon}
                  size={TAB_ICON_SIZE}
                  color={color}
                  strokeWidth={isActive ? ACTIVE_STROKE_WIDTH : INACTIVE_STROKE_WIDTH}
                />
                <Text role="tab" color={color}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}
