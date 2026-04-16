import { z } from 'zod';

export type LectureDetail = {
  createdAtUTC?: string;
  updatedAtUTC?: string;
  id?: string;
  name: string;
  description: string;
  content: string;
  level: number;
  isPublic?: boolean;
  viewTotal?: number;
  userId?: string;
  metadata: {
    dataLink: string;
    type: 'PDF' | 'VIDEO';
  }[];
  categories: string[];
  openAt?: Date | string;
  closeAt?: Date | string;
  moduleId?: string;
  category?: any[];
  public: boolean;
};

export type LectureModule = {
  id: string;
  name: string;
  moduleId: string;
  moduleName: string;
  openAt: Date | string;
  closeAt: Date | string;
};

export type LectureCreationDetail = {
  name: string;
  description: string;
  content: string;
  level: number;
  userId: string;
  metadata: {
    dataLink: string;
    type: 'PDF' | 'VIDEO';
  }[];
  categories: string[];
  public: boolean;
};

export type LectureInClassCreationDetail = {
  createDto: LectureCreationDetail;
  moduleId: string;
  openAt: Date | string;
  closeAt: Date | string;
  open: boolean;
};

export type ExistLectureCreationDetail = {
  lectureId: string;
  name: string;
  moduleId: string;
  moduleName: string;
  openAt: Date | string;
  closeAt: Date | string;
  open: boolean;
};

export type LectureDto = {
  createdAtUTC: string;
  updatedAtUTC: string;
  id: string;
  name: string;
  description: string;
  content: string;
  level: number;
  isPublic?: boolean;
  viewTotal?: number;
};

export const LectureMetadataTypeEnum = z.enum(['PDF', 'VIDEO']);

export type LectureMetadataType = z.infer<typeof LectureMetadataTypeEnum>;

export const LectureMetadataCreateSchema = z.object({
  dataLink: z.string().url('dataLink must be a valid URL'),
  type: LectureMetadataTypeEnum,
  lectureId: z.string().uuid('lectureId must be a valid UUID').optional(),
});

export const LectureCreateSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  content: z.string().min(1, 'Content is required'),
  level: z.number()
    .int()
    .min(1, 'Level must be greater than 0')
    .max(12, 'Level must be less than 13')
    .default(1),
  isPublic: z.boolean().default(false),
  userId: z.string().uuid('User ID must be a valid UUID'),
  metadata: z.array(LectureMetadataCreateSchema).default([]),
  categories: z.array(z.string().uuid('Each category must be a valid UUID')).default([]),
});
