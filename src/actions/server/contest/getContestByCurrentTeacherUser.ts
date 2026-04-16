import type { PageResponse, ServerActionResponse } from '@/types';
import type { ContestType } from '@/types/dashboard/contest';
import { SEVER_ACTION_KIND } from '@/constants';
import { transformAxiosResServerRes } from '@/utils';

export const getContestByCurrentTeacherUser = async (page: number): Promise<ServerActionResponse<PageResponse<ContestType>>> => {
  const res = await fetch(`/api/contests/owned?page=${page}`, {
    method: 'GET',
  });

  const result = await res.json();

  // Handle error responses (including 401 session invalidation)
  if (!res.ok) {
    return {
      kind: SEVER_ACTION_KIND.ERROR,
      data: null,
      statusCode: res.status,
      message: result?.message || result?.error || 'An error occurred',
      errorResponse: result,
    };
  }

  return transformAxiosResServerRes<PageResponse<ContestType>>(result);
};

export const getContestById = async (contestId: string): Promise<ServerActionResponse<ContestType>> => {
  const res = await fetch(`/api/contests/detail?contestId=${contestId}`, {
    method: 'GET',
  });

  const result = await res.json();

  // Handle error responses (including 401 session invalidation)
  if (!res.ok) {
    return {
      kind: SEVER_ACTION_KIND.ERROR,
      data: null,
      statusCode: res.status,
      message: result?.message || result?.error || 'An error occurred',
      errorResponse: result,
    };
  }

  return transformAxiosResServerRes<ContestType>(result);
};
