import { useState } from 'react';

import { changeField, createFormState, markSubmitted } from '../form-state';

type UseFormFieldsOptions<TField extends string> = {
  initialValues: Record<TField, string>;
  submissionId: number;
  onSubmit: (values: Record<TField, string>) => void;
};

export function useFormFields<TField extends string>({
  initialValues,
  submissionId,
  onSubmit,
}: UseFormFieldsOptions<TField>) {
  const [form, setForm] = useState(() => createFormState(initialValues));

  function setValue(field: TField, value: string) {
    setForm((current) => changeField(current, field, value, submissionId));
  }

  function submit() {
    setForm((current) => markSubmitted(current));
    onSubmit(form.values);
  }

  return { form, setValue, submit };
}
