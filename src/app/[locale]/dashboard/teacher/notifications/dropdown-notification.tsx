'use client';
import type { ClassNotification } from '@/app/[locale]/dashboard/teacher/notifications/page';
import type { NotificationDto } from "@/types";

import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import { BiDotsVerticalRounded } from 'react-icons/bi';
import { IoMdAdd } from 'react-icons/io';
import Time from '@/assets/icons/features/time.svg';
import { svgDecorate } from '@/assets/icons/svgsDecorate';
import { DATE_FORMAT } from '@/constants';

type DropdownContestProps = {
  data: ClassNotification;
};

const DropdownNotification = ({ data }: DropdownContestProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isOpenMenu, setIsOpenMenu] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpenMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const renderDetail = (dataDetail: NotificationDto) => {
    if (!isOpen) {
      return null;
    }
    return (
      <div className="flex w-full items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image
            src={svgDecorate.SPEAKER}
            width={30}
            height={36}
            alt="document"
          />
          <div className="flex flex-col">
            <span className="text-lg font-semibold">{dataDetail.message}</span>
            <div className="flex items-center gap-1 text-[#696969]">
              <span>{`${data?.studentCount ?? '0'} Students`}</span>
              <div className="h-4 w-[2px] bg-[#696969]"></div>
              <Image src={Time} width={15} height={15} alt="" />
              <span>
                {format(new Date(dataDetail.createdAtUTC), DATE_FORMAT.HMDMY)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center">
          <Image
            src={svgDecorate.DONE_GREEN}
            width={20}
            height={20}
            alt="document"
          />
          <BiDotsVerticalRounded
            size={24}
            className="cursor-pointer"
            onClick={() => {}}
          />
        </div>
      </div>
    );
  };

  const renderMenu = () => {
    return (
      <div
        ref={menuRef}
        className="absolute left-7 top-0 w-24 rounded-lg border bg-white py-2 shadow-xl"
      >
        <button
          type="button"
          className="w-full px-2 hover:bg-amberGold hover:text-white"
        >
          Edit
        </button>
      </div>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between border bg-[#F6F6F6]">
        <button
          type="button"
          className="flex items-center gap-1 px-3"
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          {isOpen
            ? (
                <ChevronUpIcon className="size-5" strokeWidth={2} />
              )
            : (
                <ChevronDownIcon className="size-5" strokeWidth={2} />
              )}
          <span className="text-xl font-semibold">{data.className}</span>
        </button>
        <div className="flex items-center gap-2">
          <Image
            src={svgDecorate.DONE_GREEN}
            width={20}
            height={20}
            alt="document"
          />
          <IoMdAdd className="size-10" />
          <div className="relative">
            <BiDotsVerticalRounded
              size={24}
              className="cursor-pointer"
              onClick={() => {
                setIsOpenMenu(!isOpenMenu);
              }}
            />
            {isOpenMenu && renderMenu()}
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="max-h-40 overflow-y-auto rounded-b-lg border p-3">
          {data.notifications.map((item, index) => {
            const hasLine
              = data.notifications.length > 0 && index < data.notifications.length - 1;
            return (
              <div key={item.id}>
                {renderDetail(item)}
                {hasLine && (
                  <div className="mx-auto my-1.5 h-px w-[90%] bg-slate-400"></div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export { DropdownNotification };
