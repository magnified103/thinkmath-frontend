import type { QUIZZ_STATUS } from '@/constants';

export type StatusQuizzType = ValueOf<typeof QUIZZ_STATUS>;

export type QuizzesCard = {
  id: number;
  title: string;
  status: StatusQuizzType;
  videoUrl: string;
  imgQuizzUrl: string;
};
