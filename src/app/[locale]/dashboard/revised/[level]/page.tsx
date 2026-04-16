import { RevisedContest as RevisedContestPage } from '@/components';

export const metadata = {
  title: 'ThinkMath - Contest',
};

export type RevisedContestProp = {
  params: Promise<{
    level: string;
  }>;
};

async function RevisedContest({ params }: RevisedContestProp) {
  const { level } = await params;

  return <RevisedContestPage level={level} />;
}

export default RevisedContest;
