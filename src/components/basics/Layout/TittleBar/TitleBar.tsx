'use client';
import { ChevronLeftIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useIntl } from 'react-intl';

type TitleBarProps = {
  title: string;
  backHref?: string;
};

export function TitleBar({ title, backHref }: TitleBarProps) {
  const router = useRouter();
  const intl = useIntl();
  return (
    <>
      <div className="flex h-16 w-full items-center justify-between bg-[url('/images/titlebar-bg.png')] px-4">
        <button
          type="button"
          className="flex items-center rounded-3xl bg-[#E1A200] px-4 py-0.5 text-xl font-bold"
          onClick={() => {
            if (backHref) {
              router.push(backHref);
            } else {
              router.back();
            }
          }}
        >
          <ChevronLeftIcon className="size-5" strokeWidth={2} />
          <span>{intl.formatMessage({ id: 'common.button.back' })}</span>
        </button>
        <h1 className="justify-evenly text-4xl font-bold text-white">
          {title}
        </h1>
        <div className="w-[195px]">
        </div>
        {/* <div className="flex w-[195px] items-center rounded-full bg-[#F6DA92] px-1.5 py-1"> */}
        {/* <input className="w-[calc(195px-54px)] bg-[#F6DA92] px-3 outline-none" /> */}
        {/* <Image src={Search} width={24} height={24} alt="" /> */}
        {/* </div> */}
      </div>
    </>
  );
}
