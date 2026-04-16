import { Rounds as RoundsPage } from '@/components';

export const metadata = {
  title: 'ThinkMath - Contest Rounds',
};

async function Rounds({
  params,
}: {
  params: Promise<{ contestId: string }>;
}) {
  const { contestId } = await params;

  return (
    <RoundsPage contestId={contestId} />
  );
}

export default Rounds;
