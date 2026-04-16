import type { ReactNode } from 'react';
import React from 'react';
import { Dashboard } from '@/components/basics/Layout/Dashboard/Dashboard';

type Props = {
  children: ReactNode;
};

async function ContestLayout({ children }: Props) {
  return (
    <div className="flex w-full flex-col gap-28">
      <Dashboard>{children}</Dashboard>
    </div>
  );
}

export default ContestLayout;
