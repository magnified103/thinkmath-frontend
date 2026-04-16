"use client";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { signOut } from "@/actions/server/auth/signOut";
import Star from "@/assets/icons/features/star.svg";
import Thunder from "@/assets/icons/features/thunder.svg";
import { sidebar } from "@/assets/icons/sidebar";
import { Avatar } from "@/components/users/Avatar";
import { APP_ROUTERS, ROLE, SEVER_ACTION_KIND } from "@/constants";
import { useHeaderHeight } from "@/hooks/useHeaderHeight";
import { useProfileDetailStore } from "@/stores";
import { useSidebarStore } from "@/stores/sidebarStore";

// Icon cho toggle button (có thể thay bằng icon từ project của bạn)
const MenuIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 12H21M3 6H21M3 18H21"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ChevronLeftIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15 18L9 12L15 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const { user } = useProfileDetailStore();
  const role = user?.role;

  const onLogout = async () => {
    const res = await signOut();
    if (res?.kind === SEVER_ACTION_KIND.OK) {
      router.push(APP_ROUTERS.AUTH);
    }
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const sidebarRoutes = React.useMemo(
    () => [
      {
        path: "/teacher/classes",
        name: "Class",
        icon: sidebar.CLASS,
        visible: role === ROLE.TEACHER,
        key: "class",
      },
      {
        path: "/teacher-contest",
        name: "Contest",
        icon: sidebar.CONTEST,
        visible: role === ROLE.TEACHER,
        key: "contest",
      },
      {
        path: "/dashboard/teacher/exam",
        name: "Exam",
        icon: sidebar.EXAM,
        visible: role === ROLE.TEACHER,
        key: "exam",
      },
      {
        path: "/dashboard/teacher/lectures",
        name: "Documents",
        icon: sidebar.LESSON,
        visible: role === ROLE.TEACHER,
        key: "Documents",
      },
      {
        path: "/dashboard/teacher/latex-config",
        name: "LaTeX Config",
        icon: sidebar.LESSON,
        visible: role === ROLE.TEACHER,
        key: "latex_config",
      },
      {
        path: "/dashboard/teacher/question",
        name: "Lecture Bank",
        icon: sidebar.LECTURE_BANK,
        visible: role === ROLE.TEACHER && false,
        key: "lecture_bank",
      },
      {
        path: "/teacher-test-bank",
        name: "Test Bank",
        icon: sidebar.TEST_BANK,
        visible: role === ROLE.TEACHER,
        key: "test_bank",
      },
      {
        path: "/dashboard/teacher/daily-challenges",
        name: "Daily Challenges",
        icon: sidebar.TEST_BANK,
        visible: role === ROLE.TEACHER,
        key: "daily_challenge",
      },
      {
        path: "/teacher/dashboard/createUser",
        name: "User Create",
        icon: sidebar.EXAM,
        visible: role === ROLE.TEACHER,
        key: "create_user",
      },
      {
        path: "/teacher/reset-password",
        name: "Reset Password",
        icon: sidebar.EXAM,
        visible: role === ROLE.TEACHER,
        key: "reset_password",
      },
      {
        path: "/dashboard/challenges",
        name: "Challenges",
        icon: sidebar.CHALLENGES,
        visible: role === ROLE.USER,
        key: "challenges",
      },
      {
        path: "/dashboard/classes",
        name: "Class",
        icon: sidebar.CLASS_USER,
        visible: role === ROLE.USER,
        key: "classes",
      },
      {
        path: "/dashboard/rank",
        name: "Rank",
        icon: sidebar.RANK,
        visible: role === ROLE.USER && false,
        key: "rank",
      },
      {
        path: "/dashboard/contests",
        name: "Contest",
        icon: sidebar.CONTESTS,
        visible: role === ROLE.USER || role === ROLE.IMPORTED,
        key: "contest",
      },
      {
        path: "/dashboard/revise",
        name: "Revise",
        icon: sidebar.REVIEWS,
        visible: role === ROLE.USER,
        key: "review",
      },
    ],
    [role]
  );

  const heightHeader = useHeaderHeight();
  const { path, background, setPath, setBackground } = useSidebarStore();

  useEffect(() => {
    const currentRoute = sidebarRoutes.find(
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
  }, [background, pathname, setBackground, setPath, sidebarRoutes]);

  const renderAvatar = () => {
    return (
      <div
        className={twMerge(
          "flex flex-col items-center gap-4 transition-all duration-300 ease-in-out",
          isCollapsed && "opacity-0 scale-95 pointer-events-none"
        )}
      >
        <Avatar />
        <h2 className="px-2 text-center text-xl font-black text-[#ffffff]">
          {`${user?.profile?.familyName} ${user?.profile?.middleName} ${user?.profile?.lastName}`}
        </h2>
        <div className="flex items-center rounded-3xl bg-[#ffffff] p-1 text-sm">
          <div className="flex items-center gap-2 p-1 px-3">
            <Image src={Star} width={16} height={16} alt="Star" />
            <span>0</span>
          </div>
          <div className="flex items-center gap-2 p-1 px-3">
            <Image src={Thunder} width={16} height={16} alt="Star" />
            <span>0</span>
          </div>
        </div>
      </div>
    );
  };

  const renderLogout = () => {
    return (
      <button
        type="button"
        className={twMerge(
          "mb-32 ml-auto mt-auto flex items-center gap-4 rounded-l-full py-3 text-lg font-bold hover:bg-[#ffffff] transition-all duration-300 ease-in-out",
          isCollapsed ? "w-fit pl-4 justify-center" : "w-fit pl-4 pr-20"
        )}
        onClick={onLogout}
        title={isCollapsed ? "Logout" : ""}
      >
        <Image
          src={sidebar.LOGOUT}
          width={25}
          height={25}
          alt={sidebar.LOGOUT}
        />
        <span
          className={twMerge(
            "transition-all duration-300 ease-in-out",
            isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100"
          )}
        >
          Logout
        </span>
      </button>
    );
  };

  const renderToggleButton = () => {
    return (
      <button
        type="button"
        className="absolute right-0 top-4 flex size-8 items-center justify-center rounded-l-full border border-gray-200 bg-white shadow-md transition-all duration-200 hover:shadow-lg"
        onClick={toggleSidebar}
        title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <div
          className={twMerge(
            "transition-transform duration-300 ease-in-out text-gray-600",
            isCollapsed && "rotate-180"
          )}
        >
          <ChevronLeftIcon />
        </div>
      </button>
    );
  };

  return (
    <>
      <div
        className={twMerge(
          "transition-all duration-300 ease-in-out",
          isCollapsed ? "min-w-16 w-16" : "min-w-52 lg:w-52 xl:w-64"
        )}
      >
      </div>

      <div
        className={twMerge(
          "fixed z-10 transition-all duration-300 ease-in-out",
          isCollapsed ? "w-16" : "xl:w-64 lg:w-52 min-w-52",
          role === ROLE.TEACHER && "h-full"
        )}
        style={{
          top: `${heightHeader}px`,
        }}
      >
        <div className="relative flex size-full flex-col items-center overflow-hidden rounded-br-[30px] bg-amberGold pb-3 pt-10">
          {renderToggleButton()}

          {(role === ROLE.USER || role === ROLE.IMPORTED) &&
            !isCollapsed &&
            renderAvatar()}

          <div
            className={twMerge(
              "flex w-full flex-col items-center transition-all duration-300 ease-in-out",
              isCollapsed ? "pl-2 mt-6" : "pl-7 mt-10"
            )}
          >
            {sidebarRoutes
              .filter(item => item.visible)
              .map(route => (
                <button
                  key={route.key}
                  type="button"
                  className={twMerge(
                    "flex items-center gap-4 whitespace-nowrap rounded-l-full py-3 text-lg font-bold hover:bg-[#ffffff] transition-all duration-300 ease-in-out group",
                    path === route.path && "bg-[#ffffff]",
                    isCollapsed
                      ? "w-full h-12 justify-center p-3 pl-6"
                      : "w-full p-4"
                  )}
                  onClick={() => router.push(route.path)}
                  title={isCollapsed ? route.name : ""}
                >
                  <Image
                    src={route.icon}
                    width={25}
                    height={25}
                    alt={route.name}
                    className="shrink-0"
                  />
                  <span
                    className={twMerge(
                      "transition-all duration-300 ease-in-out",
                      isCollapsed
                        ? "opacity-0 w-0 overflow-hidden"
                        : "opacity-100"
                    )}
                  >
                    {route.name}
                  </span>

                  {isCollapsed && (
                    <div className="pointer-events-none absolute left-full z-30 ml-2 whitespace-nowrap rounded bg-gray-800 px-2 py-1 text-sm text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      {route.name}
                    </div>
                  )}
                </button>
              ))}
          </div>

          {role === ROLE.TEACHER && renderLogout()}
        </div>
      </div>
    </>
  );
}

export { Sidebar };
