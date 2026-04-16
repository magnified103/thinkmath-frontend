import type { ButtonHTMLAttributes, SyntheticEvent } from 'react';
import React from 'react';
import { twMerge } from 'tailwind-merge';

type ButtonProps = {
  name?: string;
  className?: string;
  disable?: boolean;
  onClick?: (event: SyntheticEvent) => void;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
};

const defaultOnClick = () => {};

function Button({
  name = 'Button',
  className,
  onClick = defaultOnClick,
  disable = false,
  type = 'button',
}: ButtonProps) {
  return (
    <button
      className={twMerge(
        `bg-amberGold h-[58px] text-black rounded-[50px] px-11 font-semibold text-xl ${
          disable ? 'opacity-30 cursor-not-allowed' : 'hover:opacity-85'
        }`,
        className,
      )}
      disabled={disable}
      onClick={onClick}
      type={type}
    >
      {name}
    </button>
  );
}

export { Button };
