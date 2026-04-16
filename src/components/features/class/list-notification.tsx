"use client";

import type { NotificationDto } from "@/types/notification";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { useIntl } from "react-intl";
import {
  deleteNotification,
  getClassNotifications,
  updateNotification,
} from "@/actions/server/notifications";
import Search from "@/assets/icons/features/search.svg";
import teacherAvatar from "@/assets/images/teacher.jpeg";
import { Input, ManagerButton, Modal } from "@/components";
import { NoticeDialog } from "@/components/layout/header/notice-dialog";
import { Pagination } from "@/components/ui/pagination";
import { formatDate, showError, showMessageSuccess } from "@/utils";

const ListNotification = ({ classId }: { classId: string }) => {
  const intl = useIntl();
  const [notifications, setNotifications] = useState<NotificationDto[]>([]);
  const router = useRouter();

  const [selectedNotification, setSelectedNotification] =
    useState<NotificationDto | null>(null);
  const [editNotification, setEditNotification] =
    useState<NotificationDto | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    getClassNotifications(classId).then((res) => {
      setNotifications(res.data ? res.data.content : []);
      setTotalPages(res.data ? res.data.totalPages : 1);
    });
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
    <div className="w-full">
      <Modal
        isOpen={editNotification !== null}
        onClose={() => setEditNotification(null)}
      >
        <h2 className="mb-4 text-xl font-bold">
          {intl.formatMessage({ id: "notifications.edit" })}
        </h2>

        <p className="mb-4">Title</p>
        <Input
          value={editNotification?.title || ""}
          onChange={e =>
            setEditNotification(prev =>
              prev ? { ...prev, title: e.target.value } : null
            )}
        />
        <p className="mb-4">Message</p>
        <Input
          value={editNotification?.message || ""}
          onChange={e =>
            setEditNotification(prev =>
              prev ? { ...prev, message: e.target.value } : null
            )}
        />
        <div className="mt-4 flex items-center gap-4">
          <button
            type="button"
            className="rounded-lg bg-amberGold px-6 py-2 font-bold text-black"
            onClick={() => {
              if (editNotification) {
                updateNotification(editNotification.id, {
                  title: editNotification.title,
                  message: editNotification.message,
                }).then((res) => {
                  showMessageSuccess("Successfully");
                  window.location.reload();
                });
              }
            }}
          >
            Save
          </button>
          <button
            type="button"
            className="rounded-lg bg-gray-300 px-6 py-2 font-bold text-black"
            onClick={() => setEditNotification(null)}
          >
            Cancel
          </button>
        </div>
      </Modal>
      <div className="flex w-full justify-between">
        <div className="mb-2 w-3/4 rounded-[20px] bg-white p-8 pb-16 shadow-[0px_4px_4px_rgba(0,0,0,0.2)]">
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
                      src={
                        item?.classroom.owner.profile?.avatar || teacherAvatar
                      }
                      alt="Teacher Avatar"
                      width={56}
                      height={56}
                      className="size-full object-cover"
                    />
                  </div>

                  {/* Notification Content */}
                  <button
                    type="button"
                    onClick={() => openNotificationDialog(item)}
                    className="flex grow flex-col items-start gap-3"
                  >
                    <h3 className="text-xl font-bold">
                      {`${intl.formatMessage({
                        id: "notifications.teacher",
                      })}: ${
                        item.classroom.owner.profile &&
                        item.classroom.owner.profile.lastName
                      }`}
                    </h3>
                    <p className="line-clamp-2 text-lg">{item.title}</p>
                  </button>

                  {/* Date and Time */}
                  <div className="shrink-0 text-right">
                    <p className="mb-3 text-lg font-semibold">
                      {`${intl.formatMessage({
                        id: "notifications.posted_at",
                      })}: `}
                    </p>
                    <p className="text-lg">
                      {`${formatDate(item.createdAtUTC)}`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditNotification(item)}
                    className="rounded-lg bg-amberGold p-2 text-sm duration-200 hover:scale-110"
                  >
                    {intl.formatMessage({ id: "notifications.edit" })}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteNotification(item.id)
                        .then(() => {
                          showMessageSuccess("Successfully");
                          window.location.reload();
                        })
                        .catch(() => {
                          showError("Failed to delete notification");
                        });
                    }}
                    className="rounded-lg bg-slate-300 p-2 text-sm duration-200 hover:scale-110"
                  >
                    {intl.formatMessage({ id: "notifications.delete" })}
                  </button>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div>
          <ManagerButton
            onClick={() => {
              router.push(`/teacher/classes/${classId}/notifications/create`);
            }}
            content="Create Notification"
            icon={<IoMdAdd />}
          />
        </div>
        <NoticeDialog
          data={selectedNotification}
          onClose={() => setSelectedNotification(null)}
        />
      </div>
      {/* Pagination */}
      <div className="mt-10 flex items-center justify-center">
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
};

export { ListNotification };
