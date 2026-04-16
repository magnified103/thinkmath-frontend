import { RevisedRounds } from '@/components/features/Dashboard/RevisedRounds';

export const metadata = {
  title: 'ThinkMath - Contest',
};

export type RevisedContestProp = {
  params: Promise<{
    contestId: string;
  }>;
};

async function RevisedContest({ params }: RevisedContestProp) {
  const { contestId } = await params;

  return (
    <>
      <RevisedRounds contestId={contestId} />
    </>
  );
}

export default RevisedContest;
