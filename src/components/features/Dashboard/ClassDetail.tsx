"use client";

import type { NotificationDto, UserDto } from "@/types";
import type { ClassDto } from "@/types/classes";
import { Avatar as NoticeAvatar } from "flowbite-react/components/Avatar";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { twMerge } from "tailwind-merge";
import { getAssignmentsByClassAndWeek } from "@/actions/server/assignment/getAssignmentByClassAndWeek";
import { getAssignmentsByModule } from "@/actions/server/assignment/getAssignmentByModule";
import { getClassById, getClassRankByYourself } from "@/actions/server/classes";
import {
  getLecturesByClassAndWeek,
  getLecturesByModule,
  getModulesByClassByWeek,
} from "@/actions/server/dashboard";
import { getAssignment } from "@/actions/server/dashboard/classes/assignment";

import { getCurrentWeekClass } from "@/actions/server/dashboard/classes/getCurrentWeekClass";
import { getDeadlinebyClass } from "@/actions/server/dashboard/classes/getDeadlineByClass";

import { getModulesByClass } from "@/actions/server/modules";
import { getClassNotifications } from "@/actions/server/notifications";
import Calendar from "@/assets/icons/features/cal.svg";
import Cup from "@/assets/icons/features/cup.svg";
import Notice from "@/assets/icons/features/notice.svg";
import SearchIcon from "@/assets/icons/features/searchicon.svg";
import { DeadlineNotice } from "@/components/basics/DeadlineNotice";
import { TitleBar } from "@/components/basics/Layout/TittleBar";
import { Avatar } from "@/components/users/Avatar";
import { LessonCard } from "@/components/users/Card/LessonCard";
import { weeklyCalculate } from "@/utils/others/weeklyCalculate";

type Props = {
  classId: string;
};

function ClassDetail({ classId }: Props) {
  const router = useRouter();

  const [currentWeek, setCurrentWeek] = useState(0);
  const [currentModule, setCurrentModule] = useState(-1);
  const [weeksList, setWeeksList] = useState<string[]>([]);
  const [modules, setModules] = useState<any[]>([]);
  const [assignment, setAssignment] = useState<any[]>([]);
  const [deadlines, setDeadlines] = useState<any[]>([]);
  const [mode, setMode] = useState<"Week" | "Module">("Module");
  const [classInfo, setClassInfo] = useState<ClassDto | null>(null);
  const [currentPractice, setCurrentPractice] = useState<any[]>([]);
  const [scroll, setScroll] = useState(false);
  const [rank, setRank] = useState<number>(0);
  const [lectures, setLectures] = useState<any[]>([]);
  const modulesCacheRef = useRef<Map<string, any[]>>(new Map());
  const lecturesCacheRef = useRef<Map<string, any[]>>(new Map());
  const allModulesRef = useRef<any[]>([]);
  const [notifications, setNotifications] = useState<NotificationDto[]>([]);

  const loadingRef = useRef<Set<string>>(new Set());

  const weekData = useMemo(async () => {
    if (!classInfo) {
      return { weeks: [], currentWeekIndex: 0 };
    }

    const currentWeekIndex = ((await getCurrentWeekClass(classId)) as any).data;
    const weeks = weeklyCalculate(classInfo.startedAt, currentWeekIndex);
    return { weeks, currentWeekIndex };
  }, [classInfo, classId]);

  const updateCurrentPractice = useCallback(
    async (tag: any) => {
      if (Array.isArray(tag)) {
        const modules = tag.map(t => t.id);
        const lecturesPromises = modules.map(async (moduleId) => {
          const cacheKey = `${classId}-${moduleId}`;

          if (lecturesCacheRef.current.has(cacheKey)) {
            return lecturesCacheRef.current.get(cacheKey);
          }

          if (loadingRef.current.has(cacheKey)) {
            return [];
          }

          loadingRef.current.add(cacheKey);
          try {
            const res = await getLecturesByModule(classId, moduleId);
            let lecturesData = (res.data as any)?.content || [];
            if (mode === "Week") {
              const filterLecturesId = lectures.map(l => l.id);
              lecturesData = lecturesData.filter(
                (lecture: any) => !filterLecturesId.includes(lecture.id)
              );
            }
            lecturesCacheRef.current.set(cacheKey, lecturesData);
            return lecturesData;
          } finally {
            loadingRef.current.delete(cacheKey);
          }
        });

        const responses = await Promise.all(lecturesPromises);
        const lecturesData = responses
          .flat()
          .filter(lecture => lecture !== undefined);

        setCurrentPractice(lecturesData);
      } else {
        const cacheKey = `${classId}-${tag.id}`;

        if (lecturesCacheRef.current.has(cacheKey)) {
          setCurrentPractice(lecturesCacheRef.current.get(cacheKey) || []);
          return;
        }

        if (loadingRef.current.has(cacheKey)) {
          return;
        }

        loadingRef.current.add(cacheKey);
        try {
          const res = await getLecturesByModule(classId, tag.id);
          if ((res.data as any).success !== false) {
            const lecturesData = (res.data as any)?.content || [];
            lecturesCacheRef.current.set(cacheKey, lecturesData);
            setCurrentPractice(lecturesData);
          }
        } finally {
          loadingRef.current.delete(cacheKey);
        }
      }
    },
    [classId, lectures, mode]
  );

  const updateWeek = useCallback(
    async (classId: string, index: number) => {
      if (mode === "Week") {
        getAssignmentsByClassAndWeek(classId, index).then((res) => {
          setAssignment(((res.data as any)?.content as any[]) || []);
        });
        const cacheKey = `week-${classId}-${index}`;
        if (modulesCacheRef.current.has(cacheKey)) {
          const cachedModules = modulesCacheRef.current.get(cacheKey) || [];
          setModules(cachedModules);
          await updateCurrentPractice(cachedModules);
          return;
        }

        if (loadingRef.current.has(cacheKey)) {
          return;
        }

        loadingRef.current.add(cacheKey);
        try {
          const res = await getModulesByClassByWeek(classId, index);
          const lectureWeekRes = await getLecturesByClassAndWeek(
            classId,
            index
          );
          const modules = ((res.data as any)?.content as any[]) || [];
          modulesCacheRef.current.set(cacheKey, modules);
          setModules(modules);
          setLectures(((lectureWeekRes.data as any)?.content as any[]) || []);
          await updateCurrentPractice(modules);
        } finally {
          loadingRef.current.delete(cacheKey);
        }
      } else {
        if (allModulesRef.current.length > 0) {
          setModules(allModulesRef.current);
          await updateCurrentPractice(allModulesRef.current);
        }
      }
    },
    [mode, updateCurrentPractice]
  );

  const handleModeChange = useCallback(
    async (newMode: "Week" | "Module") => {
      if (newMode === mode) {
        return;
      }

      setMode(newMode);

      if (newMode === "Module") {
        setCurrentModule(-1);
        if (allModulesRef.current.length > 0) {
          setModules(allModulesRef.current);
          await updateCurrentPractice(allModulesRef.current);
        }
      } else {
        if (weeksList.length > 0) {
          await updateWeek(classId, currentWeek);
        }
      }

      getAssignment(classId).then((res) => {
        setAssignment(((res.data as any)?.content as any[]) || []);
      });
    },
    [mode, classId, currentWeek, weeksList, updateWeek, updateCurrentPractice]
  );

  const handleWeekSelect = useCallback(
    async (index: number) => {
      if (index + 1 === currentWeek) {
        return;
      }

      if (index < (await weekData).weeks.length) {
        index = index + 1;
      }

      setCurrentWeek(index);
      await updateWeek(classId, index);
    },
    [currentWeek, weekData, updateWeek, classId]
  );

  useEffect(() => {
    if (!classId) {
      return;
    }

    const loadInitialData = async () => {
      try {
        const [
          selfRank,
          modulesRes,
          classInfoRes,
          deadlines,
          notifications,
          assignmentRes,
        ] = await Promise.all([
          getClassRankByYourself(classId),
          getModulesByClass(classId),
          getClassById(classId),
          getDeadlinebyClass(classId),
          getClassNotifications(classId),
          getAssignment(classId),
        ]);

        setRank((selfRank.data as any) || 0);
        setAssignment(((assignmentRes.data as any)?.content as any[]) || []);
        setDeadlines(((deadlines.data as any)?.content as any[]) || []);
        setNotifications(notifications.data ? notifications.data.content : []);
        const allModules = ((modulesRes.data as any)?.content as any[]) || [];
        allModulesRef.current = allModules;
        setModules(allModules);

        await updateCurrentPractice(allModules);

        setClassInfo(classInfoRes.data);
      } catch (error) {
        console.error("Error loading initial data:", error);
      }
    };

    loadInitialData();

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const shouldScroll = window.scrollY > 114;
          if (shouldScroll !== scroll) {
            setScroll(shouldScroll);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [classId, updateCurrentPractice, scroll]);

  useEffect(() => {
    (async () => {
      if ((await weekData).weeks.length > 0) {
        setWeeksList((await weekData).weeks);
        setCurrentWeek((await weekData).currentWeekIndex);
      }
    })();
  }, [weekData]);

  useEffect(() => {
    if (weeksList.length > 0 && classId && mode === "Week") {
      updateWeek(classId, currentWeek);
    }
  }, [weeksList, classId, currentWeek, updateWeek, mode]);

  useEffect(() => {
    if (modules.length > 0 && mode === "Module") {
      setCurrentModule(0);
    }
  }, [mode, modules]);

  // When a module is focused (including the auto-focus to module 0 on load),
  // fetch assignments for that module and update current practice.
  useEffect(() => {
    if (mode !== "Module") {
      return;
    }
    if (!modules || modules.length === 0) {
      return;
    }
    if (currentModule < 0 || currentModule >= modules.length) {
      return;
    }

    const focusedModule = modules[currentModule];
    if (!focusedModule) {
      return;
    }

    // Fetch assignments for the focused module (page 1 by convention)
    getAssignmentsByModule(focusedModule.id, 1).then((res) => {
      setAssignment(res.data?.content || []);
    });

    // Update current practice/lectures for the focused module
    updateCurrentPractice(focusedModule);
  }, [currentModule, modules, mode, updateCurrentPractice]);

  if (!classId) {
    return <div>Loading...</div>;
  }

  function getFullName(user: UserDto) {
    const profile = user.profile;
    return `${profile.familyName} ${profile.middleName} ${profile.lastName}`;
  }

  return (
    <>
      <TitleBar
        title={
          `${classInfo?.name} ${
            classInfo?.owner && `- ${getFullName(classInfo.owner)}`
          }` || "Class Detail"
        }
      />
      <div className="flex w-[90%] justify-center">
        <div className="flex w-full justify-center">
          <div className="mt-16 flex w-fit flex-col gap-4">
            <div className="relative flex w-full items-center rounded-full border border-[#00000080] text-[18px] font-bold">
              <button
                type="button"
                onClick={() => handleModeChange("Week")}
                className={twMerge(
                  "rounded-full p-1 px-4 transition-colors duration-200",
                  mode === "Week"
                    ? "bg-[#3F3C8B] text-white"
                    : "bg-inherit text-black hover:bg-gray-100"
                )}
                style={{ width: "fit-content" }}
              >
                Week
              </button>
              <button
                type="button"
                onClick={() => handleModeChange("Module")}
                className={twMerge(
                  "rounded-full p-1 px-4 transition-colors duration-200",
                  mode === "Module"
                    ? "bg-[#3F3C8B] text-white"
                    : "bg-inherit text-black hover:bg-gray-100"
                )}
                style={{ width: "fit-content" }}
              >
                Module
              </button>
            </div>

            <div>
              {mode === "Week" &&
                weeksList.map((data, index) => (
                  <div key={`week-${data}`} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => handleWeekSelect(index)}
                      className="flex items-center p-2 text-base font-bold transition-all duration-200 hover:bg-gray-50"
                      style={{
                        borderColor:
                          index + 1 === currentWeek ? "#3F3C8B" : "#D9D9D9",
                        borderLeftWidth:
                          index + 1 === currentWeek ? "7px" : "4px",
                        borderLeftStyle: "solid",
                      }}
                    >
                      <span>{`Week ${index + 1}`}</span>
                    </button>
                    {/* {index + 1 === currentWeek && modules.length > 0 && (
                  <Filter
                    useStore={useClassFilterStore}
                    name="tag"
                    tags={modules}
                    onChange={updateCurrentPractice}
                  />
                )} */}
                  </div>
                ))}
              {mode === "Module" &&
                modules.map((data, index) => (
                  <div key={`module-${data.id}`} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => {
                        if (currentModule === index) {
                          setCurrentModule(-1);
                          updateCurrentPractice(allModulesRef.current);
                          getAssignment(classId).then((res) => {
                            setAssignment(
                              ((res.data as any)?.content as any[]) || []
                            );
                          });
                          return;
                        }
                        setCurrentModule(index);
                        getAssignmentsByModule(data.id, 1).then((res) => {
                          setAssignment(res.data?.content || []);
                        });
                        updateCurrentPractice(data);
                      }}
                      className="flex items-center p-2 text-base font-bold transition-all duration-200 hover:bg-gray-50"
                      style={{
                        borderColor:
                          index === currentModule ? "#3F3C8B" : "#D9D9D9",
                        borderLeftWidth:
                          index === currentModule ? "7px" : "4px",
                        borderLeftStyle: "solid",
                      }}
                    >
                      <span>{data.name}</span>
                    </button>
                  </div>
                ))}
            </div>
          </div>
          <div className="flex w-[70%] flex-col items-center p-4 px-20 pt-[60px]">
            <div className="flex w-4/5 justify-between gap-10 pt-6">
              <button
                type="button"
                onClick={() => {
                  router.push(
                    `/notifications?classId=${classId}&&className=${classInfo?.name}`
                  );
                }}
                className="relative flex w-full cursor-pointer items-center gap-6 rounded-full bg-white text-left drop-shadow-md"
              >
                <div className="relative h-full w-[160px]">
                  <Image
                    src={SearchIcon}
                    className="absolute bottom-0"
                    width={155}
                    height={155}
                    alt=""
                  />
                </div>
                {notifications.length > 0
                  ? (
                      <div className="flex w-full items-center gap-4 p-2">
                        <NoticeAvatar img="/images/teacher.png" size="md" />
                        <div className="flex flex-col">
                          <span className="text-base font-bold">
                            Teacher:
                            {' '}
                            {getFullName(notifications[0].classroom.owner)}
                          </span>
                          <span className="text-[10px] text-[#8F8F8F]">
                            {notifications[0].message}
                          </span>
                        </div>
                      </div>
                    )
                  : (
                      <div className="flex w-full items-center gap-4 p-2">
                        <NoticeAvatar img="/images/teacher.png" size="md" />
                        <div className="flex flex-col">
                          <span className="text-[10px] text-[#8F8F8F]">
                            Không có thông báo nào
                          </span>
                        </div>
                      </div>
                    )}

                <span className="relative h-full rounded-full bg-[#FCE389] px-8">
                  <Image src={Notice} width={45} height={45} alt="" />
                  <span className="absolute right-0 top-[-10px] rounded-full bg-blazeOrange p-2 px-4 text-sm font-bold text-white">
                    {notifications.length}
                  </span>
                </span>
              </button>
            </div>

            <div className="flex w-full flex-col gap-10 py-20">
              <h2 className="border-b border-b-[#00000080] pb-2 text-xl font-bold text-royalBlue">
                My lectures
              </h2>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
                {currentPractice.length > 0 &&
                  currentPractice.map((data, index) => (
                    <LessonCard
                      key={`lecture-${data?.id || index}`}
                      onClick={() => {
                        router.push(
                          `/lectures/${data.id}?className=${classInfo?.name}`
                        );
                      }}
                      onLeftButtonClick={() => {
                        router.push(
                          `/lectures/${data.id}?className=${classInfo?.name}`
                        );
                      }}
                      // onRightButtonClick={() => {
                      //   router.push(`/lectures/${data.id}?className=${classInfo?.name}`);
                      // }}
                      // onRightButtonClick={() => {
                      //   router.push(`/lectures/${data.id}`);
                      // }}
                      status="complete"
                      title={data ? data.name : ""}
                      time={data ? data.openAt : ""}
                      leftButtonTitle="Watch"
                      // rightButtonTitle="Start practice"
                      count={2}
                      type="lesson"
                    />
                  ))}
              </div>

              <h2 className="mt-10 border-b border-b-[#00000080] pb-2 text-xl font-bold text-royalBlue">
                My assignments
              </h2>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
                {assignment &&
                  assignment.map((data, index) => (
                    <LessonCard
                      key={`assignment-${data.id || index}`}
                      status="complete"
                      onClick={() => {
                        router.push(
                          `/dashboard/class/${classId}/assignment/${data.assignment.id}`
                        );
                      }}
                      onLeftButtonClick={() => {
                        router.push(
                          `/dashboard/class/${classId}/assignment/${data.assignment.id}`
                        );
                      }}
                      onRightButtonClick={() => {
                        router.push(
                          `/dashboard/class/${classId}/assignment/${data.assignment.id}`
                        );
                      }}
                      title={data.assignment.name}
                      time={data.assignment.openAt}
                      leftButtonTitle="History"
                      rightButtonTitle="Start practice"
                      count={2}
                      type="practice"
                    />
                  ))}
              </div>
            </div>
          </div>
          <div className="fixed right-0 top-[190px] h-[calc(100vh-134px)] w-[220px]">
            <div
              className="flex flex-col items-center justify-center gap-4 rounded-bl-3xl bg-white px-3 py-4 drop-shadow-xl transition-all duration-300"
              style={{
                borderTopLeftRadius: scroll ? "1rem" : "0",
              }}
            >
              <Avatar />
              {rank > 0 && (
                <div className="flex w-full items-center justify-center gap-2 border-b border-b-[#0000004D] p-1 px-4 text-xl text-[#8F8F8F]">
                  <Image src={Cup} width={50} height={50} alt="Star" />
                  <span>
                    TOP
                    {rank}
                  </span>
                </div>
              )}

              <button
                type="button"
                className="rounded-full bg-[#3F3C8B] p-1 px-4 text-lg font-bold text-white transition-colors duration-200 hover:scale-105 hover:bg-[#353189]"
                onClick={() => {
                  router.push(`/dashboard/class/${classId}/rank`);
                }}
              >
                Leaderboard
              </button>
              <div className="flex items-end gap-4 p-1 px-6 font-bold">
                <Image src={Calendar} width={56} height={42} alt="" />
                <span className="text-xl text-[#8F8F8F]">Deadline</span>
              </div>
              <div className="flex flex-col">
                {deadlines.map(data => (
                  <DeadlineNotice
                    key={`deadline-${data.id}`}
                    time={data.closeAt}
                    content={data.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export { ClassDetail };
