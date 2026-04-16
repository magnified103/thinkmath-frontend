'use client';
import type { StatusQuizzType } from '@/types/quizz';
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import React from 'react';
import { useIntl } from 'react-intl';
import { twMerge } from 'tailwind-merge';
import Heart from '@/assets/icons/features/heart.svg';
import Star from '@/assets/icons/features/star.svg';
import Time from '@/assets/icons/features/time.svg';
import { QUIZZ_STATUS } from '@/constants';

export type RoundDetailType = {
  imgUrl: string;
  status: StatusQuizzType;
  title: string;
  remainingAttempts: number;
  point: {
    curPoint: number;
    maxPoint: number;
  };
  time?: {
    start: string;
    end: string;
  };
};

type CardRoundDetailProps = {
  className?: string;
  roundDetail: RoundDetailType;
  isSelect: boolean;
  onClick?: () => void;
};

const CardRoundDetail = ({
  className,
  roundDetail,
  isSelect,
  onClick,
}: CardRoundDetailProps) => {
  const intl = useIntl();
  const color
    = roundDetail.status === QUIZZ_STATUS.COMPLETED
      ? 'bg-green-500 border-green-500'
      : 'bg-blue-500 border-blue-500';
  return (
    <div
      className={twMerge(
        `flex aspect-[7.732] w-full rounded-3xl border-2 ${
          isSelect ? 'border-amberGold' : ''
        }`,
        className,
      )}
    >
      <div className={twMerge(`relative w-1/5 rounded-3xl border-4 ${color}`)}>
        <Image
          src="/images/cover.png"
          alt=""
          fill
          className="rounded-3xl object-cover"
          style={{
            // maxWidth: '100%',
            // height: 'auto',
          }}
        />
        <div
          className={twMerge(
            `absolute right-0 top-0 rounded-bl-3xl rounded-tr-xl px-2 py-1 font-medium text-white  ${color}`,
          )}
        >
          {roundDetail.status}
        </div>
      </div>
      <div className="mx-8 flex w-3/5 justify-between">
        <div className="flex h-full flex-col justify-center gap-2.5">
          <span className="text-lg font-semibold">{roundDetail.title}</span>
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              <Image
                src={Star}
                alt=""
                width={24}
                height={24}
                className="rounded-lg object-cover"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                }}
              />
              <p className="font-semibold text-neutral-400">
                <span className="text-black">{roundDetail.point.curPoint}</span>
                /
                {roundDetail.point.maxPoint}
              </p>
            </div>
            <div className="h-full w-0.5 bg-neutral-500"></div>
            <div className="flex gap-1">
              <Image
                src={Heart}
                alt=""
                width={28}
                height={15}
                className="rounded-lg object-cover"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                }}
              />
              <span className="font-semibold">
                {roundDetail.remainingAttempts}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="flex items-center gap-0.5 text-xs font-semibold">
              <Image
                src={Time}
                alt=""
                width={10}
                height={10}
                className="rounded-lg object-cover"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                }}
              />
              <span className="font-light">
                {intl.formatMessage({ id: 'common.button.start' })}
                :
              </span>
              {roundDetail?.time?.start ?? ''}
            </p>
            <p className="flex items-center gap-0.5 text-xs font-semibold">
              <Image
                src={Time}
                alt=""
                width={10}
                height={10}
                className="rounded-lg  object-cover"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                }}
              />
              <span className="font-light">
                {intl.formatMessage({ id: 'common.button.end' })}
                :
              </span>
              {roundDetail?.time?.end ?? ''}
            </p>
          </div>
        </div>
        <div className="my-auto h-4/5 w-0.5 bg-neutral-300"></div>
      </div>
      <div className="flex w-1/5 items-center justify-center">
        <button
          onClick={onClick}
          type="button"
          className="flex items-center gap-1 rounded-3xl bg-royalBlue px-4 py-1"
        >
          <span className="font-semibold text-white">
            {intl.formatMessage({ id: 'lesson.text.take_the_test' })}
          </span>
          <ChevronRightIcon className="size-5 text-white" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};

export { CardRoundDetail };
