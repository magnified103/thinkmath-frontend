import type { LectureDto } from '@/types';
import type { AssignmentDto } from '@/types/assignment/dto';
import type { ClassDto } from '@/types/classes';

export enum LectureViewStatus {
  SEEN = 'SEEN',
  COMPLETED = 'COMPLETED',
}

export type ClassLecture = {
  lecture: LectureDto;
  assignment: AssignmentDto;
  status: LectureViewStatus;
  moduleDto: ModuleDto;
  module: ModuleDto;
  openAt: string;
  closeAt: string;
};

export type ClassLectureDto = {
  lectureModule: ClassLecture;
};

export type ModuleDto = {
  createdAtUTC: string;
  updatedAtUTC: string;
  id: string;
  name: string;
  classroom: ClassDto;
  startedAt?: string;
  endedAt?: string;
};
