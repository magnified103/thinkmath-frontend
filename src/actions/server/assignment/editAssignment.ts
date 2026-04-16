import type { EditProblemAssignmentParam } from './editProblemAssignment';
import type { Assignment } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export async function editAssignment(id: string, data: EditProblemAssignmentParam) {
  const res = await fetch(`/api/assignment/editAssignment?id=${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  return transformAxiosResServerRes<Assignment>(result);
}
