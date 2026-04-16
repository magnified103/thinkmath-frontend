'use client';
import React from 'react';
import { twMerge } from 'tailwind-merge';
import { useHeaderHeight } from '../../../../hooks/useHeaderHeight';

type DashboardProp = {
  children: React.ReactNode;
  className?: string;
};

export function Dashboard({ children, className }: DashboardProp) {
  const headerHeight = useHeaderHeight();
  return (
    <main
      className={twMerge(
        'flex w-full flex-col items-center before:absolute before:left-0 before:top-0 before:-z-10 before:h-[136%] before:w-full before:bg-[url("/background.png")] before:opacity-5',
        className,
      )}
      style={{
        paddingTop: `${headerHeight}px`,
      }}
    >
      {children}
    </main>
  );
}
