import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useMotion, useScaledSize } from '../theme';
import { Icon } from './icons';
import { Text } from './Text';

const MARK_SIZE = 18;
const CHECK_SIZE = 11;
const CHECK_STROKE_WIDTH = 3.4;

export type PasswordRequirement = {
  label: string;
  met: boolean;
};

export type PasswordRequirementsProps = {
  // Reglas ya evaluadas: aquí solo se dibujan.
  requirements: PasswordRequirement[];
};

function RequirementItem({ label, met }: PasswordRequirement) {
  const motion = useMotion();
  const scaled = useScaledSize();
  const markClass = met ? 'bg-success' : 'border-[1.5px] border-ink-faint';
  const markSize = scaled(MARK_SIZE);

  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${met ? 'cumplido' : 'pendiente'}`}
      className="w-1/2 flex-row items-center gap-sm"
    >
      <View
        className={`items-center justify-center rounded-full ${markClass}`}
        style={{ width: markSize, height: markSize }}
      >
        {met ? (
          <Animated.View entering={motion.pop()}>
            <Icon
              name="check"
              size={scaled(CHECK_SIZE)}
              color="primary-ink"
              strokeWidth={CHECK_STROKE_WIDTH}
            />
          </Animated.View>
        ) : null}
      </View>
      <Text role="label" color={met ? 'ink' : 'ink-soft'} style={{ flex: 1 }}>
        {label}
      </Text>
    </View>
  );
}

export function PasswordRequirements({ requirements }: PasswordRequirementsProps) {
  return (
    <View
      accessibilityRole="list"
      accessibilityLabel="Requisitos de la contraseña"
      className="flex-row flex-wrap gap-y-sm rounded-field bg-surface-2 p-md"
    >
      {requirements.map((requirement) => (
        <RequirementItem key={requirement.label} {...requirement} />
      ))}
    </View>
  );
}
