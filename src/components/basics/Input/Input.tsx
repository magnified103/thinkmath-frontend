import type { InputHTMLAttributes } from 'react';
import type { ControllerRenderProps, Noop } from 'react-hook-form';
import React from 'react';

import { twMerge } from 'tailwind-merge';

export type InputProps = InputHTMLAttributes<HTMLInputElement> &
  Partial<Omit<ControllerRenderProps, 'onBlur'>> & {
    sizeClass?: string;
    fontClass?: string;
    rounded?: string;
    onBlur?: Noop | (() => void);
  };

const Input = ({
  ref,
  className = '',
  sizeClass = 'h-12 px-4 py-3',
  fontClass = 'text-lg font-normal',
  rounded = 'rounded-xl',
  type = 'text',
  ...args
}: InputProps & { ref?: React.RefObject<HTMLInputElement | null> }) => {
  return (
    <input
      ref={ref}
      type={type}
      className={twMerge(
        `!block w-full border-[1px] border-solid border-neutral-200 focus-visible:!outline-none focus:!border-amberGold focus:!ring focus:!ring-amberGold focus:!ring-opacity-50 bg-[#FFF8E6]`,
        rounded,
        fontClass,
        sizeClass,
        className,
      )}
      {...args}
    />
  );
};

Input.displayName = 'Input';

export { Input };
