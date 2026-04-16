'use client';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { TitleBar } from '@/components/basics/Layout/TittleBar';
import { CourseCard } from '@/components/users/Card/CourseCard';
import { useHeaderHeight } from '@/hooks';

export const dynamic = 'force-static';

function History() {
  const router = useRouter();
  const height = useHeaderHeight();
  const [data] = useState<string[]>([
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12',
  ]);

  return (
    <div
      className="flex flex-col items-center before:absolute before:left-0 before:top-0 before:-z-10 before:h-[136%] before:w-full before:bg-[url('/background.png')] before:opacity-5"
      style={{ paddingTop: `${height}px` }}
    >
      <TitleBar title="Revised Contest" />
      <div className="flex w-4/5 pt-20">
        <div className="w-full px-20">
          <div className="flex w-full justify-between">
            <h1 className="w-full text-center text-[33px] font-bold text-royalBlue">
              My Revised Contest
            </h1>
          </div>
          <div className="flex w-full flex-col gap-5 pb-36 pt-10">
            {data.map(item => (
              <CourseCard
                key={item}
                title={item}
                onClick={() => {
                  router.push(`/dashboard/revised/${item}`);
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default History;
