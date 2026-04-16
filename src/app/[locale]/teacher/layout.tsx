'use client';
import type { ReactNode } from 'react';
import { DashboardHeader } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { useHeaderHeight } from '@/hooks';

type Props = {
  children: ReactNode;
};

export default function TeacherLayout({ children }: Props) {
  const heightHeader = useHeaderHeight();
  return (
    <>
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
    </>
  );
}
