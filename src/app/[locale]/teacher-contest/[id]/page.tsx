import { use } from 'react';
import { ContestTeacher } from '@/components';

type Props = {
  params: Promise<{ id: string }>;
};

export default function ContestDetailPage({ params }: Props) {
  const { id } = use(params);

  return <ContestTeacher id={id} />;
}
