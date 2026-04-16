import type { QuestionData, QuestionDataExercise } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const getQuestions = async (data: {
  submissionId: string;
  problemSetId: string;
  order: number;
}) => {
  const res = await fetch(
    `/api/problem/getQuestion?submissionId=${data.submissionId}&problemSetId=${data.problemSetId}&order=${data.order}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<QuestionDataExercise>(result);
};

export const getQuestionsByProblemSet = async (problemSetId: string) => {
  const res = await fetch(`/api/problems/${problemSetId}/questions`, {
    method: 'GET',
  });
  const result = await res.json();
  return transformAxiosResServerRes<QuestionData>(result);
};
