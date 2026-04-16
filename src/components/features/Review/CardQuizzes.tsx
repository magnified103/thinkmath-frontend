'use client';
import type { QuizzesCard } from '@/types/quizz';
import Image from 'next/image';
import React from 'react';
import { useIntl } from 'react-intl';
import { twMerge } from 'tailwind-merge';
import Thunder from '@/assets/icons/features/thunder.svg';
import { socialNetwork } from '@/assets/icons/socialNetwork';
import { QUIZZ_STATUS } from '@/constants';

type CardQuizzesProps = {
  item: QuizzesCard;
  className?: string;
  isSelect: boolean;
};

const CardQuizzes = ({ item, className, isSelect }: CardQuizzesProps) => {
  const intl = useIntl();
  return (
    <div className="relative max-w-44">
      <div
        className={twMerge(
          `min-w-36 max-w-44 relative aspect-[0.7725] ${
            isSelect ? 'border-2 border-blue-500 ' : ''
          }`,
          className,
        )}
      >
        <Image src={item.imgQuizzUrl} alt="" fill className="object-cover" />
        <div
          className={twMerge(
            ` absolute top-0 w-full text-center text-white py-0.5 font-medium text-lg rounded-t-xl ${
              item.status === QUIZZ_STATUS.COMPLETED
                ? 'bg-[#48B768]'
                : 'bg-royalBlue'
            }`,
          )}
        >
          {item.status}
        </div>
        <div className="absolute bottom-0 w-full truncate bg-orange-100 p-1 text-center">
          {item.title}
        </div>
        <div className="absolute right-0 top-8 flex h-8 w-9 items-center justify-center gap-0.5 rounded-b-xl bg-[#FFE49D]">
          <Image
            src={Thunder}
            alt=""
            width={12}
            height={12}
            className="rounded-lg object-cover"
          />
          <span className="text-xs font-bold">40</span>
        </div>
      </div>
      <a
        className="absolute left-1/2 mt-2 flex w-max max-w-full -translate-x-1/2 items-center gap-1 rounded-2xl bg-[#F1EFEB] px-2 py-0.5"
        href={item.videoUrl}
      >
        <Image
          src={socialNetwork.YOUTUBE}
          width={20}
          height={20}
          alt="youtube"
          className="cursor-pointer"
        />
        <span className="w-max max-w-full truncate text-center text-sm">
          {intl.formatMessage({ id: 'lesson.text.video_tutorial' })}
        </span>
      </a>
      {/* <div className="relative max-w-40">
      <a
        className="absolute left-1/2 mt-2 flex -translate-x-1/2 items-center gap-1 rounded-2xl bg-[#F1EFEB] px-2 py-0.5"
        href={item.videoUrl}>
        <span className="truncate text-sm">
          {intl.formatMessage({ id: "lesson.text.video_tutorial" })}
        </span>
      </a>
      </div> */}
    </div>
  );
};

export { CardQuizzes };
