/* eslint-disable style/multiline-ternary */

"use client";
import type { ContestType } from "@/types/dashboard/contest";
import { format } from "date-fns";
import { Avatar } from "flowbite-react/components/Avatar";
import { debounce } from "lodash-es";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { getContestByCurrentTeacherUser } from "@/actions/server/contest";
import { deleteContest } from "@/actions/server/contest/deleteContest";
import { searchContestByName } from "@/actions/server/contests";
import Search from "@/assets/icons/features/search.svg";
import { LoadingContainer, Modal } from "@/components/basics";
import { ManagerButton } from "@/components/basics/Button/ManageButton";
import { Pagination } from "@/components/ui/pagination";
import { APP_ROUTERS, DATE_FORMAT } from "@/constants";
import { showError } from "@/utils";
import { SelectLanguage } from "../Auth";
// kept in case of future reuse (can be removed)

const ListContest = () => {
  const [listContest, setListContest] = useState<ContestType[]>([]);
  const [selectedContest, setSelectedContest] = useState<ContestType | null>(
    null
  );
  const [totalPage, setTotalPage] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const router = useRouter();

  const getContest = useCallback(async (page: number) => {
    const res = await getContestByCurrentTeacherUser(page);
    console.log("Contest data:", res);

    // Handle error responses gracefully
    if (res.kind === "ERROR" || !res.data) {
      setListContest([]);
      setTotalPage(1);
      setIsLoading(false);
      return;
    }

    setListContest(res.data.content || []);
    setTotalPage(res.data.totalPages || 1);
    setIsLoading(false);
  }, []);

  const searchContest = useCallback((query: string, page: number) => {
    if (query.trim() === "") {
      getContest(page);
      return;
    }

    searchContestByName(query)
      .then((res) => {
        setListContest(res.data ? (res.data as any).content : []);
        setTotalPage(1);
      })
      .catch((error) => {
        console.error("Error searching contests:", error);
      });
  }, [getContest]);

  const debouncedSearch = useMemo(
    () => debounce((query: string, page: number) => {
      searchContest(query, page);
    }, 300),
    [searchContest]
  );

  useEffect(() => {
    getContest(currentPage);
  }, [currentPage, getContest]);

  useEffect(() => {
    if (searchQuery.trim() !== "") {
      debouncedSearch(searchQuery, currentPage);
    } else {
      getContest(currentPage);
    }
    return () => {
      debouncedSearch.cancel();
    };
  }, [searchQuery, currentPage, debouncedSearch, getContest]);

  const handleCreateContest = () => {
    router.push(APP_ROUTERS.TEACHER_CREATE_CONTEST);
  };

  return (
    <LoadingContainer loading={isLoading} className="md:w-11/12 xl:w-11/12">
      {selectedContest && (
        <Modal
          title="Warning"
          isOpen
          onClose={() => {
            setSelectedContest(null);
          }}
        >
          <p>Are you sure you want to delete this contest?</p>
          <div className="flex w-full items-center justify-end gap-2">
            <button
              type="button"
              className="rounded-lg bg-amberGold px-5 py-1"
              onClick={() => {
                setSelectedContest(null);
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-lg bg-amberGold px-5 py-1"
              onClick={() => {
                deleteContest(selectedContest?.id)
                  .then((res) => {
                    if ((res as any).data.success === false) {
                      showError("Failed to delete contest");
                      setSelectedContest(null);
                      return;
                    }
                    setSelectedContest(null);
                    getContest(currentPage);
                  })
                  .catch(() => {
                    setSelectedContest(null);
                    showError("Failed to delete contest");
                  });
              }}
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
      <div className="flex w-full flex-col items-center justify-center gap-3">
        {/* Search */}
        <div className="my-6 flex w-[90%] items-center justify-between">
          <div className="flex w-[62.5%] items-center rounded-full border bg-white px-1.5 py-1 shadow-md">
            <input
              className="w-[calc(100%-32px)] rounded-full border-none px-3 outline-none focus:ring-0"
              type="text"
              placeholder="Search contest..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <Image src={Search} width={24} height={24} alt="" />
          </div>
          <div className="flex gap-4">
            <Avatar img="/images/teacher.png" size="md" />
            <SelectLanguage />
          </div>
        </div>
        {/* Tittle */}
        <div className="flex w-[90%] items-center justify-between">
          <div className="text-xl font-bold text-royalBlue ">Contest</div>
          <ManagerButton
            onClick={handleCreateContest}
            className="text-black"
            content="Create Contest"
            icon={<IoMdAdd />}
          />
        </div>
        {/* List */}
        <div className="mb-3 h-px w-[90%] bg-black"></div>
        <div className="w-[90%] overflow-x-auto rounded-lg border border-gray-300 bg-white shadow-sm">
          <table className="w-full min-w-[700px] table-auto text-left text-sm">
            <thead className="bg-gray-100 text-xs uppercase tracking-wide text-gray-600">
              <tr>
                <th className="px-4 py-2">STT</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Created Time</th>
                <th className="px-4 py-2">Owner</th>
                <th className="px-4 py-2 text-center">Members</th>
                <th className="px-4 py-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {listContest.length > 0 ? (
                listContest.map((item, idx) => {
                  const createdTime = format(item.startedAt, DATE_FORMAT.DMY);
                  const ownerName =
                    (item.owner as any)?.fullName ||
                    (item.owner as any)?.username ||
                    "-";
                  return (
                    <tr
                      key={item.id}
                      className="cursor-pointer border-b last:border-b-0 hover:bg-gray-50"
                      onClick={(e) => {
                        // Avoid trigger when clicking action buttons
                        const target = e.target as HTMLElement;
                        if (target.closest("button")) {
                          return;
                        }
                        router.push(`/teacher-contest/${item.id}`); // adjust to detail route if different
                      }}
                    >
                      <td className="px-4 py-2 font-medium text-gray-700">
                        {idx + 1 + (currentPage - 1) * listContest.length}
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
                      <td className="px-4 py-2 text-center">
                        {item.numberOfMembers ?? 0}
                      </td>
                      <td className="px-4 py-2">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            className="rounded bg-amberGold px-3 py-1 text-xs font-semibold text-black hover:brightness-110"
                            onClick={() => {
                              router.push(`/teacher-contest/edit/${item.id}`); // edit route placeholder
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="rounded bg-red-500 px-3 py-1 text-xs font-semibold text-white hover:bg-red-600"
                            onClick={() => setSelectedContest(item)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-6 text-center text-gray-500"
                  >
                    No data
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPage}
        />
      </div>
    </LoadingContainer>
  );
};

export { ListContest };
