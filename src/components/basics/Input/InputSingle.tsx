import type { Dispatch, SetStateAction } from 'react';
import React from 'react';
import { twMerge } from 'tailwind-merge';

import { Button } from '@/components';

type InputProps = {
  className?: string;
  nameButton?: string;
  placeholder?: string;
  onChangeValue: Dispatch<SetStateAction<string>>;
  value: string;
};

function InputSingle({ className, nameButton, placeholder, value, onChangeValue }: InputProps) {
  const handleSubmit = () => {
    // TODO: SONNHH handle logic submit form
  };

  return (
    <div className={twMerge('w-full', className)}>
      <form
        action=""
        className="flex h-[70px] w-full items-center justify-between rounded-[50px] border-[6px] border-white bg-white"
      >
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={e => onChangeValue(e.target.value)}
          className="size-full rounded-[inherit] border-none px-9 text-black outline-none"
        />
        <Button name={nameButton} onClick={handleSubmit} className="justify-end" />
      </form>
    </div>
  );
}

export { InputSingle };
