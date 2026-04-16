import { format } from 'date-fns';
import React from 'react';
import { DATE_FORMAT } from '@/constants';

type DeadlineNoticeProps = {
  time: string;
  content: string;
};
export function DeadlineNotice({ time, content }: DeadlineNoticeProps) {
  return (
    <div className="flex items-center gap-2 py-1">
      <span className="flex size-[20px] items-center justify-center rounded-full bg-[#FF0000] p-1 text-center text-[12px] text-white">
        1
      </span>
      <div className="flex flex-col text-[9px]">
        <span className="font-bold">
          {format(new Date(time), DATE_FORMAT.HMDMY)}
        </span>
        <span>{content}</span>
      </div>
    </div>
  );
}
