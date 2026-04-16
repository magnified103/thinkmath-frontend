"use client";
import type { ProblemSetData } from "@/types";
import { Avatar } from "flowbite-react";
import { debounce } from "lodash-es";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { deleteProblem, searchProblemByName } from "@/actions/server/problem";
import { getProblemSetByMe } from "@/actions/server/user/problemSet";
import Search from "@/assets/icons/features/search.svg";
import { ManagerButton, Modal } from "@/components";
import { Sidebar } from "@/components/layout/sidebar";
import { Pagination } from "@/components/ui/pagination";
import { useHeaderHeight } from "@/hooks";
import { showError } from "@/utils";

function Exam() {
  const router = useRouter();
  const height = useHeaderHeight();
  const [problems, setProblems] = useState<ProblemSetData[] | null>(null);
  const [selectedProblem, setSelectedProblem] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [totalPage, setTotalPage] = useState<number>(0);

  const searchProblem = useCallback((query: string) => {
    if (query.trim() === "") {
      Promise.all([getProblemSetByMe(currentPage)]).then((res) => {
        const data = res[0].data;
        if (Array.isArray((data as any).content)) {
          setProblems((data as any).content);
          setTotalPage((data as any).totalPages);
        }
      });
      return;
    }

    searchProblemByName(query)
      .then((res) => {
        const data = res.data;
        if (Array.isArray((data as any).content)) {
          setProblems((data as any).content);
          setCurrentPage(1);
          setTotalPage((data as any).totalPages);
        }
      })
      .catch((error) => {
        showError("Failed to fetch problems");
        console.error(error);
      });
  }, [currentPage]);

  const searchDebounced = useMemo(
    () => debounce((query: string) => {
      searchProblem(query);
    }, 300),
    [searchProblem]
  );

  useEffect(() => {
    Promise.all([getProblemSetByMe(currentPage)]).then((res) => {
      const data = res[0].data;
      if (Array.isArray((data as any).content)) {
        setProblems((data as any).content);
        setTotalPage((data as any).totalPages);
      }
      setLoading(false);
    });
  }, [currentPage]);

  useEffect(() => {
    searchDebounced(searchQuery);

    return () => {
      searchDebounced.cancel();
    };
  }, [searchQuery, searchDebounced]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div
      className="flex min-h-screen w-full"
      style={{ paddingTop: `${height}px` }}
    >
      <Sidebar />
      {selectedProblem && (
        <Modal
          title="Warning"
          isOpen
          onClose={() => {
            setSelectedProblem(null);
          }}
        >
          <p>Are you sure you want to delete this quiz?</p>
          <div className="flex w-full items-center justify-end gap-2">
            <button
              type="button"
              className="rounded-lg bg-amberGold px-5 py-1 "
              onClick={() => {
                setSelectedProblem(null);
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-lg bg-amberGold px-5 py-1 "
              onClick={() => {
                deleteProblem(selectedProblem!)
                  .then((res) => {
                    if ((res as any).data.success === false) {
                      showError("Failed to delete");
                      setSelectedProblem(null);
                      return;
                    }
                    setSelectedProblem(null);
                    getProblemSetByMe(currentPage).then((res) => {
                      const data = res.data;
                      if (Array.isArray((data as any).content)) {
                        setProblems((data as any).content);
                        setTotalPage((data as any).totalPages);
                      }
                      setLoading(false);
                    });
                  })
                  .catch(() => {
                    setSelectedProblem(null);
                    showError("Failed to delete");
                  });
              }}
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
      <div className="flex w-full flex-col items-center">
        <div className="w-11/12 p-8">
          <div className="flex w-full items-center justify-between">
            <div className="flex w-4/6 items-center gap-10 rounded-full bg-[#F5F5F5] p-1 shadow-xl">
              <input
                type="text"
                placeholder="Search quizzes..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full border-none bg-transparent text-lg outline-none focus:ring-0"
              />
              <button type="button" className="mr-6">
                <Image src={Search} width={28} height={28} alt="" />
              </button>
            </div>
            <div className="flex items-center">
              <Avatar img="/images/teacher.png" size="md" />
            </div>
          </div>
        </div>

        <div className="flex w-11/12 flex-col gap-3 p-5 px-10">
          <div className="flex w-full items-center justify-between">
            <h2 className="text-xl font-bold text-royalBlue">Quiz list</h2>
            <ManagerButton
              content="Create Exam"
              onClick={() => {
                router.push("/dashboard/teacher/exam/create");
              }}
              icon={<IoMdAdd />}
            />
          </div>

          <hr className="w-full" />
          <div className="w-full overflow-x-auto rounded-lg border border-gray-300 bg-white shadow-sm">
            <table className="w-full min-w-[700px] table-auto text-left text-sm">
              <thead className="bg-gray-100 text-xs uppercase tracking-wide text-gray-600">
                <tr>
                  <th className="px-4 py-2">STT</th>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Created Time</th>
                  <th className="px-4 py-2">Owner</th>
                  <th className="px-4 py-2 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {problems && problems.length > 0
                  ? (
                      problems.map((item, idx) => {
                        const createdTime = (item as any).createdAtUTC
                          ? (item as any).createdAtUTC.slice(0, 10)
                          : "-";
                        const ownerName =
                      (item as any).owner?.fullName ||
                      (item as any).owner?.username ||
                      "-";
                        return (
                          <tr
                            key={item.id}
                            className="cursor-pointer border-b last:border-b-0 hover:bg-gray-50"
                            onClick={(e) => {
                              const target = e.target as HTMLElement;
                              if (target.closest("button")) {
                                return;
                              }
                              router.push(`/dashboard/teacher/exam/${item.id}`);
                            }}
                          >
                            <td className="px-4 py-2 font-medium text-gray-700">
                              {idx +
                              1 +
                              (currentPage - 1) * (problems?.length || 0)}
                            </td>
                            <td
                              className="max-w-[240px] truncate px-4 py-2"
                              title={item.name}
                            >
                              {item.name}
                            </td>
                            <td className="whitespace-nowrap px-4 py-2">
                              {createdTime}
                            </td>
                            <td className="px-4 py-2">{ownerName}</td>
                            <td className="px-4 py-2">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  type="button"
                                  className="rounded bg-amberGold px-3 py-1 text-xs font-semibold text-black hover:brightness-110"
                                  onClick={() => {
                                    router.push(
                                      `/dashboard/teacher/exam/${item.id}/edit`
                                    );
                                  }}
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  className="rounded bg-red-500 px-3 py-1 text-xs font-semibold text-white hover:bg-red-600"
                                  onClick={() =>
                                    setSelectedProblem(item.id as string)}
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )
                  : (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-4 py-6 text-center text-gray-500"
                        >
                          No data
                        </td>
                      </tr>
                    )}
              </tbody>
            </table>
          </div>
          <div className="flex justify-center">
            <Pagination
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalPages={totalPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Exam;
