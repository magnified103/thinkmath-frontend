/* eslint-disable style/multiline-ternary */

"use client";
import type { ContestType } from "@/types/dashboard/contest";
import { format } from "date-fns";
import { Avatar as NoticeAvatar } from "flowbite-react/components/Avatar";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { MdDelete, MdEdit } from "react-icons/md";
import { twMerge } from "tailwind-merge";
import { getContestByCurrentTeacherUser } from "@/actions/server/contest";
import Search from "@/assets/icons/features/search.svg";
import { LoadingContainer } from "@/components/basics";
import { ManagerButton } from "@/components/basics/Button/ManageButton";
import { Pagination } from "@/components/ui/pagination";
import { APP_ROUTERS, DATE_FORMAT } from "@/constants";
import { SelectLanguage } from "../Auth";

const ListTestBank = () => {
  const [listContest, setListContest] = useState<ContestType[]>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPage, setTotalPage] = useState<number>(1);

  const _time = {
    start: "06/12/2024",
    end: "09/12/2024",
  };

  const getContest = async (page: number) => {
    const res = await getContestByCurrentTeacherUser(page);
    setListContest(res.data?.content);
    setTotalPage(res.data?.totalPages || 1);
    setIsLoading(false);
  };

  useEffect(() => {
    getContest(currentPage);
  }, [currentPage]);

  const handleCreateContest = () => {
    router.push(APP_ROUTERS.TEACHER_CREATE_CONTEST);
  };

  return (
    <LoadingContainer
      loading={isLoading}
      className="md:w-[calc(100%-208px)] lg:w-[calc(100%-208px)] xl:w-[calc(100%-256px)]"
    >
      <div
        className={twMerge(
          "flex w-full flex-col items-center justify-center gap-3"
        )}
      >
        {/* Search */}
        <div className="my-6 flex w-[90%] items-center justify-between">
          <div className="flex w-[62.5%] items-center rounded-full border bg-white px-1.5 py-1 shadow-md">
            <input className="w-[calc(100%-32px)] px-3 outline-none" />
            <Image src={Search} width={24} height={24} alt="" />
          </div>
          <div className="flex gap-4">
            <NoticeAvatar img="/images/teacher.png" size="md" />
            <SelectLanguage />
          </div>
        </div>
        {/* Tittle */}
        <div className="flex w-[90%] items-center justify-between">
          <div className="text-xl font-bold text-royalBlue">Test Bank</div>
          <ManagerButton
            onClick={handleCreateContest}
            className="text-black"
            content="Create Test Bank"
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
              {(listContest ?? []).length > 0 ? (
                listContest?.map((item, idx) => {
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
                        {idx +
                        1 +
                        (currentPage - 1) * (listContest?.length || 0)}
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
                            <MdEdit />
                          </button>
                          <button
                            type="button"
                            className="rounded bg-red-500 px-3 py-1 text-xs font-semibold text-white hover:bg-red-600"
                            onClick={() => {
                              // Add delete logic here if needed
                              console.log("Delete test bank:", item.id);
                            }}
                          >
                            <MdDelete />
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

export { ListTestBank };
