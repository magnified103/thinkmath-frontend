'use client';
import type { ControllerRenderProps } from 'react-hook-form';
import React from 'react';

import { twMerge } from 'tailwind-merge';

import { Input } from '@/components';

type GroupButtonProps = {
  options: { label: string; value: string }[];
  className?: string;
  classNameContainer?: string;
} & Partial<ControllerRenderProps>;

const GroupButton = ({ ref, options, className, value, classNameContainer, ...restProps }: GroupButtonProps & {
  ref?: React.RefObject<HTMLDivElement | null>;
}) => {
  return (
    <div
      className={twMerge(
        'flex border border-amberGold rounded-xl w-full',
        classNameContainer,
      )}
      ref={ref}
    >
      {options.map((option, index) => (
        <div key={option.value} className="flex w-full items-center">
          <Input
            id={option.value}
            type="radio"
            value={option.value}
            {...restProps}
            checked={value === option.value}
            className="!hidden"
          />
          <label
            htmlFor={option.value}
            className={twMerge(
              `inline-block cursor-pointer w-full text-2xl leading-[48px] h-12 bg-white text-black font-semibold  text-center ${
                value === option.value && 'bg-amberGold'
              } ${index === 0 && 'rounded-xl'} ${
                index === options.length - 1 && 'rounded-xl'
              }`,
              className,
            )}
          >
            {option.label}
          </label>
          {index !== options.length - 1 && <div className="h-12 w-px "></div>}
        </div>
      ))}
    </div>
  );
};

GroupButton.displayName = 'GroupButton';

export { GroupButton };
