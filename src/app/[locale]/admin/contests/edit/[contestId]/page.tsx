import { CreateEditContest } from '@/components';

type Props = {
  params: Promise<{ contestId: string }>;
};

export default async function EditContestPage({ params }: Props) {
  const { contestId } = await params;
  return <CreateEditContest id={contestId} />;
}
