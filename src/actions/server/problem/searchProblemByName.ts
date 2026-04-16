import type { Pageable, Sort } from '@/types';
import type { AssignmentProblemSet } from '@/types/assignment';
import { transformAxiosResServerRes } from '@/utils';

type SearchUserResponse = {
  content: AssignmentProblemSet[];
  pageable: Pageable;
  totalElements: number;
  last: boolean;
  size: number;
  number: number;
  sort: Sort;
  numberOfElements: number;
  first: boolean;
  empty: boolean;
};

export const searchProblemByName = async (name: string) => {
  const res = await fetch(`/api/problem/searchProblemByName?name=${name}`, {
    method: 'GET',
  });
  const result = await res.json();
  return transformAxiosResServerRes<SearchUserResponse>(result);
};
