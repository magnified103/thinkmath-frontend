import type { PageResponse } from "@/types";
import type { AssignmentAndProblemSetsDto } from "@/types/assignment/dto";
import { transformAxiosResServerRes } from '@/utils';

export async function getAssignmentByContest(contestId: string) {
  const res = await fetch(`/api/assignments/by-contest?contestId=${contestId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const result = await res.json();
  return transformAxiosResServerRes<PageResponse<AssignmentAndProblemSetsDto>>(result);
}
