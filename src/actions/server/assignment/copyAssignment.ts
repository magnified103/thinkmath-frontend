import type { Assignment } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export type CopyAssignmentRequest = {
  assignmentId: string;
  classId: string;
};

export async function copyAssignment(data: CopyAssignmentRequest) {
  const res = await fetch('/api/assignment/copy', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  return transformAxiosResServerRes<Assignment>(result);
}
