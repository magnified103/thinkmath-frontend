'use client';
import Image from 'next/image';
import React from 'react';
import { useWindowWidth } from '@/hooks';

type CardProps = {
  title: string;
  cover: string;
};

function Card({ title, cover }: CardProps) {
  const width = useWindowWidth();

  return (
    <div className="relative flex w-full max-w-[618px] cursor-pointer flex-col items-center justify-end rounded-lg text-white drop-shadow-4xl duration-300 hover:scale-110">
      <Image
        src={cover}
        alt={title}
        className="h-auto w-full max-w-[618px] rounded-[50px] object-cover [object-position:0%_100%]"
        fill
        sizes="100vw"
      />
      <h3
        className={`absolute mt-2 w-full max-w-[618px] rounded-b-[50px] bg-amberGold py-3 text-center font-semibold ${
          width < 1400 ? (width < 1040 ? 'text-2xl' : 'text-3xl') : 'text-4xl'
        }`}
      >
        {title}
      </h3>
    </div>
  );
}

export { Card };
