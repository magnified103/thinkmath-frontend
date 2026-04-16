import type { Pageable, Sort, User } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

type SearchUserResponse = {
  content: User[];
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

export const searchUserByEmailOrUsername = async (emailOrUsername: string) => {
  const res = await fetch(
    `/api/user/searchByEmailOrUsername?emailOrUsername=${emailOrUsername}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<SearchUserResponse>(result);
};
