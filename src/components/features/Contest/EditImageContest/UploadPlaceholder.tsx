import React from 'react';
import { twMerge } from 'tailwind-merge';

import { CameraSvg } from '@/components/basics';

const UploadPlaceholder = ({ className }: { className?: string }) => {
  return (
    <div
      className={twMerge(
        'size-40 bg-neutral-200 flex items-center justify-center rounded-md',
        className,
      )}
    >
      <CameraSvg />
    </div>
  );
};

export { UploadPlaceholder };
