import type {
  Assignment,
  ProblemSet,
  QuestionChoice,
  QuestionMetadata,
  User,
} from '@/types';
import { transformAxiosResServerRes } from '@/utils';

type ProblemSetData = Omit<ProblemSet, 'reviews'> & { owner: User };

export type AnswerDetailOfQuestion = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  answer: string;
  isCorrect: boolean;
  score: number;
  isChecked: boolean;
  question: {
    createdatutc: string;
    updatedatutc: string;
    id: string;
    questionText: string;
    level: number;
    difficulty: string;
    type: string;
    description: string;
    isPublic: boolean;
    questionChoices: QuestionChoice[];
    questionMetadata: QuestionMetadata[];
    solutionMetadata: QuestionMetadata[];
  };

  attemptProblemSetSubmit: {
    createdatutc: string;
    updatedatutc: string;
    id: string;
    score: number;
    problemSet: ProblemSetData;
    problemSetType: Nullable<string>;
    assignment: Assignment;
    user: User;
    submittedAt: string;
    completed: boolean;
  };
  questionOrder: number;
};

export const getAnswerOfQuestion = async (
  submissionId: string,
  order: number,
) => {
  const res = await fetch(
    `/api/questions/history/answer?submissionId=${submissionId}&order=${order}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<AnswerDetailOfQuestion>(result);
};

export const getAnswerSubmission = async (
  submissionId: string,
) => {
  const res = await fetch(
    `/api/questions/history/answer/all?submissionId=${submissionId}`,
    {
      method: 'GET',
    },
  );
  const result = await res.json();
  return transformAxiosResServerRes<AnswerDetailOfQuestion[]>(result);
};
