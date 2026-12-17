import type { ReactNode } from 'react';
import { useForm, FormProvider, type DefaultValues, type FieldValues, type SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import type { ObjectSchema } from 'yup';

export interface AppFormProps<T extends FieldValues> {
  defaultValues?: DefaultValues<T>;
  schema?: ObjectSchema<any> | null;
  onSubmit: SubmitHandler<T>;
  children: (submit: () => void) => ReactNode;
}

export function AppForm<T extends FieldValues>({ defaultValues, schema, onSubmit, children }: AppFormProps<T>) {
  const methods = useForm<T>({
    defaultValues,
    resolver: schema ? yupResolver(schema) : undefined,
  });
  const submit = methods.handleSubmit(onSubmit);
  return <FormProvider<T> {...methods}>{children(submit)}</FormProvider>;
}
