import Image from 'next/image';
import React from 'react';
import { twMerge } from 'tailwind-merge';
import { svgDecorate } from '@/assets/icons/svgsDecorate';

type QModalProps = {
  className?: string;
};

const QModal = ({ className }: QModalProps) => {
  const modalList = [
    {
      id: 'pencil',
      url: svgDecorate.PENCIL_LESSON,
      width: 45,
      className: 'relative left-0.5 aspect-[0.8]',
      onClick: () => {},
    },
    {
      id: 'calculation',
      url: svgDecorate.CALCULATION_LESSON,
      width: 45,
      className: 'relative left-0.5 aspect-[0.8]',
      onClick: () => {},
    },
    {
      id: 'soroban',
      url: svgDecorate.SOROBAN_LESSON,
      width: 45,
      className: 'relative left-0.5 aspect-[0.8]',
      onClick: () => {},
    },
  ];

  return (
    <div
      className={twMerge(
        'sticky z-10 top-60 ml-auto w-fit flex flex-col gap-2',
        className,
      )}
    >
      {modalList.map((item) => {
        return (
          <button
            type="button"
            key={item.id}
            className="flex  size-16 items-center justify-center rounded-full bg-amberGold hover:border-4 hover:border-yellow-500"
          >
            <Image
              src={item.url}
              width={40}
              className={item.className}
              alt="modal "
            />
          </button>
        );
      })}
    </div>
  );
};

export { QModal };
