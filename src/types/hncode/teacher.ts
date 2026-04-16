export type Teacher = {
  id: string;
  username: string;
  password?: string;
  fullName: string;
  dateOfBirth: string;
  phone: string;
  email: string;
  achievement?: string;
  bankAccountNumber?: string;
  bankName?: string;
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type TeacherDto = {} & Omit<Teacher, 'password'>;

export type CreateTeacherDto = {
  username: string;
  password: string;
  fullName: string;
  dateOfBirth: string;
  phone: string;
  email: string;
  achievement?: string;
  bankAccountNumber?: string;
  bankName?: string;
};

export type UpdateTeacherDto = {
  fullName?: string;
  dateOfBirth?: string;
  phone?: string;
  email?: string;
  achievement?: string;
  bankAccountNumber?: string;
  bankName?: string;
  avatar?: string;
};
