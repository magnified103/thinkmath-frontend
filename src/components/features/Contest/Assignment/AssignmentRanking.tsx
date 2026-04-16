"use client";
import type { ReactNode } from "react";
import type { RankParticipants } from "@/actions/server/assignment/getAssignmentDetailRank";
import type { AssignmentProblemDetail } from "@/actions/server/assignment/getAssignmentDetailTeacher";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import {
  getAssignmentDetailRank,
  getAssignmentDetailTeacher,
} from "@/actions/server/assignment";
import {
  exportAssignmentAttempted,
  exportAssignmentRank,
} from "@/actions/server/teachers/assignment/export";
import Search from "@/assets/icons/features/search.svg";
import { BackButton, LoadingContainer } from "@/components/basics";
import { Table } from "@/components/basics/Table";
import { Pagination } from "@/components/ui/pagination";

type SortType = "score" | "name" | null;
type SortOrder = "asc" | "desc";

const AssignmentRanking = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [listRank, setListRank] = useState<RankParticipants[]>([]);
  const [searchParticipant, setSearchParticipant] = useState<string>("");
  const [sortType, setSortType] = useState<SortType>("score");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const params = useSearchParams();
  const [problemSets, setProblemSets] = useState<AssignmentProblemDetail[]>([]);
  const [totalPage, setTotalPage] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const assignmentId = params.get("assignmentId");

  const getRankInAssignment = useCallback(async (page: number) => {
    if (!assignmentId) {
      return;
    }
    const res = await getAssignmentDetailRank(assignmentId, page);
    const resDetailProblem = await getAssignmentDetailTeacher(assignmentId);
    setTotalPage((res?.data as any)?.totalPage ?? 0);
    setProblemSets(resDetailProblem?.data?.problemSets ?? []);
    setListRank(res?.data?.data ?? []);
    setIsLoading(false);
  }, [assignmentId]);

  useEffect(() => {
    getRankInAssignment(currentPage);
  }, [currentPage, getRankInAssignment]);

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      getRankInAssignment(currentPage);
    }, 30000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [currentPage, getRankInAssignment]);

  const problemSetsData = useMemo(() => {
    return problemSets.map(item => ({
      name: item.problemSetDto.name,
      id: item.problemSetDto.id,
      scorePercent: item.scorePercent,
    }));
  }, [problemSets]);

  const handleDataBeforeUse = useCallback((item: RankParticipants) => {
    // Create an object with all quizzes initially empty
    const result = problemSetsData.reduce((obj, ps) => {
      const key = `${ps.name} (${ps.scorePercent}%)`;
      obj[key] = "";
      return obj;
    }, {} as Record<string, string | ReactNode | any>);

    result.total = "";

    if (item.quiz.length > 0) {
      const quizMap = new Map(item.quiz.map(q => [q.id, q.name]));

      // Create map from quiz name to scorePercent
      const scorePercentMap = new Map(
        problemSetsData.map(ps => [ps.name, ps.scorePercent])
      );

      // Calculate the total score of each quiz
      const scoreMap = item.attempts.reduce((acc, { quizId, score }) => {
        const quizName = quizMap.get(quizId);
        if (quizName) {
          acc[quizName] = {
            score: (acc[quizName] || 0) + score,
            quizId,
          };
        }
        return acc;
      }, {} as Record<string, any>);

      // Create a data object with a key like "quizName (score%)" => totalScore
      const data = Object.fromEntries(
        Object.entries(scoreMap).map(([quizName, totalScore]) => {
          const scorePercent = scorePercentMap.get(quizName) || 0;
          return [`${quizName} (${scorePercent}%)`, totalScore];
        })
      );

      // Reassign result with full key from problemSetsData
      for (const ps of problemSetsData) {
        const key = `${ps.name} (${ps.scorePercent}%)`;
        result[key] = {
          score: data[key] !== undefined ? data[key].score.toString() : "",
          quizId: data[key] !== undefined ? data[key].quizId : "",
        };
      }

      // Calculate the total score multiplied by the percentage
      result.total = Object.entries(data)
        .reduce((sum, [key, totalScore]) => {
          const match = key.match(/^(.*) \((\d+(?:\.\d*)?)%\)$/);
          if (!match) {
            return sum;
          }
          const scorePercent = Number.parseFloat(match[2]) || 0;
          return sum + (Number(totalScore.score) * scorePercent) / 100;
        }, 0)
        .toFixed(1);
    }

    return {
      "Full Name":
        item.userProfile &&
        `${item.userProfile.familyName} ${item.userProfile.middleName} ${item.userProfile.lastName}`,
      ...result,
    } as Record<string, string | ReactNode | any>;
  }, [problemSetsData]);

  const handleSortToggle = (type: SortType) => {
    if (sortType === type) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortType(type);
      setSortOrder(type === "score" ? "desc" : "asc");
    }
  };

  const filteredListRank = useMemo(() => {
    const withTotal = listRank.map((item) => {
      const dataRow = handleDataBeforeUse(item) as unknown as { total: string };
      return {
        ...item,
        total: Number(dataRow.total),
        fullName:
          item.userProfile &&
          `${item.userProfile.familyName} ${item.userProfile.middleName} ${item.userProfile.lastName}`,
      };
    });

    const sorted = withTotal.sort((a, b) => {
      let comparison = 0;

      if (sortType === "score") {
        comparison = b.total - a.total;
        if (sortOrder === "asc") {
          comparison = -comparison;
        }
      } else if (sortType === "name") {
        if (!a.userProfile || !b.userProfile) {
          return 0;
        }
        const lastNameA = (a.userProfile.lastName || "").toLowerCase();
        const lastNameB = (b.userProfile.lastName || "").toLowerCase();
        const middleNameA = (a.userProfile.middleName || "").toLowerCase();
        const middleNameB = (b.userProfile.middleName || "").toLowerCase();
        const familyNameA = (a.userProfile.familyName || "").toLowerCase();
        const familyNameB = (b.userProfile.familyName || "").toLowerCase();

        comparison = lastNameA.localeCompare(lastNameB, "vi");
        if (comparison === 0) {
          comparison = middleNameA.localeCompare(middleNameB, "vi");

          if (comparison === 0) {
            comparison = familyNameA.localeCompare(familyNameB, "vi");
          }
        }

        if (sortOrder === "desc") {
          comparison = -comparison;
        }
      } else {
        comparison = b.total - a.total;
      }

      return comparison;
    });

    const withOriginalIndex = sorted.map((item, index) => ({
      ...item,
      originalIndex: index + 1,
    }));

    return withOriginalIndex.filter((item) => {
      if (!item.fullName || !item.email) {
        return false;
      }
      return (
        item.fullName.toLowerCase().includes(searchParticipant.toLowerCase()) ||
        item.email.toLowerCase().includes(searchParticipant.toLowerCase())
      );
    });
  }, [listRank, searchParticipant, sortType, sortOrder, handleDataBeforeUse]);

  // eslint-disable-next-line react/no-nested-components
  const SortButton = ({
    type,
    children,
  }: {
    type: SortType;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      className={`flex items-center gap-1 rounded px-3 py-1.5 text-sm font-medium transition-colors ${
        sortType === type
          ? "bg-royalBlue text-white"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
      onClick={() => handleSortToggle(type)}
    >
      {children}
      {sortType === type &&
        (sortOrder === "asc"
          ? (
              <ChevronUpIcon className="size-4" />
            )
          : (
              <ChevronDownIcon className="size-4" />
            ))}
    </button>
  );

  const handleExport = async (all: boolean) => {
    if (!assignmentId) {
      return;
    }
    if (all) {
      exportAssignmentAttempted(assignmentId).then(
        (blob: Blob | MediaSource) => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.setAttribute(
            "download",
            `assignment-${assignmentId}-attempts.xlsx`
          );
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          window.URL.revokeObjectURL(url);
        }
      );
    } else {
      exportAssignmentRank(assignmentId).then((blob: Blob | MediaSource) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.setAttribute("download", `assignment-${assignmentId}-rank.xlsx`);
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      });
    }
  };

  return (
    <LoadingContainer loading={isLoading} className="w-full">
      <div className="mx-auto w-[90%]">
        <BackButton />
      </div>
      <div className="mt-4 flex w-full flex-col items-center">
        <span className="w-[90%] text-3xl font-bold">Ranking</span>
        <div className="my-2 mb-10 h-px w-[90%] bg-black" />

        <div className="flex w-[90%] flex-col items-center gap-4">
          <div className="flex w-[62.5%] items-center rounded-full border bg-white px-2.5 py-1 shadow-md">
            <input
              className="h-10 w-[calc(100%-32px)] px-3 outline-none"
              placeholder="Search by name"
              value={searchParticipant}
              onChange={e => setSearchParticipant(e.target.value)}
            />
            <Image src={Search} width={24} height={24} alt="" />
          </div>

          <div className="flex w-full items-center justify-between">
            <div className="flex w-fit items-center gap-2">
              <button
                type="button"
                className={twMerge(
                  `bg-amberGold`,
                  "flex items-center justify-between gap-4 rounded-full px-3 py-2 text-base font-bold text-white shadow-lg",
                  `hover:bg-freshGreen`
                )}
                onClick={() => handleExport(false)}
              >
                Export
              </button>
              <button
                type="button"
                className="whitespace-nowrap rounded-full bg-amberGold px-4 py-2 text-base font-bold text-white shadow-lg hover:bg-freshGreen"
                onClick={() => handleExport(true)}
              >
                Export All
              </button>
            </div>

            <div className="flex w-full items-center justify-end gap-2">
              <span className="text-sm font-medium text-gray-600">
                Sort by:
              </span>
              <SortButton type="score">Score</SortButton>
              <SortButton type="name">Name</SortButton>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 flex w-[90%] justify-between">
          {filteredListRank.length > 0
            ? (
                <Table
                  className="w-full"
                  data={filteredListRank.map((item) => {
                    const dataRow = handleDataBeforeUse(item);
                    const cloneDataRow = { ...dataRow };
                    const keys = Object.keys(dataRow);
                    for (let i = 0, j = 0; i < keys.length; i++) {
                      if (keys[i] !== "total" && keys[i] !== "Full Name") {
                        dataRow[keys[i]] = (
                          <div className="flex items-center gap-2">
                            <span>{dataRow[keys[i]].score}</span>
                            <button
                              type="button"
                              className="rounded-full bg-royalBlue p-1 px-3 text-xs font-bold text-white"
                              onClick={() => {
                                router.push(
                                  `/teacher-contest/user-submissions?assignmentId=${assignmentId}&problemSetId=${problemSetsData[j].id}&userId=${item.userProfile.id}`
                                );
                              }}
                            >
                              View Detail
                            </button>
                          </div>
                        );
                      }
                    }
                    return {
                      Index: item.originalIndex,
                      Email: item.email,
                      ...dataRow,
                    };
                  })}
                />
              )
            : (
                <p>No participants found.</p>
              )}
        </div>
      </div>
      <Pagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPage}
      />
    </LoadingContainer>
  );
};

export { AssignmentRanking };
