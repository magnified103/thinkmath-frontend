import React from 'react';
import { twMerge } from 'tailwind-merge';

type ManagerButtonProps = {
  onClick?: () => void;
  content: string;
  icon?: React.ReactNode;
  className?: string;
  iconClassName?: string;
  disabled?: boolean;
};

export const ManagerButton = ({
  onClick,
  content,
  icon,
  className,
  iconClassName,
  disabled,
}: ManagerButtonProps) => {
  return (
    <button
      type="button"
      className={twMerge(
        `bg-amberGold`,
        'flex items-center justify-between gap-4 rounded-full px-3 py-2 text-base font-bold text-white shadow-lg',
        className,
        `hover:bg-freshGreen hover:text-white`,
      )}
      disabled={disabled || false}
      onClick={onClick}
    >
      {content}
      {icon && (
        <div
          className={twMerge(
            'flex size-6 items-center justify-center rounded-full bg-white',
            iconClassName,
            `text-amberGold`,
          )}
        >
          {icon}
        </div>
      )}
    </button>
  );
};
