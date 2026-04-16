import type { ContestDto } from '../contest';
import type { UserDto } from "@/types";
import type { ClassDto } from '@/types/classes';

export type UserNotificationDto = {
  createdAtUTC: string;
  updatedAtUTC: string;
  user: UserDto;
  notification: NotificationDto;
  isRead: boolean;
  readAt: string;
  linkToNotification: string;
};

export type NotificationDto = {
  createdAtUTC: string;
  updatedAtUTC: string;
  id: string;
  title: string;
  message: string;
  classroom: ClassDto;
  contest: ContestDto;
};

export type NotificationCreate = {
  title: string;
  message: string;
  classId?: string;
  contestId?: string;
};
