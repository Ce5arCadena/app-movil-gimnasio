import { Pressable, View } from 'react-native';

import { formatDate } from '@/shared/lib';
import { Badge, Card, Icon, Text } from '@/shared/ui';

import { describeMeasurement } from '../describe-measurement';
import { listRecordedEntries, type MeasurementEntry } from '../measurement-format';
import { SOURCE_ADMIN_LABEL, SOURCE_MEMBER_LABEL } from '../messages';
import type { Measurement } from '../types';

const CHEVRON_SIZE = 18;
const CHEVRON_STROKE_WIDTH = 2;
const NOTE_ICON_SIZE = 16;
const NOTE_ICON_STROKE_WIDTH = 1.8;

function MeasureChip({ entry }: { entry: MeasurementEntry }) {
  return (
    <View className="flex-row items-baseline gap-xs rounded-md bg-surface-2 px-sm py-xs">
      <Text role="caption" color="ink-soft">
        {entry.label}
      </Text>
      <Text role="bodySm" tabular className="font-sans-semibold">
        {`${entry.value} ${entry.unit}`}
      </Text>
    </View>
  );
}

export type MeasureRowProps = {
  measurement: Measurement;
  onEdit: (id: number) => void;
};

// La fecha es el titular; las medidas registradas, el apoyo. Solo se puede editar lo que el servidor
// permite (`can_edit`): las tomas del gimnasio son de solo lectura.
export function MeasureRow({ measurement, onEdit }: MeasureRowProps) {
  const entries = listRecordedEntries(measurement);
  const description = describeMeasurement(measurement);
  const sourceLabel = measurement.source === 'member' ? SOURCE_MEMBER_LABEL : SOURCE_ADMIN_LABEL;
  const sourceTone = measurement.source === 'member' ? 'neutral' : 'accent';

  const content = (
    <Card>
      <View className="flex-row items-center gap-sm">
        <Text role="body" className="flex-1 font-sans-semibold" tabular>
          {formatDate(measurement.measured_at)}
        </Text>
        <Badge label={sourceLabel} tone={sourceTone} />
        {measurement.can_edit ? (
          <Icon
            name="chevronRight"
            size={CHEVRON_SIZE}
            color="ink-faint"
            strokeWidth={CHEVRON_STROKE_WIDTH}
          />
        ) : null}
      </View>
      <View className="flex-row flex-wrap gap-xs">
        {entries.map((entry) => (
          <MeasureChip key={entry.metric} entry={entry} />
        ))}
      </View>
      {measurement.notes ? (
        <View className="flex-row items-start gap-xs">
          <Icon
            name="notes"
            size={NOTE_ICON_SIZE}
            color="ink-soft"
            strokeWidth={NOTE_ICON_STROKE_WIDTH}
          />
          <Text role="label" color="ink-soft" className="flex-1">
            {measurement.notes}
          </Text>
        </View>
      ) : null}
    </Card>
  );

  if (!measurement.can_edit) {
    return (
      <View accessible accessibilityRole="summary" accessibilityLabel={description}>
        {content}
      </View>
    );
  }
  return (
    <Pressable
      onPress={() => onEdit(measurement.id)}
      accessibilityRole="button"
      accessibilityLabel={description}
      className="active:opacity-80"
    >
      {content}
    </Pressable>
  );
}
