import type { ControllerRenderProps } from 'react-hook-form';
import React from 'react';

import { twMerge } from 'tailwind-merge';

type GroupRadioProps = {
  options: { label: string; value: string }[];
  className?: string;
} & Partial<ControllerRenderProps>;

const GroupRadio = ({
  ref,
  options,
  className,
  value,
  ...restProps
}: GroupRadioProps & {
  ref?: React.RefObject<HTMLDivElement | null>;
}) => {
  return (
    <div className={twMerge('flex gap-2', className)} ref={ref}>
      {options.map(option => (
        <div key={option.value} className="flex items-center">
          <input
            id={option.value}
            type="radio"
            value={option.value}
            {...restProps}
            checked={value === option.value}
            className="size-6 border-neutral-300 bg-transparent focus:!border-amberGold focus:!ring focus:!ring-amberGold focus:!ring-opacity-50"
          />
          <label
            htmlFor={option.value}
            className="ml-3 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
          >
            {option.label}
          </label>
        </div>
      ))}
    </div>
  );
};

GroupRadio.displayName = 'GroupRadio';

export { GroupRadio };
