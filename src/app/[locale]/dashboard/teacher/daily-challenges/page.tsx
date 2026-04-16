'use client';
import { DailyTeacher } from '@/components/features/DailyChallenges/DailyTeacher';
import { Sidebar } from '@/components/layout/sidebar';
import { useHeaderHeight } from '@/hooks';

export default function CreateDailyChallenge() {
  const height = useHeaderHeight();

  return (
    <div className="flex w-full" style={{ paddingTop: `${height}px` }}>
      <Sidebar />
      <div className="flex w-full flex-col items-center">
        <DailyTeacher />
      </div>
    </div>
  );
}
