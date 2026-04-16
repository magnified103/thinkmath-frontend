import type { AssignmentData } from "@/types/assignment";
import { transformAxiosResServerRes } from '@/utils';

export async function getProblemByAssignment(assignmentId: string) {
  const res = await fetch(`/api/problems/byAssignment?id=${assignmentId}`);
  return transformAxiosResServerRes<AssignmentData>(await res.json());
}
