import { AssignmentRanking } from "@/components/features/class/assignment-ranking";

export default async function AssignmentRankingPage({
  params,
}: {
  params: Promise<{ id: string; assignmentId: string }>;
}) {
  const { id, assignmentId } = await params;
  return <AssignmentRanking assignmentId={assignmentId} classId={id} />;
}
