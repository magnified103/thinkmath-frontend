import type { ProblemSetType } from '@/types';
import type { UserProfileType } from '@/types/dashboard';
import { transformAxiosResServerRes } from '@/utils';

export type Attempt = {
  assignmentId: string;
  score: number;
  userId: string;
  quizId: string;
};

export type Quizz = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  name: string;
  level: number;
  isPublic: boolean;
  problemSetType: Nullable<ProblemSetType>;
};

export type RankParticipants = {
  userProfile: UserProfileType;
  email?: string;
  attempts: Attempt[];
  quiz: Quizz[];
};

export const getAssignmentDetailRank = async (assignmentId: string, page: number) => {
  const res = await fetch(
    `/api/assignment/detailRank?assignmentId=${assignmentId}&page=${page}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<{ data: RankParticipants[] }>(result);
};
