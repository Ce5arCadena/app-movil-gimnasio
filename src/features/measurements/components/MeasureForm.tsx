import { useState } from 'react';
import { View } from 'react-native';

import { formatDate } from '@/shared/lib';
import {
  Banner,
  Button,
  Card,
  ConfirmSheet,
  DatePickerSheet,
  ScreenHeader,
  ScrollScreen,
  Text,
  TextField,
} from '@/shared/ui';

import { useErrorScroll } from '../hooks/useErrorScroll';
import { useLeaveGuard } from '../hooks/useLeaveGuard';
import { useMeasureForm } from '../hooks/useMeasureForm';
import { NOTES_MAX_LENGTH } from '../measurement-input';
import { COMPOSITION_METRICS, PERIMETER_METRICS } from '../measurement-sections';
import { getDeviceToday } from '../measurement-range';
import {
  COMPOSITION_TITLE,
  DATE_FIELD_LABEL,
  DELETE_CONFIRM_LABEL,
  DELETE_LABEL,
  DELETE_TITLE,
  deleteMessage,
  DISCARD_CONFIRM_LABEL,
  DISCARD_MESSAGE,
  DISCARD_TITLE,
  FORM_BACK_LABEL,
  FORM_CREATE_TITLE,
  FORM_EDIT_TITLE,
  NOTES_LABEL,
  NOTES_PLACEHOLDER,
  NOTES_TITLE,
  PERIMETERS_TITLE,
  SAVE_LABEL,
  SAVING_LABEL,
} from '../messages';
import type { Measurement, MeasurementNotice } from '../types';
import { DateField } from './DateField';
import { MetricsSection } from './MetricsSection';

export type MeasureFormProps = {
  // Sin toma, el formulario registra una nueva; con ella, la edita.
  measurement?: Measurement;
  // Sale del formulario. Con `notice`, la pantalla de Medidas lo muestra al volver.
  onClose: (notice?: MeasurementNotice) => void;
};

export function MeasureForm({ measurement, onClose }: MeasureFormProps) {
  const { scrollRef, trackSection, scrollToFirstError } = useErrorScroll();
  const form = useMeasureForm(measurement, scrollToFirstError);
  const leaveGuard = useLeaveGuard(form.isDirty);
  const [isPickingDate, setIsPickingDate] = useState(false);
  const isBusy = form.isSaving || form.isDeleting;

  // Guardar o eliminar con éxito sale sin preguntar por cambios sin guardar.
  function finish(notice: MeasurementNotice) {
    leaveGuard.allowLeaving();
    onClose(notice);
  }

  function pickDate(date: string) {
    form.changeField('measured_at', date);
    setIsPickingDate(false);
  }

  const footer = (
    <>
      <Button
        label={SAVE_LABEL}
        loadingLabel={SAVING_LABEL}
        isLoading={form.isSaving}
        disabled={form.isDeleting}
        onPress={() => form.save(finish)}
      />
      {measurement ? (
        <Button
          label={DELETE_LABEL}
          variant="danger"
          size="sm"
          icon="trash"
          disabled={isBusy}
          onPress={form.askToDelete}
        />
      ) : null}
    </>
  );

  return (
    <>
      <ScrollScreen footer={footer} scrollRef={scrollRef}>
        <ScreenHeader
          title={measurement ? FORM_EDIT_TITLE : FORM_CREATE_TITLE}
          backLabel={FORM_BACK_LABEL}
          onBack={() => onClose()}
        />
        {form.formError ? <Banner tone="danger" message={form.formError} /> : null}
        <DateField
          date={form.values.measured_at}
          error={form.errors.measured_at}
          onPress={() => setIsPickingDate(true)}
        />
        <MetricsSection
          title={COMPOSITION_TITLE}
          metrics={COMPOSITION_METRICS}
          onLayout={trackSection('composition')}
          values={form.values}
          errors={form.errors}
          onChange={form.changeField}
        />
        <MetricsSection
          title={PERIMETERS_TITLE}
          metrics={PERIMETER_METRICS}
          onLayout={trackSection('perimeters')}
          values={form.values}
          errors={form.errors}
          onChange={form.changeField}
        />
        <View className="gap-sm" onLayout={trackSection('notes')}>
          <Text role="overline" color="ink-soft" uppercase accessibilityRole="header">
            {NOTES_TITLE}
          </Text>
          <Card>
            <TextField
              label={NOTES_LABEL}
              icon="notes"
              multiline
              maxLength={NOTES_MAX_LENGTH}
              showCounter
              placeholder={NOTES_PLACEHOLDER}
              value={form.values.notes}
              onChangeText={(text) => form.changeField('notes', text)}
              error={form.errors.notes}
            />
          </Card>
        </View>
      </ScrollScreen>
      <DatePickerSheet
        visible={isPickingDate}
        title={DATE_FIELD_LABEL}
        value={form.values.measured_at}
        today={getDeviceToday()}
        onConfirm={pickDate}
        onCancel={() => setIsPickingDate(false)}
      />
      {measurement ? (
        <ConfirmSheet
          visible={form.isConfirmingDelete}
          icon="trash"
          title={DELETE_TITLE}
          message={deleteMessage(formatDate(measurement.measured_at))}
          confirmLabel={DELETE_CONFIRM_LABEL}
          isLoading={form.isDeleting}
          onConfirm={() => form.deleteTake(finish)}
          onCancel={form.cancelDelete}
        />
      ) : null}
      <ConfirmSheet
        visible={leaveGuard.isAskingToDiscard}
        icon="warning"
        title={DISCARD_TITLE}
        message={DISCARD_MESSAGE}
        confirmLabel={DISCARD_CONFIRM_LABEL}
        onConfirm={leaveGuard.discardChanges}
        onCancel={leaveGuard.keepEditing}
      />
    </>
  );
}
