import type {
  CreateAssignmentRequest,
  ProblemSetInAssignment,
} from './createAssignment';
import type { Assignment } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export type AssignmentUpdateDto = Omit<
  CreateAssignmentRequest,
  | 'contestId'
  | 'problemSetsInAssignment'
  | 'classGroupId'
  | 'classId'
  | 'moduleId'
  | 'lectureId'
  | 'ownerId'
  | 'submitLimit'
>;

export type EditProblemAssignmentParam = {
  assignmentUpdateDto: AssignmentUpdateDto;
  problemInAssignmentDto: ProblemSetInAssignment[];
};

export async function editProblemAssignment(
  id: string,
  data: EditProblemAssignmentParam,
) {
  const res = await fetch(`/api/assignment/editProblemAssignment?id=${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  return transformAxiosResServerRes<Assignment>(result);
}
