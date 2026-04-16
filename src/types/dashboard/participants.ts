export type UserProfileType = {
  id: string;
  dob: string;
  gender: string;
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

export type ParticipantType = {
  userProfile: UserProfileType;
  role: string;
  email?: string;
  score: number;
  active: boolean;
  finishedRound: number;
};

export type OrganizerType = {
  user: {
    email: string;
    profile: UserProfileType;
  };
  role: string;
  active: boolean;
};

export type PendingParticipantType = {
  user: {
    email: string;
    profile: UserProfileType;
  };
  status: string;
};

export type RejectedParticipantType = PendingParticipantType;

export type UpdateEnrollmentBody = {
  userId: string;
  contestId: string;
  hasPaid: boolean;
  status: string;
};
