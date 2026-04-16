"use client";

import type { NotificationDto } from "@/types/notification";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { getClassNotifications } from "@/actions/server/notifications";
import { getUserNotifications } from "@/actions/server/users/notifications";
import Search from "@/assets/icons/features/search.svg";
import teacherAvatar from "@/assets/images/teacher.jpeg";
import { TitleBar } from "@/components/basics/Layout/TittleBar";
import { NoticeDialog } from "@/components/layout/header/notice-dialog";
import { Pagination } from "@/components/ui/pagination";
import { useHeaderHeight } from "@/hooks";
import { formatDate } from "@/utils";

const ClientNotificationPage = () => {
  const intl = useIntl();
  const searchParam = useSearchParams();
  const classId = searchParam?.get("classId") ?? null;
  const className = searchParam?.get("className") ?? null;
  const [notifications, setNotifications] = useState<NotificationDto[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const height = useHeaderHeight();

  const [selectedNotification, setSelectedNotification] =
    useState<NotificationDto | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (classId) {
      getClassNotifications(classId).then((res) => {
        if (res.data?.content && Array.isArray(res.data.content)) {
          setNotifications(res.data.content);
          setTotalPages(res.data.totalPages || 1);
        }
      });
    } else {
      getUserNotifications().then((res) => {
        setNotifications(
          res.data ? res.data.content.map(it => it.notification) : []
        );
      });
    }
  }, [classId]);

  const itemsPerPage = 5;

  // Filter notifications based on current filter and search query
  const filteredNotifications =
    notifications?.filter((notification) => {
      if (searchQuery && notification) {
        return notification?.message
          ?.toLowerCase()
          ?.includes(searchQuery.toLowerCase());
      }
      return true;
    }) || [];

  const currentItems = filteredNotifications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openNotificationDialog = (notification: NotificationDto) => {
    setSelectedNotification(notification);
  };

  return (
    <div
      className="flex min-h-screen w-full flex-col items-center gap-10"
      style={{
        marginTop: `${height}px`,
      }}
    >
      <TitleBar
        title={
          className === null
            ? "My Notifications"
            : `${className}'s Notifications`
        }
      />
      <div className="mb-2 w-4/5 rounded-[20px] bg-white p-10 pb-16 pt-12 shadow-[0px_4px_4px_rgba(0,0,0,0.2)]">
        {/* Filter and Search */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="relative w-2/3">
            <input
              type="text"
              placeholder="All"
              className="w-full rounded-lg bg-[#EFEFEF] px-4 py-3 pr-10"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="relative w-1/3">
            <input
              type="text"
              placeholder="Search"
              className="w-full rounded-lg bg-gray-100 px-4 py-3 pr-10"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Image src={Search} width={24} height={24} alt="" />
            </div>
          </div>
        </div>

        {/* Notification List */}
        <div className="flex w-full flex-col">
          {currentItems.map((item, index) => (
            <button
              type="button"
              key={item.id}
              className="flex w-full items-center gap-3"
              onClick={() => openNotificationDialog(item)}
            >
              <div className="w-4">
                {!item && (
                  <div className="size-4 rounded-full bg-amberGold"></div>
                )}
              </div>

              <div
                className={`flex grow items-start gap-6 border-b py-6 ${
                  index === currentItems.length - 1
                    ? "border-transparent"
                    : "border-gray-200"
                }`}
              >
                {/* Teacher Avatar */}
                <div className="size-[75px] shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={item?.classroom.owner.profile?.avatar || teacherAvatar}
                    alt="Teacher Avatar"
                    width={56}
                    height={56}
                    className="size-full object-cover"
                  />
                </div>

                {/* Notification Content */}
                <div className="flex grow flex-col items-start gap-3">
                  <h3 className="text-xl font-bold">
                    {`${intl.formatMessage({
                      id: "notifications.teacher",
                    })}: ${item.classroom.owner.profile.lastName}`}
                  </h3>
                  <p className="line-clamp-2 text-lg">{item.message}</p>
                </div>

                {/* Date and Time */}
                <div className="shrink-0 text-right">
                  <p className="mb-3 text-lg font-semibold">
                    {`${intl.formatMessage({
                      id: "notifications.posted_at",
                    })}: `}
                  </p>
                  <p className="text-lg">
                    {`${formatDate(
                      item.createdAtUTC
                    )}`}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-10 flex justify-center font-semibold text-white">
          <Pagination
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
          />
        </div>
      </div>
      <NoticeDialog
        data={selectedNotification}
        onClose={() => setSelectedNotification(null)}
      />
    </div>
  );
};

export default ClientNotificationPage;
