import type { PageResponse, UserNotificationDto } from '@/types';
import { transformAxiosResServerRes } from '@/utils';

export const getUserNotifications = async (classId?: string, contest?: string) => {
  const url = `/api/users/me/notifications${classId ? `?classId=${classId}` : ''}${contest ? `&contest=${contest}` : ''}`;
  const res = await fetch(url, {
    method: 'GET',
  });
  const result = await res.json();
  return transformAxiosResServerRes<PageResponse<UserNotificationDto>>(result);
};
