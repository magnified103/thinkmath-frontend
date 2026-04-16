"use client";

import type {
  NotificationDto,
  UserNotificationDto,
} from "@/types/notification";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { getUserNotifications } from "@/actions/server/users/notifications";
import { features } from "@/assets/icons/features";
import avatar2 from "@/assets/images/avatar-class2.jpeg";
import avatar from "@/assets/images/avatar-class.jpeg";
import { NoticeDialog } from "@/components/layout/header/notice-dialog";
import { formatDate } from "@/utils";

const NoticePopover = () => {
  const intl = useIntl();
  const [dialogData, setDialogData] = useState<NotificationDto | null>(null);

  const [notifications, setNotifications] = useState<UserNotificationDto[]>([]);
  const router = useRouter();

  useEffect(() => {
    getUserNotifications().then((res) => {
      setNotifications(res.data ? res.data.content : []);
    });
  }, []);

  return (
    <Popover className="relative flex h-full items-center">
      {({ open, close }) => (
        <>
          <PopoverButton
            className={`flex h-fit items-center justify-center gap-1 rounded-lg ${
              open ? "bg-limeGreen" : "bg-blazeOrange"
            } p-1 px-3 text-xl hover:bg-limeGreen focus-visible:outline-none`}
          >
            <Image src={features.NOTICE} width={30} height={30} alt="Notice" />
            <span className="text-white">
              {notifications.length > 0 && notifications.length}
            </span>
          </PopoverButton>

          {open && (
            <div
              className="fixed inset-0 z-0"
              aria-hidden="true"
              onClick={close}
            />
          )}

          <PopoverPanel
            transition
            className="absolute right-0 top-full z-10 w-[600px]"
          >
            <div className="mx-auto flex w-full flex-col overflow-hidden rounded-l-[16px] rounded-br-[16px] border border-[#0000004D] bg-white  shadow-[0px_4px_4px_rgba(0,0,0,0.2)]">
              {/* Header */}
              <div className="relative border-b border-[#00000080] px-6 py-4">
                <h1 className="text-center text-2xl font-bold">
                  {intl.formatMessage({ id: "header.notification.title" })}
                </h1>
              </div>

              {/* Notification List */}
              <div className="mb-6 mt-4 flex w-full flex-col">
                {notifications.length === 0 && (
                  <div className="flex size-full items-center justify-center py-8">
                    <h3 className="text-center text-xl font-bold">
                      {intl.formatMessage({
                        id: "header.notification.empty",
                      })}
                    </h3>
                  </div>
                )}

                {/* Notification Items */}
                {notifications.map((item, index) => (
                  <button
                    type="button"
                    onClick={() => setDialogData(item.notification)}
                    key={item.notification.id}
                    className="w-full hover:bg-gray-100"
                  >
                    <div className="relative mx-4 max-w-full pr-3">
                      {!item.isRead && (
                        <div className="absolute left-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-amberGold"></div>
                      )}

                      <div
                        className={`ml-2 mr-3 flex w-full items-center justify-between gap-4 ${
                          index === notifications.length - 1
                            ? "border-0"
                            : "border-b border-gray-200"
                        } py-3 pl-6`}
                      >
                        <div className="size-14 shrink-0 overflow-hidden rounded-full bg-gray-200">
                          <Image
                            src={item.user.profile?.avatar || avatar}
                            width={56}
                            height={56}
                            alt="Classroom"
                            className="h-[60px] object-cover"
                          />
                        </div>

                        {/* Notification Content */}
                        <div className="mr-2 grow overflow-hidden">
                          <div className="flex items-center gap-2">
                            <h3 className="whitespace-nowrap text-lg font-bold">
                              {`${intl.formatMessage({
                                id: "header.notification.class",
                              })} ${item.notification.classroom.name}`}
                            </h3>
                            <p className="truncate">
                              {item.notification.title}
                            </p>
                          </div>
                          <div className="mt-1 flex items-center text-sm">
                            <span className="font-bold">
                              {`GV: ${
                                item.user.profile && item.user.profile.lastName
                              }`}
                            </span>
                            <span className="mx-2">•</span>
                            <span>{formatDate(item.createdAtUTC)}</span>
                          </div>
                        </div>

                        <div className="ml-2 shrink-0">
                          <div className="size-12 overflow-hidden rounded-xl">
                            <Image
                              src={avatar2}
                              width={48}
                              height={48}
                              alt="Student"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* See All Button */}
              <div className="mt-auto">
                <button
                  onClick={() => router.push("/notifications")}
                  type="button"
                  className="w-full bg-amberGold py-4 text-2xl font-bold text-white hover:bg-limeGreen"
                >
                  {intl.formatMessage({ id: "header.notification.see_all" })}
                </button>
              </div>
            </div>

            <NoticeDialog
              data={dialogData}
              onClose={() => setDialogData(null)}
            />
          </PopoverPanel>
        </>
      )}
    </Popover>
  );
};

export { NoticePopover };
