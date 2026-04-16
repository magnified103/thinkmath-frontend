import type { JSX, PropsWithChildren } from 'react';

import { twMerge } from 'tailwind-merge';

import { LoadingIcon } from '@/components/basics/Icon';

type LoadingContainerProps = {
  loading: boolean;
  className?: string;
} & PropsWithChildren &
JSX.IntrinsicElements['div'];

function LoadingContainer({
  loading,
  className,
  children,
  ...rest
}: LoadingContainerProps) {
  return (
    <div className={twMerge(className)} {...rest}>
      {loading && (
        <>
          <div className="z-max fixed left-1/2 top-1/2 w-3 -translate-x-1/2 -translate-y-1/2">
            <LoadingIcon />
          </div>
          <div className="z-max fixed left-0 top-0 h-screen w-screen bg-slate-500 opacity-30 dark:bg-slate-300"></div>
        </>
      )}

      {children}
    </div>
  );
}

export { LoadingContainer };
