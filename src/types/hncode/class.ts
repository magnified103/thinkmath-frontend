import type { Student } from './student';
import type { Teacher } from './teacher';

export type Schedule = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  room: string;
  classId: string;
  teacherId: string;
};

export type HNClass = {
  id: string;
  name: string;
  teacherId: string;
  teacher?: Teacher;
  students?: Student[];
  schedule?: Schedule[];
  createdAt?: string;
  updatedAt?: string;
};

export type HNClassDto = { } & HNClass;

export type CreateHNClassDto = {
  name: string;
  teacherId: string;
};

export type UpdateHNClassDto = {
  name?: string;
  teacherId?: string;
};

export type AddStudentToClassDto = {
  classId: string;
  studentId: string;
};

export type RemoveStudentFromClassDto = {
  classId: string;
  studentId: string;
};
