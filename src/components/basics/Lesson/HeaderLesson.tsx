import type { ReactNode } from 'react';
import Image from 'next/image';
import React from 'react';
import { twMerge } from 'tailwind-merge';
import bgHeader from '@/assets/images/lesson/label-header.png';

type HeaderLessonProps = {
  className?: string;
  children: ReactNode;
};

const HeaderLesson = ({ className, children }: HeaderLessonProps) => {
  return (
    <div className="relative">
      <Image
        src={bgHeader}
        alt="Background"
        priority
        className="h-20 w-full object-cover"
      />
      <div
        className={twMerge(
          'flex absolute inset-0  lg:px-28 max-lg:px-12 items-center justify-between w-full',
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
};

export { HeaderLesson };
