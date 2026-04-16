import { ClassAssignmentRoundsPage } from "@/components/features/class/ClassAssignmentRoundsPage";

type PapeProps = {
  params: Promise<{
    id: string;
    classId: string;
  }>;
};

export default async function AssignmentPage({ params }: PapeProps) {
  const { id, classId } = await params;

  return <ClassAssignmentRoundsPage classId={classId} assignmentId={id} />;
}
