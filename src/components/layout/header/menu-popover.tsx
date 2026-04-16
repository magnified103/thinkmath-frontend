"use client";

import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useIntl } from "react-intl";
import { signOut } from "@/actions/server/auth/signOut";
import { features } from "@/assets/icons/features";
import { APP_ROUTERS, SEVER_ACTION_KIND } from "@/constants";

const MenuPopover = () => {
  const intl = useIntl();
  const router = useRouter();

  const onLogout = async () => {
    const res = await signOut();
    if (res?.kind === SEVER_ACTION_KIND.OK) {
      router.push(APP_ROUTERS.AUTH);
    }
  };

  const menuItems = [
    {
      key: 1,
      icon: <Image src={features.BOOK} width={50} height={50} alt="book" />,
      label: intl.formatMessage({ id: "header.menu.classes" }),
      action: () => {},
      path: "/dashboard/class",
    },
    {
      key: 2,
      icon: <Image src={features.STAR2} width={50} height={50} alt="star" />,
      label: intl.formatMessage({ id: "header.menu.challenges" }),
      action: () => {},
      path: "/dashboard/challenges",
    },
    {
      key: 3,
      icon: <Image src={features.TROPHY} width={60} height={60} alt="trophy" />,
      label: intl.formatMessage({ id: "header.menu.contest" }),
      action: () => {},
      path: "/dashboard/contests",
    },
    {
      key: 4,
      icon: <Image src={features.CAL} width={60} height={60} alt="calendar" />,
      label: intl.formatMessage({ id: "header.menu.deadline" }),
      action: () => {},
      path: "/",
    },
    {
      key: 5,
      icon: <Image src={features.STAR3} width={80} height={50} alt="chart" />,
      label: intl.formatMessage({ id: "header.menu.ranking" }),
      action: () => {},
      path: "/daily-challenge/rank",
    },
    {
      key: 6,
      icon: (
        <Image
          src={features.LIGHT_BULB}
          width={40}
          height={40}
          alt="lightbulb"
        />
      ),
      label: "Revive",
      action: () => {},
      path: "/dashboard/revise",
    },
    {
      key: 7,
      icon: <Image src={features.GIFT} width={45} height={40} alt="gift" />,
      label: intl.formatMessage({ id: "header.menu.reward" }),
      action: () => {},
      path: "",
    },
    {
      key: 8,
      icon: <Image src={features.USER} width={80} height={55} alt="user" />,
      label: intl.formatMessage({ id: "header.menu.profile" }),
      action: () => {},
      path: "/profile",
    },
    {
      key: 9,
      icon: <Image src={features.LOGOUT} width={45} height={40} alt="gift" />,
      label: intl.formatMessage({ id: "header.menu.logout" }),
      action: onLogout,
      path: "/auth",
    },
  ];

  return (
    <Popover className="relative flex h-full items-center">
      {({ open }) => (
        <>
          <PopoverButton className="h-fit focus-visible:outline-none">
            <div className="flex items-center gap-2 ">
              {open
                ? (
                    <div className="rounded-[15px] bg-freshGreen p-2.5">
                      <Image
                        src={features.MENU2}
                        width={35}
                        height={35}
                        alt="Menu"
                        className="h-8 w-auto"
                      />
                    </div>
                  )
                : (
                    <div className="rounded-[15px] p-2.5 hover:bg-freshGreen">
                      <Image
                        src={features.MENU}
                        width={35}
                        height={35}
                        alt="Menu"
                        color="white"
                      />
                    </div>
                  )}
              <div className="flex size-[30px] items-center justify-center rounded-full bg-[#D9D9D9] p-2">
                <Image src={features.FOLD} width={30} height={30} alt="Fold" />
              </div>
            </div>
          </PopoverButton>

          {open && (
            <div
              className="fixed inset-0 z-0"
              aria-hidden="true"
              onClick={close}
            />
          )}

          <PopoverPanel className="absolute right-0 top-full z-10 w-[440px]">
            <div className="grid grid-cols-3 gap-2 rounded-l-2xl rounded-br-2xl border border-[#0000004D] bg-white p-2 shadow-[#00000040]">
              {menuItems.map(item => (
                <Link
                  href={item.path}
                  onClick={item.action}
                  key={item.key}
                  className="flex flex-col items-center justify-around rounded-md p-1 py-2 hover:bg-gray-100"
                >
                  {item.icon}
                  <span className="mt-1 justify-self-end text-center text-sm font-bold">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </PopoverPanel>
        </>
      )}
    </Popover>
  );
};

export { MenuPopover };
