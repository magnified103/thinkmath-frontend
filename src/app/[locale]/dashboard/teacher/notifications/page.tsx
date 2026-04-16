'use client';

import type { NotificationDto } from "@/types";
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { BiDotsVerticalRounded } from 'react-icons/bi';
import { GoArrowRight } from 'react-icons/go';
import { IoMdAdd } from 'react-icons/io';
import { DropdownNotification } from '@/app/[locale]/dashboard/teacher/notifications/dropdown-notification';
import { LoadingContainer, ManagerButton } from '@/components';
import { Sidebar } from '@/components/layout/sidebar';
import { Pagination } from "@/components/ui/pagination";
import { useHeaderHeight } from '@/hooks';

const renderNodata = () => {
  return (
    <div className="flex items-center justify-between border bg-[#F6F6F6] text-[#7F7F7F]">
      <button
        type="button"
        className="flex cursor-default items-center gap-1 px-3"
      >
        <ChevronDownIcon className="size-5" strokeWidth={2} />

        <span className="text-xl font-semibold">
          No notifications
        </span>
      </button>
      <div className="flex items-center gap-2">
        <IoMdAdd className="size-10" />
        <BiDotsVerticalRounded size={24} onClick={() => {}} />
      </div>
    </div>
  );
};

export type ClassNotification = {
  id: string;
  className: string;
  studentCount: number;
  notifications: NotificationDto[];
};

export default function Page() {
  const height = useHeaderHeight();
  const router = useRouter();
  const [notifications, setNotifications] = useState<ClassNotification[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    // getMyNotifications().then((res) => {
    //   if (res.data?.content && Array.isArray(res.data.content)) {
    //     setNotifications(res.data.content as UserNotification[]);
    //   }
    // });
    const result: ClassNotification[] = [];
    setNotifications(result);
    setIsLoading(false);
  }, []);

  return (
    <div className="flex w-full" style={{ paddingTop: `${height}px` }}>
      <Sidebar />
      <LoadingContainer
        loading={isLoading}
        className="md:w-[calc(100%-208px)] lg:w-[calc(100%-208px)] xl:w-[calc(100%-256px)]"
      >
        <div className="flex flex-col items-center">
          <div className="mx-auto mt-8 flex min-h-[calc(100vh-260px)] w-[90%] justify-between">
            <div className="w-3/5">
              <span className="text-3xl font-bold">My notifications</span>
              <div className="my-2 h-px w-full bg-black" />
              <div className="flex w-full flex-col gap-4">
                {notifications.length > 0
                  ? notifications.map((item) => {
                      return (
                        <DropdownNotification
                          key={item.id}
                          data={item}
                        />
                      );
                    })
                  : renderNodata()}
              </div>
            </div>
            <div className="mt-11 flex w-1/5 min-w-fit flex-col gap-3">
              <ManagerButton
                onClick={() => {
                  router.push('/dashboard/teacher/notifications/create');
                }}
                className="h-14 w-full text-xl"
                content="Create new notification"
                icon={<IoMdAdd className="size-10" />}
                iconClassName="size-10"
              />
              <ManagerButton
                className="h-14 w-full text-xl"
                content="Contestant List"
                icon={<GoArrowRight className="size-8" />}
                iconClassName="size-10"
              />
              <ManagerButton
                className="h-14 w-full text-xl"
                content="Edit Notification"
                icon={<GoArrowRight className="size-8" />}
                iconClassName="size-10"
              />
            </div>
          </div>
          <Pagination currentPage={page} setCurrentPage={setPage} totalPages={5} />
        </div>
      </LoadingContainer>
    </div>
  );
}
