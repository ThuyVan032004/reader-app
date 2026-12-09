import { ReactNode } from 'react';
import { useForm, FormProvider, DefaultValues, FieldValues } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import type { ObjectSchema } from 'yup';

export type AppFormProps<T extends FieldValues> = {
  defaultValues?: DefaultValues<T>;
  schema?: ObjectSchema<any> | null;
  children: ReactNode;
};

export function AppForm<T extends FieldValues>({ defaultValues, schema, children }: AppFormProps<T>) {
  const methods = useForm<T>({
    defaultValues,
    resolver: schema ? yupResolver(schema) : undefined,
  });
  return <FormProvider<T> {...methods}>{children}</FormProvider>;
}
