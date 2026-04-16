'use client';

import type { PropsWithChildren, ReactElement, ReactNode } from 'react';
import { assign } from 'lodash-es';
import React, { cloneElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { twMerge } from 'tailwind-merge';

import { FormErrorMessage } from './FormErrorMessage';
import { FormLabel } from './FormLabel';

type FormControlProps = PropsWithChildren & {
  name: string;
  children: ReactElement;
  label?: ReactNode;
  required?: boolean;
  classNameContainer?: string;
};

function FormControl({
  name,
  label,
  required,
  children,
  classNameContainer,
}: FormControlProps) {
  const { control, formState } = useFormContext();

  const { errors } = formState;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const errorMsg = errors[name]?.message as string;
        const childrenProps: any = children.props;
        let className = childrenProps.className ?? '';
        if (errorMsg) {
          className += ' field-error';
        }

        const childProps = assign({}, children.props, field, { className });

        return (
          <div
            className={twMerge(
              'flex flex-col gap-0.5 text-sm',
              classNameContainer,
            )}
          >
            <FormLabel required={required}>{label}</FormLabel>
            {/* eslint-disable-next-line react/no-clone-element -- cloneElement is intentionally used here to inject react-hook-form field props into the child input component. This pattern is essential for FormControl to wrap arbitrary input elements while connecting them to form state. Alternatives like render props would require changes to all consuming components. */}
            <div>{cloneElement(children, childProps)}</div>
            <FormErrorMessage message={errorMsg} />
          </div>
        );
      }}
    />
  );
}

export { FormControl };
