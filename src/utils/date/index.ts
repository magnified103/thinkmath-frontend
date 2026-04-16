import { format, isValid, parseISO } from 'date-fns';

import { DATE_FORMAT } from '@/constants';

export class DateUtil {
  static formatDate(
    date: string | Date | undefined | null,
    formatTo: string = DATE_FORMAT.YMDHMS,
  ) {
    if (!date) {
      return null;
    }
    if (date instanceof Date) {
      return format(date, formatTo);
    }

    if (!isValid(parseISO(date))) {
      return null;
    }

    return format(parseISO(date), formatTo);
  }

  static formatTimeWithTimeZone(dateInp: string) {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const date = new Date(dateInp);

    const local = new Date(date.toLocaleString('en-US', { timeZone }));

    const pad = (n: number) => n.toString().padStart(2, '0');
    const hours = pad(local.getHours());
    const minutes = pad(local.getMinutes());
    const day = pad(local.getDate());
    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const month = monthNames[local.getMonth()];
    const year = local.getFullYear();

    return `${hours}:${minutes}/${day}-${month}-${year}`;
  }
}

export const formatDate = (
  date: string | Date | undefined | null,
  formatTo: string = DATE_FORMAT.YMDHMS,
) => {
  if (!date) {
    return null;
  }
  if (date instanceof Date) {
    return format(date, formatTo);
  }

  if (!isValid(parseISO(date))) {
    return null;
  }

  return format(parseISO(date), formatTo);
};

// format datetime to VN zone
export function formatToVNTime(utcString: string): string {
  try {
    const date = new Date(utcString);
    if (Number.isNaN(date.getTime())) {
      return '';
    }

    const options: Intl.DateTimeFormatOptions = {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour12: false,
    };

    const parts = new Intl.DateTimeFormat('en-US', options).formatToParts(date);

    const getPart = (type: string) => parts.find(p => p.type === type)?.value || '';

    const hour = getPart('hour');
    const minute = getPart('minute');
    const day = getPart('day');
    const month = getPart('month');
    const year = getPart('year');

    return `${hour}:${minute}/${day}-${month}-${year}`;
  } catch (err) {
    return '';
  }
}
