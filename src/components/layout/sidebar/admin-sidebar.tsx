"use client";
import { Avatar } from "flowbite-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { signOut } from "@/actions/server/auth/signOut";
import { sidebar } from "@/assets/icons/sidebar";
import { APP_ROUTERS, SEVER_ACTION_KIND } from "@/constants";
import { useProfileDetailStore } from "@/stores";
import { useSidebarStore } from "@/stores/sidebarStore";

function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const { user } = useProfileDetailStore();

  const onLogout = async () => {
    const res = await signOut();
    if (res?.kind === SEVER_ACTION_KIND.OK) {
      router.push(APP_ROUTERS.AUTH);
    }
  };

  const username = user
    ? `${user.profile.familyName} ${user.profile.middleName} ${user.profile.lastName}`
    : "User";

  const adminRoutes = React.useMemo(
    () => [
      {
        path: "/admin/classes",
        name: "Class",
        icon: sidebar.admin.CLASS,
        key: "class",
      },
      {
        path: "/admin/contests",
        name: "Contest",
        icon: sidebar.admin.CONTEST,
        key: "contest",
      },
      {
        path: "/admin/users",
        name: "Users",
        icon: sidebar.admin.USERS,
        key: "users",
      },
      {
        path: "/admin/notice",
        name: "Notice",
        icon: sidebar.admin.NOTICE,
        key: "notice",
      },
      {
        path: "/admin/leaderboard",
        name: "Leaderboard",
        icon: sidebar.admin.LEADERBOARD,
        key: "leaderboard",
      },
      {
        path: "/admin/hncode/teachers",
        name: "HNCode Teachers",
        icon: sidebar.admin.CLASS,
        key: "hncode_teachers",
      },
      {
        path: "/admin/hncode/students",
        name: "HNCode Students",
        icon: sidebar.admin.CLASS,
        key: "hncode_students",
      },
      {
        path: "/admin/hncode/classes",
        name: "HNCode Classes",
        icon: sidebar.admin.CLASS,
        key: "hncode_classes",
      },
      {
        path: "/admin/hncode/attendance",
        name: "Attendance",
        icon: sidebar.admin.CLASS,
        key: "hncode_attendance",
      },
      {
        path: "/admin/hncode/comments",
        name: "Comments",
        icon: sidebar.admin.CLASS,
        key: "hncode_comments",
      },
      {
        path: "/admin/hncode/fees",
        name: "Fees",
        icon: sidebar.admin.CLASS,
        key: "hncode_fees",
      },
      {
        path: "/admin/hncode/salaries",
        name: "Salaries",
        icon: sidebar.admin.CLASS,
        key: "hncode_salaries",
      },
    ],
    []
  );

  const { path, background, setPath, setBackground } = useSidebarStore();

  useEffect(() => {
    const currentRoute = adminRoutes.find(
      route =>
        route.path && (route.path === pathname || pathname.includes(route.path))
    );
    if (currentRoute) {
      setPath(currentRoute.path);
      setBackground(background);
    } else {
      setPath("");
      setBackground("");
    }
  }, [background, pathname, setBackground, setPath, adminRoutes]);

  return (
    <aside className="z-10 h-full min-w-52 shrink-0 xl:w-60">
      <div className="flex size-full flex-col items-center bg-[#2A3862] pt-10">
        <Avatar img="/images/teacher.png" size="md">
          <div className="space-y-1 text-xl font-medium text-white">
            {username}
            <div className="text-xs font-light text-white">Online</div>
          </div>
        </Avatar>

        <div className="mt-8 flex w-full flex-col items-center pl-7">
          {adminRoutes.map(route => (
            <button
              key={route.key}
              type="button"
              className={`flex w-full items-center gap-4 whitespace-nowrap rounded-l-full p-4 py-3 hover:bg-[#ffffff] 
                ${
            path === route.path
              ? " bg-[#ffffff] text-[#2A3862]"
              : "text-white hover:bg-[#3f5391] hover:text-[#2A3862]"
            }`}
              onClick={() => router.push(route.path)}
            >
              <Image
                src={
                  path === route.path
                    ? sidebar.admin[
                      `${route.key.toUpperCase()}_HOVER` as keyof typeof sidebar.admin
                    ]
                    : sidebar.admin[
                      route.key.toUpperCase() as keyof typeof sidebar.admin
                    ]
                }
                width={25}
                height={25}
                alt={route.name}
              />
              <span>{route.name}</span>
            </button>
          ))}
        </div>

        <div className="mb-10 mt-auto w-full pl-7">
          <button
            type="button"
            className="flex w-full items-center gap-4 rounded-l-full p-4 text-white hover:bg-[#ffffff] hover:text-[#2A3862]"
            onClick={onLogout}
          >
            <Image
              src={sidebar.admin.LOGOUT}
              width={25}
              height={25}
              alt={sidebar.LOGOUT}
            />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export { AdminSidebar };
