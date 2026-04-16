export type RankingType = {
  user?: {
    id: string;
    username: string;
    profile: {
      familyName: string;
      middleName: string;
      lastName: string;
      school: string;
      avatar: string;
    };
  };
  member?: {
    id: string;
    username: string;
    profile: {
      familyName: string;
      middleName: string;
      lastName: string;
      school: string;
      avatar: string;
    };
  };
  score: number;
};
