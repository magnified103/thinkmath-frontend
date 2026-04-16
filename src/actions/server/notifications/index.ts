import type { NotificationCreate, NotificationDto, PageResponse } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export async function getClassNotifications(classId: string) {
  const res = await fetch(`/api/notifications/class/${classId}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<PageResponse<NotificationDto>>(result);
}

export async function createNotification(request: NotificationCreate) {
  const res = await fetch(`/api/notifications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<PageResponse<NotificationDto>>(result);
}

export async function updateNotification(id: string, request: NotificationCreate) {
  const res = await fetch(`/api/notifications/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<NotificationDto>(result);
}

export async function deleteNotification(id: string) {
  const res = await fetch(`/api/notifications/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }

  return transformAxiosResServerRes<NotificationDto>(result);
}
