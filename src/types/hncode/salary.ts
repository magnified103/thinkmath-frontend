import type { Teacher } from './teacher';

export type Salary = {
  id: string;
  teacherId: string;
  teacher?: Teacher;
  month: number;
  year: number;
  mainTeachingHours: number;
  assistantTeachingHours: number;
  tutorHours: number;
  mainTeachingSalary: number;
  assistantTeachingSalary: number;
  tutorSalary: number;
  bonus: number;
  penalty: number;
  actualSalary: number;
  paymentStatus: 'pending' | 'paid' | 'partially_paid';
  paidDate?: string;
  note?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type SalaryDto = {} & Salary;

export type CreateSalaryDto = {
  teacherId: string;
  month: number;
  year: number;
  mainTeachingHours?: number;
  assistantTeachingHours?: number;
  tutorHours?: number;
  mainTeachingSalary?: number;
  assistantTeachingSalary?: number;
  tutorSalary?: number;
  bonus?: number;
  penalty?: number;
};

export type UpdateSalaryDto = {
  mainTeachingHours?: number;
  assistantTeachingHours?: number;
  tutorHours?: number;
  mainTeachingSalary?: number;
  assistantTeachingSalary?: number;
  tutorSalary?: number;
  bonus?: number;
  penalty?: number;
  paymentStatus?: 'pending' | 'paid' | 'partially_paid';
  paidDate?: string;
  note?: string;
};

export type SalaryCalculationDto = {
  teacherId: string;
  month: number;
  year: number;
};
