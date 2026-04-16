'use client';

import type { PropsWithChildren } from 'react';
import type { FieldValues, SubmitHandler, UseFormReturn } from 'react-hook-form';
import { FormProvider } from 'react-hook-form';

type FormProps<Model extends FieldValues = FieldValues> = PropsWithChildren & {
  form: UseFormReturn<Model>;
  onSubmit?: SubmitHandler<Model>;
  className?: string;
};

function Form<Model extends FieldValues>({
  form,
  onSubmit,
  children,
  className,
}: FormProps<Model>) {
  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit && form.handleSubmit(onSubmit)} className={className}>
        {children}
      </form>
    </FormProvider>
  );
}

export { Form };
