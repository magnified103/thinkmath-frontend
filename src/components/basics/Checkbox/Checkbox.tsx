'use client';

import type { ControllerRenderProps } from 'react-hook-form';
import React from 'react';

import { twMerge } from 'tailwind-merge';

export type CheckboxProps = {
  label?: string;
  subLabel?: string;
  className?: string;
  inputClassName?: string;
  name: string;
  defaultChecked?: boolean;
  // NOTE: checked will be override by value for form control
  checked?: boolean;
} & Partial<ControllerRenderProps>;

const Checkbox = (
  {
    ref,
    subLabel = '',
    label = '',
    name,
    className = '',
    value,
    defaultChecked,
    inputClassName,
    ...restProps
  }: CheckboxProps & { ref?: React.RefObject<HTMLInputElement | null> },
) => {
  return (
    <div className={twMerge('flex text-sm sm:text-base', className)}>
      <input
        id={name}
        name={name}
        type="checkbox"
        ref={ref}
        className={twMerge(
          'focus:ring-action-primary h-6 w-6 text-primary-500 border-primary rounded border-neutral-500 bg-white dark:bg-neutral-700 dark:checked:bg-primary-500 focus:ring-primary-500',
          inputClassName,
        )}
        defaultChecked={defaultChecked}
        {...restProps}
        checked={value}
      />
      {label && (
        <label htmlFor={name} className="ml-3.5 flex flex-1 flex-col justify-center">
          <span className="text-neutral-900 dark:text-neutral-100">{label}</span>
          {subLabel && (
            <p className="mt-1 text-sm font-light text-neutral-500 dark:text-neutral-400">
              {subLabel}
            </p>
          )}
        </label>
      )}
    </div>
  );
};

Checkbox.displayName = 'Checkbox';

export { Checkbox };
