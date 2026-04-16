import { AssignmentForm } from '@/components/features/class/assignment-form';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <AssignmentForm classId={id} />;
}
