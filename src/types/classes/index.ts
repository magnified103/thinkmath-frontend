import type { UserDto } from '@/types';
import { z } from 'zod';

export type ClassDto = {
  createdAtUTC: string;
  updatedAtUTC: string;
  id: string;
  name: string;
  avatar: string;
  description: string;
  studentCount: number;
  isPublic: boolean;
  isArchived: boolean;
  startedAt: string;
  currentWeek: number;
  endedAt: string;
  cost: number;
  owner: UserDto;
};

export const ClassCreateSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  avatar: z.string().url('Avatar must be a valid URL').optional(),
  description: z.string().optional(),
  studentCount: z.number().int().min(0, 'Student count must be >= 0'),
  isPublic: z.boolean(),
  isArchived: z.boolean(),
  startedAt: z.coerce.date(),
  endedAt: z.coerce.date(),
  cost: z.number().int().min(0, 'Cost must be >= 0'),
  ownerId: z.string().uuid('Owner ID must be a valid UUID'),
}).refine(
  data => data.startedAt < data.endedAt,
  {
    message: 'startedAt must be before endedAt',
    path: ['endedAt'],
  },
);

export type ClassCreateDto = z.infer<typeof ClassCreateSchema>;

export const ClassUpdateSchema = z.object({
  avatar: z.string().url('Avatar must be a valid URL').optional(),
  description: z.string().optional(),

  studentCount: z.number().int().positive('Student count must be > 0').optional(),

  isPublic: z.boolean().optional(),
  isArchived: z.boolean().optional(),

  startedAt: z.date().optional(),
  endedAt: z.date().optional(),

  cost: z.number().int().min(0, 'Cost must be >= 0').optional(),
}).refine(
  data =>
    !(data.startedAt && data.endedAt) || data.startedAt < data.endedAt,
  {
    message: 'startedAt must be before endedAt when both are provided',
    path: ['endedAt'],
  },
);

export type ClassUpdateDto = z.infer<typeof ClassUpdateSchema>;

export enum ClassRole {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
  ASSISTANT = 'ASSISTANT',
}

export const classRoleOptions = Object.values(ClassRole).map(role => ({
  label: role,
  value: role,
}));

export type ClassMemberInitDto = {
  memberId: string;
  role: ClassRole;
  score: number;
};

export type ClassWithMemberCreateDto = {
  classCreateDto: ClassCreateDto;
  classMemberInitDtos: ClassMemberInitDto[];
};
