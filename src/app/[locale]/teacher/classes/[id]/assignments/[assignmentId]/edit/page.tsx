import { AssignmentForm } from '@/components/features/class/assignment-form';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string; assignmentId: string }>;
}) {
  const { id, assignmentId } = await params;
  return <AssignmentForm classId={id} assignmentId={assignmentId} />;
}
