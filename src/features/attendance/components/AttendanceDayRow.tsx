import { View } from 'react-native';

import { Badge, Card, IconTile, Text } from '@/shared/ui';

import type { DayDescription } from '../attendance-month';
import { INSIDE_LABEL, NO_CHECK_OUT_MESSAGE } from '../messages';

const TILE_SIZE = 44;

export type AttendanceDayRowProps = {
  description: DayDescription;
};

// La salida puede ser una hora, "sin salida registrada" (día pasado) o "dentro" (hoy). Lo decide el servidor.
function CheckOutBadge({ description }: AttendanceDayRowProps) {
  if (description.status === 'missing') {
    return <Badge label={NO_CHECK_OUT_MESSAGE} tone="warning" icon="warning" />;
  }
  if (description.checkOut === null) {
    return <Badge label={INSIDE_LABEL} tone="accent" dot />;
  }
  return <Badge label={description.checkOut} icon="exit" />;
}

export function AttendanceDayRow({ description }: AttendanceDayRowProps) {
  return (
    <Card>
      <View className="flex-row items-center gap-md">
        <IconTile name="visit" tone="accent" size={TILE_SIZE} />
        <View className="flex-1 gap-xs">
          <Text role="body" className="font-sans-semibold" tabular>
            {description.date}
          </Text>
          <View className="flex-row flex-wrap gap-xs">
            <Badge label={description.checkIn} icon="enter" />
            <CheckOutBadge description={description} />
          </View>
        </View>
      </View>
    </Card>
  );
}
