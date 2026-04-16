import React from 'react';
import { TitleBar } from '@/components/basics/Layout/TittleBar';
import { Lectures } from '@/components/features/Dashboard/Lectures';

type Params = {
  params: Promise<{
    level: string;
  }>;
};

async function LecturePage({ params }: Params) {
  const { level } = await params;

  return (
    <>
      <TitleBar title={`Grade ${level}`} />
      <div className="flex w-[90%] justify-center">
        <Lectures level={level} />
      </div>
    </>
  );
}

export default LecturePage;
