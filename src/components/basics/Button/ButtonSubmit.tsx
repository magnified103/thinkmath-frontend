'use client';

import type { FC } from 'react';
import React from 'react';

import { twMerge } from 'tailwind-merge';

type ButtonSubmitProps = {
  className?: string;
  classNameText?: string;
  onClick?: () => void;
  name: string;
};

const ButtonSubmit: FC<ButtonSubmitProps> = ({
  className = '',
  name = 'Button',
  classNameText,
  onClick,
}) => {
  return (
    <button
      type="button"
      className={twMerge(
        'flex items-center justify-center gap-2',
        'px-4 py-2 focus:outline-none rounded-xl',
        className,
      )}
      onClick={onClick}
    >
      <span
        className={twMerge('text-white text-2xl font-semibold', classNameText)}
      >
        {name}
      </span>
    </button>
  );
};

export { ButtonSubmit };
