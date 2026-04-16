export type QuestionDetailData = {
  id?: string;
  createDto: {
    questionText: string;
    level: number;
    difficulty: 'BASIC' | 'MEDIUM' | 'HARD';
    type: 'MULTIPLE_CHOICE' | 'FILL_BLANK';
    description: string;
    public?: boolean;
  };
  edit: boolean;
  file?: string;
  questionChoices: any[];
  score: number;
  questionMetadata: {
    dataLink: string;
    type: string;
    orderIndex: number;
  }[];
  solutionMetadata: {
    dataLink: string;
    type: string;
  }[];
};

export type QuestionDetailResponse = {
  createdatutc: string;
  important: boolean;
  question: {
    id: string;
    questionText: string;
    level: number;
    difficulty: 'BASIC' | 'MEDIUM' | 'HARD';
    type: 'MULTIPLE_CHOICE' | 'FILL_BLANK';
    description: string;
    isPublic: boolean;
    questionChoices: ChoiceDetail[];
    questionMetadata: any[];
  };
  questionOrder: number;
  score: number;
  updatedatutc: string;
};

export type ChoiceDetail = {
  id?: string;
  choice: string;
  isCorrect: boolean;
  image?: string;
};
