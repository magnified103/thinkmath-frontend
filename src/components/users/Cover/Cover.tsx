import React from 'react';
import { twMerge } from 'tailwind-merge';

type CoverProps = {
  imageUrl: string;
  width?: string;
  height?: string;
  className?: string;
  type?: 'complete' | 'locked' | 'unlocked' | 'done';
};

export function Cover({
  imageUrl,
  width,
  height,
  className,
  type,
}: CoverProps) {
  return (
    <>
      <div
        className={twMerge(
          'rounded-2xl border-2 border-solid bg-white bg-center bg-contain bg-no-repeat',
          className,
        )}
        style={{
          width,
          height,
          backgroundImage: `url('${imageUrl}')`,
          borderColor:
            type === 'complete'
              ? '#FFB800'
              : type === 'locked'
                ? '#C8E1F7'
                : type === 'done'
                  ? '#74BE2D'
                  : '#427DE1',
        }}
      >
      </div>
    </>
  );
}
