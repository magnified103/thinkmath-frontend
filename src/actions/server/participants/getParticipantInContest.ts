import type { Pageable, Sort, User } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export type ParticipantRes = {
  content: Participant[];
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

type Participant = {
  user: User;
  role: 'PARTICIPANT' | 'ORGANIZER';
  score: number;
  active: boolean;
};

export const getParticipantInContest = async (contestId: string) => {
  const res = await fetch(`/api/participants/detail?contestId=${contestId}`, {
    method: 'GET',
  });
  const result = await res.json();
  return transformAxiosResServerRes<ParticipantRes>(result);
};
