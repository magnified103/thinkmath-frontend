import type { GenderType, User } from '../user';
import type { QUESTION_TYPE } from '@/constants';

export * from './dto';

export type Profile = {
  id: string;
  dob: string;
  gender: GenderType;
  familyName: string;
  middleName: string;
  lastName: string;
  school: string;
  description: string;
  favorites: string[];
  avatar: string;
  createdatutc: string;
  updatedatutc: string;
  phoneNumber: string;
  grade: number;
};

export type ProblemSetType = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  name: string;
};

export type ProblemSet = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  name: string;
  level: number;
  isPublic: boolean;
  user: User;
  problemSetType: ProblemSetType;
};

export type Assignment = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  name: string;
  openAt: string;
  closeAt: string;
  publicTime: string;
  daily: boolean;
  maxScore: number;
  contestId: string | null;
  classGroupId: string | null;
  classroomId: string | null;
  lectureId: string | null;
  moduleId: string | null;
  ownerId: string | null;
};

export type Content = {
  createdatutc: string;
  updatedatutc: string;
  assignment: Assignment;
  problemSet: ProblemSet;
  scorePercent: number;
  duration: number;
  allowViewDetail: boolean;
  allowViewScore: boolean;
};

export type Sort = {
  sorted: boolean;
  empty: boolean;
  unsorted: boolean;
};

export type Pageable = {
  pageNumber: number;
  pageSize: number;
  sort: Sort;
  offset: number;
  paged: boolean;
  unpaged: boolean;
};

export type ApiResponseDaily = {
  content: Content[];
  pageable: Pageable;
  totalPages: number;
  totalElements: number;
  last: boolean;
  size: number;
  number: number;
  sort: Sort;
  numberOfElements: number;
  first: boolean;
  empty: boolean;
};

export type QuestionType = ValueOf<typeof QUESTION_TYPE>;
export type DifficultyLevel = 'APPLICATION' | 'COMPREHENSION';

export type Question = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  questionText: string;
  level: number;
  difficulty: DifficultyLevel;
  type: QuestionType;
};

export type Choice = {
  createdatutc?: string;
  updatedatutc?: string;
  id?: string;
  choice: string;
  questionId: string;
  isCorrect: boolean;
  image: Nullable<string>;
};

export type Answer = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  answer: string;
};

export type QuestionChoice = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  choice: string;
  isCorrect: boolean;
  image?: string;
};

export type questionMetadata = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  dataLink: string;
  type: string;
};

export type QuestionMetadata = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  dataLink: string;
  type: string;
  orderIndex: number;
};

export type SolutionMetadata = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  dataLink: string;
  type: string;
};

export type QuestionData =
  | {
    id?: string;
    question: Question;
    choices: Choice[];
    answer: Answer;
  }
  | {
    id?: string;
    questionText: string;
    difficulty: string;
    level: number;
    type: string;
    description: string;
    questionChoices?: QuestionChoice[];
    questionMetadata?: questionMetadata[];
    public?: boolean;
  };

export type QuestionDataExercise = {
  question: Question & {
    isPublic: boolean;
    questionChoices: QuestionChoice[];
    questionMetadata: questionMetadata[];
  };
  choices: Choice[];
  answer: Answer;
};

export type ScoreTest = {
  createdatutc: string;
  updatedatutc: string;
  id: string;
  score: number;
  submittedAt: string;
  duration: number;
  completed: boolean;
};

export type Problem = {
  createdatutc?: string;
  updatedatutc?: string;
  id?: string;
  image?: string;
  name: string;
};

export type ProblemSetData = {
  problemSetType?: ProblemSetType;
  problemSetTypeId?: string;
} & Problem;

export type QuestionInProblem = {
  questionId: string;
  score: number;
  important: boolean;
  questionOrder: number;
};

export type ProblemInfo = {
  level?: number;
  ownerId?: string;
  image?: string;
  questionsInProblem: QuestionInProblem[];
  isPublic?: boolean;
} & ProblemSetData;
