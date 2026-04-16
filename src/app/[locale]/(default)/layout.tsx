import type { ReactNode } from 'react';
import React from 'react';
import { Footer } from '@/components';
import { DashboardHeader } from '@/components/layout/header';

function DefaultLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <DashboardHeader />
      <main className="flex before:absolute before:left-0 before:top-0 before:-z-10 before:h-[136%] before:w-full before:bg-[url('/background.png')] before:bg-cover before:opacity-5">
        <div className="flex w-full">{children}</div>
      </main>
      <Footer />
    </>
  );
}

export default DefaultLayout;
