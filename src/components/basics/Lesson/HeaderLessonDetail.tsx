'use client';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useIntl } from 'react-intl';
import { svgDecorate } from '@/assets/icons/svgsDecorate';
import { HeaderLesson } from './HeaderLesson';

const HeaderLessonDetail = () => {
  const router = useRouter();
  const intl = useIntl();
  const currentQuestion = 4;
  const array = Array.from({ length: 10 }, (_, index) => index + 1);
  const renderStarActive = () => {
    return (
      <Image src={svgDecorate.STAR_ACTIVE} width={25} height={25} alt="" />
    );
  };
  const renderStarRemaining = () => {
    return (
      <Image src={svgDecorate.STAR_REMAINING} width={25} height={25} alt="" />
    );
  };
  return (
    <HeaderLesson>
      <div className="flex w-full items-center justify-between">
        <button
          type="button"
          className="flex items-center rounded-3xl bg-[#E1A200] px-4 py-1 text-xl font-bold"
          onClick={() => {
            router.back();
          }}
        >
          <ChevronLeftIcon className="size-5" strokeWidth={2} />
          <span>{intl.formatMessage({ id: 'common.button.back' })}</span>
        </button>
        <div className="flex flex-col items-center gap-2">
          <span className="text-2xl font-bold text-white">
            {intl.formatMessage({ id: 'lesson.text.lesson_unlock' })}
          </span>
          <div className="relative">
            <div className="relative -top-0.5 z-10 flex items-center justify-between gap-4">
              {array.map((value) => {
                if (value <= currentQuestion + 1) {
                  return <div key={`star-${value}`}>{renderStarActive()}</div>;
                }
                return <div key={`star-${value}`}>{renderStarRemaining()}</div>;
              })}
            </div>
            <div className="absolute left-1/2 top-1/2 h-3  w-[calc(100%-20px)] -translate-x-1/2 -translate-y-1/2 bg-white"></div>
          </div>
        </div>
        <button
          type="button"
          className="flex items-center rounded-3xl bg-[#E1A200] px-4 py-1 text-xl font-bold"
        >
          <span>{intl.formatMessage({ id: 'common.button.next' })}</span>
          <ChevronRightIcon className="size-5" strokeWidth={2} />
        </button>
      </div>
    </HeaderLesson>
  );
};

export { HeaderLessonDetail };
