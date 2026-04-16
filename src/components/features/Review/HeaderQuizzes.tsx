import { ChevronLeftIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { useIntl } from 'react-intl';
import { HeaderLesson } from '@/components/basics';

type HeaderQuizzesProps = {
  onBack: () => void;
  title: string;
};

const HeaderQuizzes = ({ onBack, title }: HeaderQuizzesProps) => {
  const intl = useIntl();
  return (
    <HeaderLesson>
      <div className="flex w-full items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center rounded-3xl bg-[#E1A200] px-4 py-1 text-xl font-bold"
        >
          <ChevronLeftIcon className="size-5" strokeWidth={2} />
          <span>{intl.formatMessage({ id: 'common.button.back' })}</span>
        </button>
        <div className="flex flex-col items-center gap-2 text-3xl font-bold text-white">
          {title}
        </div>
        <div className="flex w-48 min-w-20 items-center gap-1 rounded-3xl bg-[#F6DA92] py-1 pl-4 pr-2">
          <input
            type="text"
            className="h-8 w-[calc(100%-44px)] border-none bg-[#F6DA92] outline-none"
          />
          <button type="button" className="size-8">
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              className="size-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19.2191 36.4381C28.7289 36.4381 36.4381 28.7289 36.4381 19.2191C36.4381 9.70924 28.7289 2 19.2191 2C9.70924 2 2 9.70924 2 19.2191C2 28.7289 9.70924 36.4381 19.2191 36.4381Z"
                stroke="#191919"
                strokeWidth="2.62887"
                strokeMiterlimit="10"
              />
              <path
                d="M38.7578 38.9898L31.0723 31.3274"
                stroke="#191919"
                strokeWidth="2.62887"
                strokeMiterlimit="10"
              />
            </svg>
          </button>
        </div>
      </div>
    </HeaderLesson>
  );
};

export { HeaderQuizzes };
