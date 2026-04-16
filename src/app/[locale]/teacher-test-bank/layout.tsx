'use client';
import type { ReactNode } from 'react';
import { DashboardHeader } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { useHeaderHeight } from '@/hooks';

type CompetitionProps = {
  children: ReactNode;
};

export default function Competition({ children }: CompetitionProps) {
  const heightHeader = useHeaderHeight();
  return (
    <div className="flex h-full">
      <DashboardHeader />
      <main className="flex w-full before:absolute before:left-0 before:top-0 before:-z-10 before:h-[136%] before:w-full before:bg-[url('/background.png')] before:bg-cover">
        <div
          className="flex w-full"
          style={{
            paddingTop: `${heightHeader}px`,
          }}
        >
          <Sidebar />
          {children}
        </div>
      </main>
    </div>
  );
}
