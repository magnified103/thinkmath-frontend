'use client';
import { CreateEditRoundContest } from '@/components';
import { Sidebar } from '@/components/layout/sidebar';
import { useHeaderHeight } from '@/hooks';

export default function CreateDailyChallenge() {
  const height = useHeaderHeight();

  return (
    <div className="flex w-full" style={{ paddingTop: `${height}px` }}>
      <Sidebar />
      <div className="flex w-full flex-col items-center">
        <CreateEditRoundContest />
      </div>
    </div>
  );
}
