import { ContestInfo } from '@/components';

type ContestInfoPageProps = {
  params: Promise<{
    contestId: string;
  }>;
};

export default async function ContestInfoPage({
  params,
}: ContestInfoPageProps) {
  const { contestId } = await params;

  return <ContestInfo contestId={contestId} />;
}
