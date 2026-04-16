export type Student = {
  id: string;
  fullName: string;
  dateOfBirth: string;
  phone: string;
  email: string;
  parentPhone: string;
  parentName: string;
  createdAt?: string;
  updatedAt?: string;
};

export type StudentDto = { } & Student;

export type CreateStudentDto = {
  fullName: string;
  dateOfBirth: string;
  phone: string;
  email: string;
  parentPhone: string;
  parentName: string;
};

export type UpdateStudentDto = {
  fullName?: string;
  dateOfBirth?: string;
  phone?: string;
  email?: string;
  parentPhone?: string;
  parentName?: string;
};
