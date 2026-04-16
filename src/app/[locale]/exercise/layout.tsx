import type { ReactNode } from 'react';
import React from 'react';

import { RotateWarning } from '@/components';

type Props = {
  params: Promise<{ locale: string }>;
  children: ReactNode;
};

async function ExerciseLayout({ children }: Props) {
  return (
    <>
      <RotateWarning />
      <div className="block size-full">{children}</div>
    </>
  );
}

export default ExerciseLayout;
